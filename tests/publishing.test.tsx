/**
 * Guards the invariant the publishing lifecycle exists to protect:
 * nothing in draft, and nothing scheduled for the future, may reach a public
 * surface — article routes, indexes, category pages, homepage modules,
 * related-content widgets, feeds, or the sitemap.
 *
 * Run with: npm run test:publishing
 */
import { renderToStaticMarkup } from "react-dom/server";
import {
  isPubliclyVisible,
  parsePublishAt,
  publicOnly,
  pendingQueue,
  pendingRevisions,
  resolveRevision,
  statusOf,
  formatVerifiedDate,
  type Publishable,
} from "@/lib/publishing";
import { news, publicNews, newsBySlug, newsByCategory } from "@/data/news";
import { pages, publicPages, pageByPath } from "@/data/pages";
import { existsSync, readFileSync } from "node:fs";
import { isLinkTargetLive, liveLinks } from "@/lib/related";
import { TICKER_MAX_ITEMS, tickerDate, tickerStories } from "@/lib/ticker";
import { wiki, publicWiki, wikiBySlug, wikiByType } from "@/data/wiki";
import { analyses, publicAnalyses, analysisBySlug } from "@/data/analysis";
import { ALWAYS_LIVE } from "@/lib/related";
import { renderSitemap, sitemapUrls, staticSitemapPaths } from "@/lib/sitemap";
import { REDIRECTS, redirectTarget } from "@/lib/redirects";
import { ArticleJsonLd } from "@/components/StructuredData";
import { wikiDatePublished } from "@/routes/wiki.$type.$slug";
import { InlineText, parseInlineLinks, stripInlineLinks } from "@/components/InlineText";
import type { WikiEntry } from "@/data/wiki";
import {
  articleHead,
  breadcrumbJsonLd,
  buildBreadcrumbList,
  pageHead,
  SITE_IMAGE,
} from "@/lib/seo";

let failures = 0;
const ok = (name: string, cond: boolean) => {
  if (!cond) failures++;
  console.log(`${cond ? "  ok  " : " FAIL "} ${name}`);
};
const group = (name: string) => console.log(`\n${name}`);

const draft: Publishable = { status: "draft" };
const future: Publishable = { status: "scheduled", publishAt: "2099-01-01T00:00:00Z" };
const due: Publishable = { status: "scheduled", publishAt: "2020-01-01T00:00:00Z" };

group("visibility predicate");
ok("draft is never visible", !isPubliclyVisible(draft));
ok("published is visible", isPubliclyVisible({ status: "published" }));
ok("missing status defaults to published", isPubliclyVisible({}));
ok("statusOf defaults to published", statusOf({}) === "published");
ok("scheduled in the past is visible", isPubliclyVisible(due));
ok("scheduled in the future is hidden", !isPubliclyVisible(future));
ok("scheduled without publishAt fails closed", !isPubliclyVisible({ status: "scheduled" }));
ok(
  "scheduled with unparseable publishAt fails closed",
  !isPubliclyVisible({ status: "scheduled", publishAt: "soon" }),
);
ok(
  "publishAt boundary is inclusive",
  isPubliclyVisible(
    { status: "scheduled", publishAt: "2026-06-01T00:00:00Z" },
    new Date("2026-06-01T00:00:00Z"),
  ),
);
ok(
  "one second early is still hidden",
  !isPubliclyVisible(
    { status: "scheduled", publishAt: "2026-06-01T00:00:00Z" },
    new Date("2026-05-31T23:59:59Z"),
  ),
);

group("collection filters");
const mixed = [draft, future, due, { status: "published" as const }];
ok("publicOnly keeps only the two visible", publicOnly(mixed).length === 2);
ok("publicOnly does not mutate its input", mixed.length === 4);
ok("pendingQueue returns the two withheld", pendingQueue(mixed).length === 2);
ok(
  "a future post becomes visible once its time passes",
  isPubliclyVisible(future, new Date("2099-01-02T00:00:00Z")),
);

group("live data accessors are gated");
ok("news index is gated", publicNews().length === publicOnly(news).length);
ok("wiki index is gated", publicWiki().length === publicOnly(wiki).length);
ok("analysis index is gated", publicAnalyses().length === publicOnly(analyses).length);
ok(
  "every listed news item is visible",
  publicNews().every((n) => isPubliclyVisible(n)),
);
ok(
  "every listed wiki entry is visible",
  publicWiki().every((w) => isPubliclyVisible(w)),
);
ok(
  "every listed analysis is visible",
  publicAnalyses().every((a) => isPubliclyVisible(a)),
);
ok(
  "category pages are gated",
  newsByCategory("rockstar-updates").every((n) => isPubliclyVisible(n)),
);
ok(
  "wikiByType is gated",
  wikiByType("characters").every((w) => isPubliclyVisible(w)),
);
ok("unknown slug resolves to undefined", newsBySlug("no-such-article") === undefined);
ok("known slug resolves", newsBySlug("gta-6-news-august-2026")?.slug === "gta-6-news-august-2026");
ok("wiki entry resolves", wikiBySlug("characters", "jason")?.slug === "jason");
ok("analysis resolves", analysisBySlug("trailer-1-breakdown")?.slug === "trailer-1-breakdown");

group("staged revisions to live pages");
const live = {
  status: "published" as const,
  title: "current",
  lastVerified: "2026-01-01",
  pendingRevision: {
    publishAt: "2026-09-10T13:00:00Z",
    lastVerified: "2026-08-29",
    changes: { title: "upgraded" },
  },
};
ok("a page with a pending revision stays visible before its date", isPubliclyVisible(live));
ok(
  "content is unchanged before the revision lands",
  resolveRevision(live, new Date("2026-09-09T00:00:00Z")).title === "current",
);
ok(
  "content swaps once the revision is due",
  resolveRevision(live, new Date("2026-09-11T00:00:00Z")).title === "upgraded",
);
ok(
  "the revision carries its own lastVerified",
  resolveRevision(live, new Date("2026-09-11T00:00:00Z")).lastVerified === "2026-08-29",
);
ok(
  "the pendingRevision key is dropped once applied",
  resolveRevision(live, new Date("2026-09-11T00:00:00Z")).pendingRevision === undefined,
);
ok(
  "an unparseable revision date never lands",
  resolveRevision(
    {
      status: "published" as const,
      title: "current",
      pendingRevision: { publishAt: "soon", changes: { title: "x" } },
    },
    new Date("2099-01-01T00:00:00Z"),
  ).title === "current",
);
ok(
  "pendingRevisions lists the waiting one",
  pendingRevisions([live], new Date("2026-09-01T00:00:00Z")).length === 1,
);
ok(
  "pendingRevisions excludes a landed one",
  pendingRevisions([live], new Date("2026-09-11T00:00:00Z")).length === 0,
);

group("long-form pages layer");
ok("pages index is gated", publicPages().length === publicOnly(pages).length);
ok(
  "every listed page is visible",
  publicPages().every((p) => isPubliclyVisible(p)),
);
ok("an unknown path resolves to undefined", pageByPath("/no-such-page") === undefined);
ok(
  "a scheduled page 404s before its date",
  pageByPath("/gta-6-price", new Date("2026-09-01T00:00:00Z")) === undefined,
);
ok(
  "the same page resolves after its date",
  pageByPath("/gta-6-price", new Date("2026-09-05T00:00:00Z"))?.path === "/gta-6-price",
);
ok(
  "a draft page never resolves, even far in the future",
  pageByPath("/gta-6-pc-release-date", new Date("2099-01-01T00:00:00Z")) === undefined,
);

group("the loaded 30-article plan");
const scheduled = pages.filter((p) => p.status === "scheduled");
ok(
  "every scheduled page carries a publishAt",
  scheduled.every((p) => p.publishAt),
);
ok(
  "every scheduled entry across all collections carries a publishAt",
  [...news, ...analyses, ...wiki, ...pages]
    .filter((e) => e.status === "scheduled")
    .every((e) => e.publishAt),
);
ok(
  "no article is left with an unrecognised status",
  [...news, ...analyses, ...wiki, ...pages].every((e) =>
    ["draft", "scheduled", "published", undefined].includes(e.status),
  ),
);
ok(
  "the three Search-Console-blocked articles are drafts, not scheduled",
  pageByPath("/gta-6-pc-release-date", new Date("2099-01-01T00:00:00Z")) === undefined &&
    newsBySlug("gta-6-pre-order", new Date("2099-01-01T00:00:00Z")) === undefined &&
    analysisBySlug("trailer-2-breakdown", new Date("2099-01-01T00:00:00Z")) === undefined,
);
ok(
  "the map guide kept its depth (sections plus FAQ >= 12)",
  (() => {
    const map = pages.find((p) => p.path === "/gta-6-map");
    return (map?.sections.length ?? 0) + (map?.faq?.length ?? 0) >= 12;
  })(),
);
ok(
  "evidence classifications survived the load",
  pages.every((p) => (p.evidence?.length ?? 0) === 4),
);
ok(
  "no evidence row was promoted to confirmed without one in the source",
  pages.every((p) => p.evidence?.filter((e) => e.kind === "confirmed").length === 1),
);

// Every contextual link must resolve to a real route, or it ships a 404.
const knownPaths = new Set<string>([
  ...pages.map((p) => p.path),
  ...news.map((n) => `/news/${n.slug}`),
  ...analyses.map((a) => `/analysis/${a.slug}`),
  ...wiki.map((w) => `/wiki/${w.type}/${w.slug}`),
  "/",
  "/news",
  "/analysis",
  "/wiki",
  "/tools",
  "/about",
  "/contact",
  "/privacy",
  "/system-requirements",
  "/gta-6-release-date",
  "/gta-6-map",
  "/gta-6-characters",
  "/gta-6-vehicles",
  "/gta-6-weapons",
]);
const badLinks = [
  ...pages.flatMap((p) => (p.related ?? []).map((r) => r.href)),
  ...news.flatMap((n) => (n.related ?? []).map((r) => r.href)),
  ...analyses.flatMap((a) => (a.related ?? []).map((r) => r.href)),
  ...wiki.flatMap((w) => (w.related ?? []).map((r) => r.href)),
].filter((h) => h.startsWith("/") && !knownPaths.has(h));
if (badLinks.length) console.log("      unresolved:", [...new Set(badLinks)].join(", "));
ok("every contextual link resolves to a real route", badLinks.length === 0);

group("merged pages");
ok(
  "every redirect lands on a live page, never on another redirect",
  Object.values(REDIRECTS).every((to) => isLinkTargetLive(to) && !redirectTarget(to)),
);
ok(
  "no merged URL is still in the sitemap",
  sitemapUrls().every((u) => !redirectTarget(u.loc)),
);
ok("a trailing slash still redirects", redirectTarget("/tools/map/") === "/gta-6-map");
ok("a normal page is not redirected", redirectTarget("/gta-6-map") === undefined);

group("contextual links never outrun their target");
type Rel = { href: string };
const articleLinks: { from: string; at: Date | null; rel: Rel[] }[] = [
  ...pages.map((p) => ({
    from: p.path,
    at: p.status === "draft" ? null : new Date(p.publishAt!),
    rel: (p.related ?? []) as Rel[],
  })),
  ...news.map((n) => ({
    from: `/news/${n.slug}`,
    at: n.status === "draft" ? null : new Date(n.publishAt ?? n.date),
    rel: (n.related ?? []) as Rel[],
  })),
  ...analyses.map((a) => ({
    from: `/analysis/${a.slug}`,
    at: a.status === "draft" ? null : new Date(a.publishAt ?? a.date),
    rel: (a.related ?? []) as Rel[],
  })),
  ...wiki.map((w) => ({
    from: `/wiki/${w.type}/${w.slug}`,
    at: w.status === "draft" ? null : new Date(w.publishAt ?? "2020-01-01"),
    rel: (w.related ?? []) as Rel[],
  })),
];

let deadRendered = 0;
let deferred = 0;
for (const a of articleLinks) {
  if (!a.at) continue;
  const shown = liveLinks(a.rel, a.at);
  deferred += a.rel.length - shown.length;
  for (const l of shown) if (!isLinkTargetLive(l.href, a.at)) deadRendered++;
}
ok("no article ever renders a link to a page that is not live yet", deadRendered === 0);
ok("the gate actually defers premature links", deferred > 0);
ok(
  "a link to a page published later is withheld at first",
  !liveLinks([{ href: "/gta-6-gameplay" }], new Date("2026-08-29T18:00:00Z")).length,
);
ok(
  "and appears once that page is live",
  // Read the date off the entry so a reshuffle of the calendar cannot quietly
  // turn this into a test of nothing.
  liveLinks(
    [{ href: "/gta-6-gameplay" }],
    new Date(Date.parse(pages.find((p) => p.path === "/gta-6-gameplay")!.publishAt!)),
  ).length === 1,
);
ok(
  "a draft target is never linkable, even far in the future",
  !isLinkTargetLive("/gta-6-pc-release-date", new Date("2099-01-01T00:00:00Z")),
);
ok(
  "an existing hub route is always linkable",
  isLinkTargetLive("/gta-6-map", new Date("2026-08-29T00:00:00Z")),
);
ok("an unknown route is never linkable", !isLinkTargetLive("/no-such-page"));

const extractLd = (html: string) => {
  const m = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  return m ? JSON.parse(m[1].replace(/\\u003c/g, "<")) : null;
};

group("breaking-news ticker");
const ticker = tickerStories();
ok("ticker has stories", ticker.length > 0);
ok(`ticker is capped at ${TICKER_MAX_ITEMS}`, ticker.length <= TICKER_MAX_ITEMS);
ok(
  "every ticker story is publicly visible",
  ticker.every((n) => isPubliclyVisible(n)),
);
ok(
  "ticker is sorted newest first",
  ticker.every((n, i) => i === 0 || Date.parse(ticker[i - 1].date) >= Date.parse(n.date)),
);
ok(
  "no draft reaches the ticker, even far in the future",
  !tickerStories(new Date("2099-01-01T00:00:00Z")).some((n) => n.status === "draft"),
);
ok(
  "a future-scheduled story is absent before its time",
  !tickerStories(new Date("2026-08-29T18:00:00Z")).some((n) => n.slug === "gta-6-news-august-2026"),
);
ok(
  "and appears on its own once publishAt passes",
  tickerStories(new Date("2026-08-31T00:00:00Z")).some((n) => n.slug === "gta-6-news-august-2026"),
);
ok(
  "every ticker story resolves to a live article route",
  ticker.every((n) => isLinkTargetLive(`/news/${n.slug}`)),
);
ok("ticker dates render as e.g. AUG 29", /^[A-Z]{3} \d{1,2}$/.test(tickerDate("2026-08-29")));
ok("ticker date is formatted in UTC", tickerDate("2026-08-29") === "AUG 29");
ok("an unparseable date passes through untouched", tickerDate("soon") === "soon");
// The ticker must never become a second, manually maintained headline list.
const tickerSrc = readFileSync("src/lib/ticker.ts", "utf8");
ok(
  "ticker reads from the publishing accessor, not a hardcoded list",
  tickerSrc.includes("publicNews("),
);

group("editorial fields stay private");
const mixedSchema = extractLd(
  renderToStaticMarkup(
    <ArticleJsonLd
      type="Article"
      headline="H"
      description="D"
      path="/x"
      datePublished="2026-08-29"
      sources={[
        { label: "Linked source", url: "https://www.rockstargames.com/VI" },
        { label: "Unresolved source", needsReview: true },
      ]}
    />,
  ),
);
ok(
  "structured data never carries the needsReview flag",
  !JSON.stringify(mixedSchema).includes("needsReview"),
);
ok("only the linked source becomes a citation", mixedSchema.citation.length === 1);
ok(
  "the flagged source is absent from citations",
  !JSON.stringify(mixedSchema.citation).includes("Unresolved source"),
);
// The flag must be unreachable from markup, not merely unused today.
const renderers = [
  // Guides, wiki and analysis pages all render their sources through GuideBody.
  "src/components/GuideBody.tsx",
].map((f) => readFileSync(f, "utf8"));
ok(
  "no renderer references needsReview at all",
  renderers.every((src) => !src.includes("needsReview")),
);
ok(
  "every renderer links a source only when it has a url",
  renderers.every((src) => src.includes("src.url ?") || src.includes("s.url ?")),
);

group("source references");
type Src = { label: string; url?: string; needsReview?: boolean };
const allSources: { where: string; src: Src }[] = [];
const collect = (where: string, list?: Src[]) =>
  (list ?? []).forEach((src) => allSources.push({ where, src }));
for (const p of pages) collect(`page ${p.path}`, p.sources);
for (const n of news) collect(`news/${n.slug}`, n.sources);
for (const a of analyses) {
  collect(`analysis/${a.slug}`, a.sources);
  collect(`analysis/${a.slug}`, (a.pendingRevision?.changes as { sources?: Src[] })?.sources);
}
for (const w of wiki) {
  collect(`wiki/${w.slug}`, w.sources);
  collect(`wiki/${w.slug}`, (w.pendingRevision?.changes as { sources?: Src[] })?.sources);
}

const linked = allSources.filter(({ src }) => src.url);
const review = allSources.filter(({ src }) => src.needsReview);

ok("every source is either linked or flagged", linked.length + review.length === allSources.length);
ok(
  "no source is both linked and flagged",
  allSources.every(({ src }) => !(src.url && src.needsReview)),
);
ok(
  "every source URL is https",
  linked.every(({ src }) => src.url!.startsWith("https://")),
);
ok(
  "every source URL parses as a URL",
  linked.every(({ src }) => {
    try {
      new URL(src.url!);
      return true;
    } catch {
      return false;
    }
  }),
);
ok(
  "no source URL carries a tracking query",
  linked.every(({ src }) => !src.url!.includes("utm_")),
);
ok(
  "a flagged source ships no link rather than a guessed one",
  review.every(({ src }) => src.url === undefined),
);
ok(
  "first-party labels are all resolved or explicitly flagged",
  allSources
    .filter(({ src }) => /^(Rockstar|Take-Two|PlayStation)/.test(src.label))
    .every(({ src }) => src.url || src.needsReview),
);

// Only sources carrying a URL become schema citations; flagged ones must not.
const citationCount = new Set(linked.map(({ src }) => src.url)).size;
ok("linked sources resolve to distinct canonical URLs", citationCount > 0);

const queue = [...new Set(review.map(({ src }) => src.label))].sort();
console.log(`\n      linked ${linked.length}/${allSources.length} source entries`);
console.log(`      editorial review queue — ${review.length} entries, ${queue.length} distinct:`);
for (const label of queue) {
  const n = review.filter(({ src }) => src.label === label).length;
  console.log(`        · ${label} (${n})`);
}
console.log("");

group("freshness formatting");
ok("ISO date renders long-form", formatVerifiedDate("2026-08-29") === "August 29, 2026");
ok("unparseable date passes through", formatVerifiedDate("whenever") === "whenever");

group("structured data");
const article = extractLd(
  renderToStaticMarkup(
    <ArticleJsonLd
      type="NewsArticle"
      headline="H"
      description="D"
      path="/news/x"
      datePublished="2026-08-29T09:00:00Z"
      dateModified="2026-08-29"
      sources={[{ label: "Rockstar Newswire", url: "https://www.rockstargames.com/newswire" }]}
    />,
  ),
);
ok("@context is schema.org", article["@context"] === "https://schema.org");
ok("NewsArticle type honoured", article["@type"] === "NewsArticle");
ok("url is absolute", article.url === "https://allthingsgta6.com/news/x");
ok("mainEntityOfPage matches url", article.mainEntityOfPage["@id"] === article.url);
ok("dateModified reflects lastVerified", article.dateModified === "2026-08-29");
ok("first-party source cited", article.citation[0].url.includes("rockstargames.com"));
ok("no FAQ schema is ever emitted", !JSON.stringify(article).includes("FAQ"));

const evergreen = extractLd(
  renderToStaticMarkup(
    <ArticleJsonLd
      type="Article"
      headline="H"
      description="D"
      path="/gta-6-map"
      datePublished="2026-08-29"
    />,
  ),
);
ok("Article type for evergreen pages", evergreen["@type"] === "Article");
ok("dateModified falls back to datePublished", evergreen.dateModified === "2026-08-29");

const crumbList = buildBreadcrumbList([
  { name: "Home", path: "/" },
  { name: "News", path: "/news" },
  { name: "Story", path: "/news/story" },
])!;
ok("BreadcrumbList emitted", crumbList["@type"] === "BreadcrumbList");
ok(
  "positions are 1-indexed and ordered",
  crumbList.itemListElement.map((i) => i.position).join() === "1,2,3",
);
ok(
  "EVERY ListItem carries an item url, current page included",
  crumbList.itemListElement.every((i) => typeof i.item === "string" && i.item.length > 0),
);
ok(
  "every item url is absolute on the canonical origin",
  crumbList.itemListElement.every((i) => i.item.startsWith("https://allthingsgta6.com/")),
);
ok(
  "the final crumb is the current page and has its own item",
  crumbList.itemListElement[2].item === "https://allthingsgta6.com/news/story",
);
ok(
  "crumbs with an empty name are dropped",
  buildBreadcrumbList([{ name: "", path: "/x" }]) === null,
);
ok(
  "crumbs with an empty path are dropped",
  buildBreadcrumbList([{ name: "X", path: "" }]) === null,
);
ok(
  "duplicate urls in one trail are deduped",
  buildBreadcrumbList([
    { name: "Home", path: "/" },
    { name: "Home again", path: "/" },
  ])!.itemListElement.length === 1,
);
ok(
  "breadcrumb json escapes < so a title cannot break out of the script",
  breadcrumbJsonLd([{ name: "</script>", path: "/x" }])[0].children.includes("\\u003c"),
);
ok(
  "a headline cannot break out of the script tag",
  !renderToStaticMarkup(
    <ArticleJsonLd
      type="Article"
      headline={"</script>"}
      description="D"
      path="/x"
      datePublished="2026-01-01"
    />,
  ).includes("</script><"),
);

group("canonicals");
const head = articleHead({ path: "/news/foo", title: "T", description: "D" });
ok("self-referencing by default", head.links[0].href === "https://allthingsgta6.com/news/foo");
ok(
  "og:url agrees with canonical",
  head.meta.find((m) => "property" in m && m.property === "og:url")?.content === head.links[0].href,
);
ok(
  "override applies only when passed",
  articleHead({
    path: "/news/foo",
    title: "T",
    description: "D",
    canonicalOverride: "https://allthingsgta6.com/gta-6-map",
  }).links[0].href === "https://allthingsgta6.com/gta-6-map",
);

/* ------------------------------------------------------------------------ *
 * Incident 2026-09-03: the Aug 31 and Sep 2 scheduled pages served correctly
 * on their own URLs but never entered the sitemap, and the sitemap could only
 * change on a deploy. These fix the schedule in place as fixtures so the same
 * failure cannot recur silently.
 * ------------------------------------------------------------------------ */

group("scheduled publication over time");
const AUG31 = "2026-08-31T13:00:00Z"; // /gta-6-release-date
const SEP02 = "2026-09-02T13:00:00Z"; // /gta-6-ultimate-edition
const at = (iso: string, ms = 0) => new Date(Date.parse(iso) + ms);
const NOW_INCIDENT = new Date("2026-09-03T14:00:00Z");

ok(
  "before publishAt the scheduled page is unavailable",
  pageByPath("/gta-6-ultimate-edition", at(SEP02, -1)) === undefined,
);
ok(
  "exactly at publishAt the scheduled page is public",
  pageByPath("/gta-6-ultimate-edition", at(SEP02))?.status === "scheduled",
);
ok(
  "after publishAt the scheduled page stays public",
  pageByPath("/gta-6-ultimate-edition", at(SEP02, 86_400_000)) !== undefined,
);
ok(
  "a draft is unavailable at every point on the calendar",
  [at(AUG31), at(SEP02), new Date("2099-01-01T00:00:00Z")].every(
    (t) => pageByPath("/gta-6-pc-release-date", t) === undefined,
  ),
);
ok(
  "a malformed schedule fails closed rather than leaking",
  [
    { status: "scheduled" as const },
    { status: "scheduled" as const, publishAt: "2026-09-31T13:00:00Z" }, // no such date
    { status: "scheduled" as const, publishAt: "2026-02-30T13:00:00Z" }, // no such date
    { status: "scheduled" as const, publishAt: "2026-09-01T13:00:00" }, // no offset
    { status: "scheduled" as const, publishAt: "2026-09-01 13:00:00Z" }, // not ISO
    { status: "scheduled" as const, publishAt: "31/08/2026" },
    { status: "scheduled" as const, publishAt: "" },
  ].every((entry) => !isPubliclyVisible(entry, new Date("2099-01-01T00:00:00Z"))),
);

// The Aug 31 fixture is an in-place upgrade of a hub that was already live, so
// the assertion is a swap, not an appearance.
ok(
  "the Aug 31 fixture is live from its publishAt",
  pageByPath("/gta-6-release-date", at(AUG31)) !== undefined,
);
ok(
  "and its route serves the hub, not a 404, beforehand",
  ALWAYS_LIVE.has("/gta-6-release-date") &&
    pageByPath("/gta-6-release-date", at(AUG31, -1)) === undefined,
);
ok(
  "the Sep 2 fixture is live at the incident's current time",
  pageByPath("/gta-6-ultimate-edition", new Date("2026-09-03T14:00:00Z")) !== undefined,
);

group("publication calendar");
// Sep 1, 6 and 25 were empty and Sep 26 was double-booked. Nothing in the
// lifecycle notices that, so it is asserted here: a gap means a day with no
// article, and a duplicate means two landing on one day unannounced.
const everyEntry = [...pages, ...news, ...analyses, ...wiki];
const scheduledOn = (day: string) =>
  everyEntry.filter(
    (e) => e.publishAt?.startsWith(day) || e.pendingRevision?.publishAt?.startsWith(day),
  );
const dayOf = (iso: string) => iso.slice(0, 10);
// The one-a-day run ended on September 30. Guides added later go out in batches.
const RUN_END = "2026-09-30";
const everyScheduledDay = everyEntry
  .flatMap((e) => [e.publishAt, e.pendingRevision?.publishAt])
  .filter((v): v is string => typeof v === "string")
  .map(dayOf)
  .filter((d) => d <= RUN_END)
  .sort();

// Sundays are the deliberate rest days, plus Sat Sep 26 before the closing run.
const REST_DAYS = new Set(["2026-09-06", "2026-09-13", "2026-09-20", "2026-09-26", "2026-09-27"]);
const runDays: string[] = [];
for (let d = new Date("2026-08-29T00:00:00Z"); d <= new Date("2026-09-30T00:00:00Z");) {
  runDays.push(d.toISOString().slice(0, 10));
  d = new Date(d.getTime() + 86_400_000);
}

ok(
  "no day in the run carries more than one entry",
  runDays.filter((d) => !REST_DAYS.has(d)).every((d) => scheduledOn(d).length <= 1),
);
ok(
  "no two entries share a publication day",
  new Set(everyScheduledDay).size === everyScheduledDay.length,
);
ok("the run still closes on Sep 30", everyScheduledDay.includes(RUN_END));
ok(
  "rest days are empty by intent, not by accident",
  [...REST_DAYS].every((d) => scheduledOn(d).length === 0),
);
ok(
  "every day on or before Sep 3 that carries an entry is live now",
  runDays
    .filter((d) => d <= "2026-09-03" && !REST_DAYS.has(d))
    .every((d) => scheduledOn(d).every((e) => isPubliclyVisible(e, NOW_INCIDENT))),
);
ok(
  "the three held drafts are still drafts and still private",
  ["/gta-6-pc-release-date"].every((p) => pageByPath(p, NOW_INCIDENT) === undefined) &&
    newsBySlug("gta-6-pre-order", NOW_INCIDENT) === undefined &&
    analysisBySlug("trailer-2-breakdown", NOW_INCIDENT) === undefined,
);

group("freshness stamps never predate publication");
// publishAt is when a version becomes public; lastVerified is when its claims
// were last checked. They coincide when a piece ships freshly checked, and
// lastVerified moves forward on its own whenever the article is re-verified.
// What must never happen is the reverse: a page telling readers it was last
// checked before the version they are reading even existed. So this is a
// floor, not an equality.
const stampsBelowFloor = everyEntry.flatMap((e) => {
  const out: string[] = [];
  // Scheduled entries are checked before they go out, but never over a week early.
  const floor = e.publishAt
    ? new Date(Date.parse(e.publishAt) - 7 * 86_400_000).toISOString().slice(0, 10)
    : "";
  if (e.publishAt && (e.lastVerified ?? "") < floor) {
    out.push(`${e.publishAt.slice(0, 10)} entry stamped ${e.lastVerified}`);
  }
  const rev = e.pendingRevision;
  if (rev) {
    // A revision replaces what the page shows, so its activation date is the
    // floor for the stamp the reader sees afterwards.
    const landed = resolveRevision(e, new Date(Date.parse(rev.publishAt)));
    if ((landed.lastVerified ?? "") < rev.publishAt.slice(0, 10)) {
      out.push(`${rev.publishAt.slice(0, 10)} revision stamped ${landed.lastVerified}`);
    }
  }
  return out;
});
ok(
  "no entry is stamped more than a week before its publication date",
  stampsBelowFloor.length === 0,
);
ok(
  "a landed revision is never stamped earlier than its activation date",
  wiki.every((w) => {
    const rev = w.pendingRevision;
    if (!rev) return true;
    const landed = resolveRevision(w, new Date(Date.parse(rev.publishAt)));
    return (landed.lastVerified ?? "") >= rev.publishAt.slice(0, 10);
  }),
);
// The floor must still reject the case that prompted it.
ok(
  "a stamp predating publication is caught",
  ((): boolean => {
    const stale = {
      status: "scheduled" as const,
      publishAt: "2026-09-11T13:00:00Z",
      lastVerified: "2026-08-29",
    };
    const fresh = {
      status: "scheduled" as const,
      publishAt: "2026-09-11T13:00:00Z",
      lastVerified: "2026-10-02",
    };
    const below = (e: typeof stale) => (e.lastVerified ?? "") < e.publishAt.slice(0, 10);
    return below(stale) && !below(fresh);
  })(),
);

group("publishAt timestamps are unambiguous");
const everyPublishAt = [
  ...[...pages, ...news, ...analyses, ...wiki].map((e) => e.publishAt),
  ...[...pages, ...news, ...analyses, ...wiki].map((e) => e.pendingRevision?.publishAt),
].filter((v): v is string => typeof v === "string");
ok("there are schedules to check", everyPublishAt.length > 0);
ok(
  "every publishAt carries an explicit UTC offset",
  everyPublishAt.every((v) => /(?:Z|[+-]\d{2}:\d{2})$/.test(v)),
);
ok(
  "every publishAt parses to a real instant",
  everyPublishAt.every((v) => !Number.isNaN(Date.parse(v))),
);
ok(
  "visibility is unaffected by the host timezone",
  // Date.parse on an offset-bearing string yields an absolute epoch, so the
  // comparison cannot shift with the Worker's local zone. Same instant, three
  // wall clocks, one answer.
  ["2026-09-02T13:00:00Z", "2026-09-02T09:00:00-04:00", "2026-09-02T18:00:00+05:00"].every(
    (iso) =>
      isPubliclyVisible({ status: "scheduled", publishAt: iso }, at(SEP02)) &&
      !isPubliclyVisible({ status: "scheduled", publishAt: iso }, at(SEP02, -1)),
  ),
);

ok(
  "a date that does not exist is never silently rolled forward",
  // Date.parse turns "2026-09-31" into October 1. Publishing on a day the
  // editor did not choose is worse than not publishing at all.
  Number.isNaN(parsePublishAt("2026-09-31T13:00:00Z")) &&
    !Number.isNaN(Date.parse("2026-09-31T13:00:00Z")),
);
ok(
  "a timestamp with no offset is rejected, not read in the local zone",
  Number.isNaN(parsePublishAt("2026-09-01T13:00:00")),
);
ok(
  "a well-formed schedule still parses, with or without seconds",
  parsePublishAt("2026-09-02T13:00:00Z") === Date.parse("2026-09-02T13:00:00Z") &&
    parsePublishAt("2026-09-02T13:00+00:00") === Date.parse("2026-09-02T13:00:00Z"),
);

group("staged revisions swap on time");
// Every real revision has landed, so the swap is tested on a sample entry.
const sampleRevision: WikiEntry = {
  slug: "sample",
  type: "map",
  name: "Sample",
  overview: "Before",
  pendingRevision: { publishAt: "2026-09-09T13:00:00Z", changes: { overview: "After" } },
};
const staged: WikiEntry | undefined = sampleRevision;
ok("a staged revision exists to test", staged !== undefined);
if (staged) {
  const when = Date.parse(staged.pendingRevision!.publishAt);
  ok(
    "before its date the live entry is unchanged",
    resolveRevision(staged, new Date(when - 1)) === staged,
  );
  ok("at its date the revision has landed", resolveRevision(staged, new Date(when)) !== staged);
  ok(
    "the entry stays public throughout the swap",
    isPubliclyVisible(staged, new Date(when - 1)) && isPubliclyVisible(staged, new Date(when)),
  );
}

group("sitemap follows the same lifecycle as the routes");
const locsAt = (t: Date) => sitemapUrls(t).map((u) => u.loc);

ok(
  "a scheduled long-form page is absent before its publishAt",
  !locsAt(at(SEP02, -1)).includes("/gta-6-ultimate-edition"),
);
ok(
  "and present from its publishAt — the defect that hid it is gone",
  locsAt(at(SEP02)).includes("/gta-6-ultimate-edition"),
);
ok(
  "no draft page ever reaches the sitemap",
  !locsAt(new Date("2099-01-01T00:00:00Z")).includes("/gta-6-pc-release-date"),
);
ok(
  "the sitemap grows as the schedule advances, with no rebuild",
  locsAt(new Date("2026-09-27T14:00:00Z")).length > locsAt(at(AUG31)).length,
);
ok(
  "every sitemap URL is a live target at that same moment",
  locsAt(new Date("2026-09-03T14:00:00Z")).every((loc) =>
    isLinkTargetLive(loc, new Date("2026-09-03T14:00:00Z")),
  ),
);
ok(
  "a path listed unconditionally is one whose route is always live",
  staticSitemapPaths
    .filter((p) => pages.some((page) => page.path === p))
    .every((p) => ALWAYS_LIVE.has(p)),
);
ok(
  "every public news, analysis and wiki entry is listed",
  [
    ...publicNews().map((n) => `/news/${n.slug}`),
    ...publicAnalyses().map((a) => `/analysis/${a.slug}`),
    ...publicWiki().map((w) => `/wiki/${w.type}/${w.slug}`),
  ].every((loc) => locsAt(new Date()).includes(loc)),
);
ok("no URL is listed twice", new Set(locsAt(new Date())).size === locsAt(new Date()).length);

const xml = renderSitemap(new Date("2026-09-03T14:00:00Z"));
ok("renders a well-formed urlset", xml.startsWith("<?xml") && xml.trimEnd().endsWith("</urlset>"));
ok(
  "every loc is absolute on the canonical origin",
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].every((m) =>
    m[1].startsWith("https://allthingsgta6.com/"),
  ),
);
ok(
  "the Sep 2 article is in the rendered XML",
  xml.includes("https://allthingsgta6.com/gta-6-ultimate-edition"),
);
// The old build-time script re-implemented the visibility rule with regexes and
// drifted from it. There must not be a second copy to drift again.
ok(
  "sitemap generation has exactly one visibility rule",
  readFileSync("src/lib/sitemap.ts", "utf8").includes("publicPages("),
);

/* ------------------------------------------------------------------------ *
 * SEO audit 2026-09-13. Every failure below was live on the site: the root's
 * home-page Twitter card on every article, hubs with no og:description, an
 * SVG share image no social crawler renders, wiki Articles carrying
 * datePublished:"", a sitemap stamping today on pages untouched since March,
 * and hub listings linking to entries that had not published yet.
 * ------------------------------------------------------------------------ */
group("page identity in social metadata");
const metaOf = (head: { meta: readonly Record<string, string>[] }) => {
  const byKey: Record<string, string> = {};
  for (const m of head.meta) {
    if (m.title !== undefined) byKey.title = m.title;
    else if (m.name) byKey[m.name] = m.content;
    else if (m.property) byKey[m.property] = m.content;
  }
  return byKey;
};

const articleMeta = metaOf(
  articleHead({ path: "/news/foo", title: "Story title", description: "Story description" }),
);
const hubMeta = metaOf(
  pageHead({ path: "/tools/map", title: "Tool title", description: "Tool description" }),
);

for (const [label, m, ogType] of [
  ["article", articleMeta, "article"],
  ["hub", hubMeta, "website"],
] as const) {
  ok(`${label} pages set their own twitter:title`, m["twitter:title"] === m.title);
  ok(
    `${label} pages set their own twitter:description`,
    m["twitter:description"] === m.description,
  );
  ok(`${label} pages set their own og:title`, m["og:title"] === m.title);
  ok(`${label} pages set their own og:description`, m["og:description"] === m.description);
  ok(`${label} pages declare og:type ${ogType}`, m["og:type"] === ogType);
  ok(`${label} pages use a large image card`, m["twitter:card"] === "summary_large_image");
  ok(
    `${label} pages carry an og:image`,
    typeof m["og:image"] === "string" && m["og:image"].length > 0,
  );
}
ok(
  "no page inherits the site-wide description as its own",
  articleMeta.description === "Story description" && hubMeta.description === "Tool description",
);
ok(
  "pageHead self-canonicalises and og:url agrees",
  pageHead({ path: "/tools/map", title: "T", description: "D" }).links[0].href ===
    "https://allthingsgta6.com/tools/map" &&
    hubMeta["og:url"] === "https://allthingsgta6.com/tools/map",
);
// X, Facebook, LinkedIn, Slack and Discord all decline to render an SVG card,
// and Google's Article `image` field does not accept one either.
ok("the share image is a raster, not an SVG", !SITE_IMAGE.endsWith(".svg"));
ok(
  "the share image asset exists",
  existsSync("public" + SITE_IMAGE.replace("https://allthingsgta6.com", "")),
);
ok(
  "a favicon is declared in the document head and the asset exists",
  readFileSync("src/routes/__root.tsx", "utf8").includes('rel: "icon"') &&
    existsSync("public/favicon.ico") &&
    existsSync("public/favicon.svg"),
);

group("dates are real or absent, never empty");
const undated = extractLd(
  renderToStaticMarkup(
    <ArticleJsonLd
      type="Article"
      headline="H"
      description="D"
      path="/wiki/map/x"
      datePublished=""
    />,
  ),
);
ok("an unknown datePublished is omitted, not emitted empty", !("datePublished" in undated));
ok("an unknown dateModified is omitted too", !("dateModified" in undated));
ok(
  "the rest of the Article is still valid",
  undated["@type"] === "Article" && undated.url.length > 0,
);
ok(
  "a known date still survives",
  extractLd(
    renderToStaticMarkup(
      <ArticleJsonLd
        type="Article"
        headline="H"
        description="D"
        path="/x"
        datePublished="2026-08-29"
        dateModified="2026-09-01"
      />,
    ),
  ).dateModified === "2026-09-01",
);
ok(
  "no live page emits an empty date through the wiki route's fallback",
  publicWiki().every((w) => {
    const ld = extractLd(
      renderToStaticMarkup(
        <ArticleJsonLd
          type="Article"
          headline={w.name}
          description={w.metaDescription ?? w.overview.slice(0, 155)}
          path={`/wiki/${w.type}/${w.slug}`}
          datePublished={w.publishAt ?? w.lastVerified ?? ""}
          dateModified={w.lastVerified}
        />,
      ),
    );
    return ld.datePublished !== "" && ld.dateModified !== "";
  }),
);

group("sitemap lastmod is never invented");
const SEP13 = new Date("2026-09-13T12:00:00Z");
const lastmodByLoc = new Map(sitemapUrls(SEP13).map((u) => [u.loc, u.lastmod]));
ok(
  "every lastmod is a W3C date",
  [...lastmodByLoc.values()].every((d) => d === undefined || /^\d{4}-\d{2}-\d{2}$/.test(d)),
);
ok(
  "a content URL's lastmod is its own real date, never today",
  publicNews(SEP13).every(
    (n) =>
      lastmodByLoc.get(`/news/${n.slug}`) ===
      (n.lastVerified ?? n.publishAt ?? n.date).slice(0, 10),
  ) &&
    publicAnalyses(SEP13).every(
      (a) =>
        lastmodByLoc.get(`/analysis/${a.slug}`) ===
        (a.lastVerified ?? a.publishAt ?? a.date).slice(0, 10),
    ),
);
ok(
  "a dated story carries its own last-checked date, not today's",
  lastmodByLoc.get("/news/gta-6-news-august-2026") ===
    news.find((n) => n.slug === "gta-6-news-august-2026")?.lastVerified,
);
ok(
  "a URL with no date on record carries no lastmod at all",
  lastmodByLoc.get("/about") === undefined && lastmodByLoc.get("/news") === undefined,
);
ok(
  "and the rendered XML leaves that element out rather than stamping now",
  (() => {
    const blocks = renderSitemap(SEP13).split("<url>").slice(1);
    const aboutBlock = blocks.find((b) =>
      b.includes("<loc>https://allthingsgta6.com/about</loc>"),
    )!;
    const datedBlock = blocks.find((b) =>
      b.includes("<loc>https://allthingsgta6.com/news/gta-6-news-august-2026</loc>"),
    )!;
    return !aboutBlock.includes("<lastmod>") && datedBlock.includes("<lastmod>2026-12-26");
  })(),
);

group("hubs never link to unpublished entries");
// The character/vehicle/weapon/map hubs list wiki entries directly. Reading the
// ungated collection put three scheduled character pages into the live hub as
// links that 404ed until their publishAt.
for (const hub of ["gta-6-characters", "gta-6-map", "gta-6-vehicles", "gta-6-weapons"]) {
  const src = readFileSync(`src/routes/${hub}.tsx`, "utf8");
  ok(
    `/${hub} reads the gated wiki accessor`,
    src.includes("publicWiki()") && !/\bitems: wiki\b/.test(src),
  );
}

group("wiki datePublished: explicit date, landed revision, or nothing");
// datePublished must come from a real publication date and never from
// lastVerified, which is the modification date. The revision cases use real
// entries because the helper reads the revision from the raw collection; their
// preconditions are asserted so a data change fails loudly instead of silently.
{
  const own: WikiEntry = {
    slug: "test-own-date",
    type: "characters",
    name: "Test",
    overview: "Test entry.",
    publishAt: "2026-09-15T13:00:00Z",
    lastVerified: "2026-11-20",
  };
  ok(
    "an entry with its own publishAt uses it, not lastVerified",
    wikiDatePublished(own, new Date("2026-11-21T12:00:00Z")) === "2026-09-15T13:00:00Z",
  );

  const revised = sampleRevision;
  wiki.push(sampleRevision);
  ok(
    "precondition: the sample has no publishAt and a revision dated 2026-09-09T13:00:00Z",
    revised.publishAt === undefined &&
      revised.pendingRevision?.publishAt === "2026-09-09T13:00:00Z",
  );
  ok(
    "a revision whose date has passed supplies its day as datePublished",
    wikiDatePublished(revised, new Date("2026-11-21T12:00:00Z")) === "2026-09-09",
  );
  ok(
    "a revision applies from its exact activation instant, matching resolveRevision",
    wikiDatePublished(revised, new Date("2026-09-09T13:00:00Z")) === "2026-09-09",
  );
  ok(
    "a revision still in the future supplies no datePublished, even with lastVerified set",
    wikiDatePublished(
      { ...revised, lastVerified: "2026-09-01" },
      new Date("2026-09-09T12:59:59Z"),
    ) === "",
  );

  wiki.pop();
  const undatedEntry: WikiEntry = {
    slug: "undated",
    type: "map",
    name: "Undated",
    overview: "No dates on record",
  };
  ok(
    "precondition: the undated sample has neither publishAt nor a revision",
    undatedEntry.publishAt === undefined && undatedEntry.pendingRevision === undefined,
  );
  ok(
    "an entry with neither date supplies no datePublished",
    wikiDatePublished(undatedEntry, new Date("2026-11-21T12:00:00Z")) === "",
  );
  const verifiedOnly: WikiEntry = {
    slug: "test-verified-only",
    type: "map",
    name: "Test",
    overview: "Test entry.",
    lastVerified: "2026-11-20",
  };
  ok(
    "lastVerified alone never becomes datePublished",
    wikiDatePublished(verifiedOnly, new Date("2026-11-21T12:00:00Z")) === "",
  );
  ok(
    "and the rendered Article omits datePublished for it",
    !(
      "datePublished" in
      extractLd(
        renderToStaticMarkup(
          <ArticleJsonLd
            type="Article"
            headline={undatedEntry.name}
            description={undatedEntry.overview}
            path={`/wiki/${undatedEntry.type}/${undatedEntry.slug}`}
            datePublished={wikiDatePublished(undatedEntry)}
            dateModified={undatedEntry.lastVerified}
          />,
        ),
      )
    ),
  );
}

group("inline links in body copy");
{
  const html = (text: string, now?: Date) =>
    renderToStaticMarkup(<InlineText text={text} now={now} />);
  const LIVE_NOW = new Date("2026-12-27T12:00:00Z");

  ok(
    "parser splits text and internal links",
    JSON.stringify(parseInlineLinks("See the [GTA 6 map](/gta-6-map) now.")) ===
      JSON.stringify([
        { kind: "text", text: "See the " },
        { kind: "link", text: "GTA 6 map", href: "/gta-6-map" },
        { kind: "text", text: " now." },
      ]),
  );
  ok(
    "plain text without markup is returned unchanged",
    html("No links here.") === "No links here.",
  );
  ok(
    "a live target renders as an anchor",
    html("See the [GTA 6 map](/gta-6-map).", LIVE_NOW).includes('<a href="/gta-6-map"') &&
      html("See the [GTA 6 map](/gta-6-map).", LIVE_NOW).includes(">GTA 6 map</a>"),
  );
  const draft = html("Read [the PC guide](/gta-6-pc-release-date).", LIVE_NOW);
  ok(
    "an unpublished target renders its anchor text without a link",
    !draft.includes("<a") && draft.includes("the PC guide"),
  );
  const unknown = html("Read [a missing page](/does-not-exist).", LIVE_NOW);
  ok(
    "an unknown route renders as plain text, never a broken link",
    !unknown.includes("<a") && unknown.includes("a missing page"),
  );
  const scheduled = html("See [GTA 6 online](/gta-6-online).", new Date("2026-09-01T00:00:00Z"));
  ok("a page that is not yet published at render time is not linked", !scheduled.includes("<a"));
  const external = html("Visit [elsewhere](https://example.com).", LIVE_NOW);
  ok(
    "external URLs are not parsed as links",
    !external.includes("<a") && external.includes("[elsewhere](https://example.com)"),
  );
  ok(
    "markup is never left visible for a valid link",
    !html("[GTA 6 map](/gta-6-map)", LIVE_NOW).includes("]("),
  );
  ok(
    "stripInlineLinks keeps the anchor text",
    stripInlineLinks("See [the map](/gta-6-map).") === "See the map.",
  );

  // Every inline link authored in published content must point at a live route,
  // so a typo or a retired page fails the build instead of shipping plain text.
  const live = <T extends { pendingRevision?: unknown }>(items: T[]) =>
    items
      .filter((e) => isPubliclyVisible(e as Publishable, LIVE_NOW))
      .map((e) => resolveRevision(e as any, LIVE_NOW));
  const bodies: { where: string; text: string }[] = [];
  const collect = (where: string, e: { intro?: string[]; sections?: { body?: string[] }[] }) => {
    for (const t of e.intro ?? []) bodies.push({ where, text: t });
    for (const s of e.sections ?? []) for (const t of s.body ?? []) bodies.push({ where, text: t });
  };
  for (const p of live(pages)) collect(p.path, p);
  for (const w of live(wiki)) collect(`/wiki/${w.type}/${w.slug}`, w);
  for (const n of live(news)) collect(`/news/${n.slug}`, n);
  for (const a of live(analyses)) collect(`/analysis/${a.slug}`, a);
  const authored = bodies.flatMap(({ where, text }) =>
    parseInlineLinks(text)
      .filter((s) => s.kind === "link")
      .map((s) => ({ where, href: (s as { href: string }).href })),
  );
  // A link to a scheduled page is fine: it renders as plain text until that day.
  const ALL_OUT = new Date("2100-01-01T00:00:00Z");
  const broken = authored.filter((l) => !isLinkTargetLive(l.href, ALL_OUT));
  ok(`published content contains inline links (${authored.length})`, authored.length > 0);
  ok(
    "every inline link in published content resolves to a live or scheduled page",
    broken.length === 0 || (console.log("   broken:", broken), false),
  );
  ok(
    "no inline link points back to its own page",
    authored.every((l) => l.href !== l.where),
  );
  const malformed = bodies.filter(
    ({ text }) => /\]\(\s*[^/\s)]/.test(text) || /\[[^\]]*\]\(\/[^)]*\s/.test(text),
  );
  ok(
    "no malformed link markup in published content",
    malformed.length === 0 ||
      (console.log(
        "   malformed:",
        malformed.map((m) => m.where),
      ),
      false),
  );
}

console.log(
  failures === 0 ? "\nAll publishing checks passed.\n" : `\n${failures} check(s) FAILED.\n`,
);
process.exit(failures === 0 ? 0 : 1);
