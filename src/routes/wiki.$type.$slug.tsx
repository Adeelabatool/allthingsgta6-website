import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/StructuredData";
import { EvidenceStatusTable } from "@/components/Evidence";
import { LastVerified } from "@/components/LastVerified";
import { InlineText } from "@/components/InlineText";
import { Contents, FaqList, GuideFigure, QuickAnswer, headingId } from "@/components/GuideParts";
import { allWiki, wikiBySlug, publicWiki, wikiTypes, type WikiEntry } from "@/data/wiki";
import { parsePublishAt } from "@/lib/publishing";
import { SECTION_CRUMBS, articleHead, type Crumb } from "@/lib/seo";
import { liveLinks } from "@/lib/related";

/**
 * datePublished for a wiki entry: its own publishAt when it has one, otherwise
 * the day its current revision went live. Never lastVerified, which is the
 * modification date and is emitted as dateModified only. Entries with neither
 * date omit datePublished rather than inventing one.
 *
 * The loader returns the entry with any landed revision already applied, which
 * drops pendingRevision, so the revision's date is read from the raw entry. A
 * revision still in the future is ignored, matching resolveRevision.
 */
export function wikiDatePublished(entry: WikiEntry, now: Date = new Date()): string {
  if (entry.publishAt) return entry.publishAt;
  const rev = allWiki.find((w) => w.type === entry.type && w.slug === entry.slug)?.pendingRevision;
  if (!rev) return "";
  const at = parsePublishAt(rev.publishAt);
  return !Number.isNaN(at) && at <= now.getTime() ? rev.publishAt.slice(0, 10) : "";
}

/**
 * The one breadcrumb trail for a wiki entry.
 *
 * The rendered trail and the BreadcrumbList used to be written out separately,
 * and the JSON-LD was missing the entry-type crumb the reader can see — Google
 * expects the structured trail to match the visible one, so both now come from
 * here.
 */
function wikiTrail(entry: WikiEntry): Crumb[] {
  const typeLabel = wikiTypes.find((t) => t.slug === entry.type)?.label ?? entry.type;
  return [
    SECTION_CRUMBS.wiki,
    { name: typeLabel, path: `/wiki#${entry.type}` },
    { name: entry.name, path: `/wiki/${entry.type}/${entry.slug}` },
  ];
}

export const Route = createFileRoute("/wiki/$type/$slug")({
  loader: ({ params }) => {
    const entry = wikiBySlug(params.type, params.slug);
    if (!entry) throw notFound();
    return entry;
  },
  head: ({ loaderData }) =>
    loaderData
      ? articleHead({
          path: `/wiki/${loaderData.type}/${loaderData.slug}`,
          title: loaderData.seoTitle ?? `${loaderData.name} — GTA 6 Wiki`,
          description: loaderData.metaDescription ?? loaderData.overview.slice(0, 155),
          canonicalOverride: loaderData.canonicalOverride,
          crumbs: wikiTrail(loaderData),
        })
      : { meta: [], links: [] },
  component: WikiEntryPage,
  notFoundComponent: () => (
    <SiteShell>
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-extrabold">Wiki entry not found</h1>
      </div>
    </SiteShell>
  ),
});

function WikiEntryPage() {
  const w = Route.useLoaderData();
  const sameType = publicWiki()
    .filter((x) => x.type === w.type && x.slug !== w.slug)
    .slice(0, 4);

  return (
    <SiteShell>
      {/* Entity pages are evergreen reference, so Article rather than NewsArticle. */}
      <ArticleJsonLd
        type="Article"
        headline={w.title ?? w.name}
        description={w.metaDescription ?? w.overview.slice(0, 155)}
        path={`/wiki/${w.type}/${w.slug}`}
        // Entities predating the lifecycle fields carry no publication date.
        // ArticleJsonLd omits the field rather than emitting an empty one.
        datePublished={wikiDatePublished(w)}
        dateModified={w.lastVerified}
        sources={w.sources}
      />
      <article className="container-page py-10 grid gap-8 lg:grid-cols-[1fr_280px] max-w-6xl">
        <div className="min-w-0">
          <Breadcrumbs trail={wikiTrail(w)} />
          <div className="mt-4 chip chip-neon">{w.type}</div>
          <h1
            className={`heading-display mt-3 ${w.title ? "text-3xl md:text-5xl" : "text-4xl md:text-6xl"}`}
          >
            {w.title ?? w.name}
          </h1>
          {w.lastVerified && <LastVerified date={w.lastVerified} />}

          {w.quickAnswer ? <QuickAnswer text={w.quickAnswer} /> : null}

          {w.intro?.map((p, i) => (
            <p key={i} className="mt-4 text-foreground/90 leading-relaxed">
              <InlineText text={p} />
            </p>
          ))}

          {w.showContents && w.sections?.length ? (
            <Contents
              headings={[...w.sections.map((s) => s.heading), ...(w.faq?.length ? ["FAQ"] : [])]}
            />
          ) : null}

          {w.sections?.length ? (
            w.sections.map((sec) => (
              <section key={sec.heading} className="mt-8">
                <h2
                  id={headingId(sec.heading)}
                  className="scroll-mt-32 text-xl md:text-2xl font-extrabold tracking-tight"
                >
                  {sec.heading}
                </h2>
                {sec.body?.map((para, i) => (
                  <p key={i} className="mt-3 text-foreground/90 leading-relaxed">
                    <InlineText text={para} />
                  </p>
                ))}
                {sec.table ? <EntryTable table={sec.table} /> : null}
                {sec.image ? <GuideFigure image={sec.image} /> : null}
              </section>
            ))
          ) : (
            <>
              <Section title="Overview">{w.overview}</Section>
              <Section title="Background">{w.background}</Section>
              <Section title="Role in GTA 6">{w.roleInGta6}</Section>
            </>
          )}

          {w.faq?.length ? <FaqList items={w.faq} /> : null}

          {w.details?.length ? (
            <Section title="Details">
              <dl className="grid sm:grid-cols-2 gap-3">
                {w.details.map((d) => (
                  <div key={d.label} className="surface p-3">
                    <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                      {d.label}
                    </dt>
                    <dd className="mt-1 font-semibold">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          ) : null}

          {w.trivia?.length ? (
            <Section title="Trivia / Notes">
              <ul className="list-disc pl-5 space-y-1.5">
                {w.trivia.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </Section>
          ) : null}

          {w.updates && <Section title="Updates">{w.updates}</Section>}

          {w.sources?.length ? (
            <Section title="Sources and verification">
              <ul className="space-y-1.5">
                {w.sources.map((src) => (
                  <li key={src.label}>
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline"
                      >
                        {src.label} →
                      </a>
                    ) : (
                      src.label
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {w.evidence?.length ? (
            <div className="mt-8">
              <EvidenceStatusTable rows={w.evidence} />
            </div>
          ) : null}
        </div>

        <aside className="space-y-6">
          {liveLinks(w.related).length ? (
            <div className="surface p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                Related Entries
              </div>
              <ul className="space-y-2">
                {liveLinks(w.related).map((r) => (
                  <li key={r.href}>
                    <a href={r.href} className="text-accent hover:underline">
                      {r.label} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {sameType.length > 0 && (
            <div className="surface p-5">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                More {w.type}
              </div>
              <ul className="space-y-2">
                {sameType.map((x) => (
                  <li key={x.slug}>
                    <Link
                      to="/wiki/$type/$slug"
                      params={{ type: x.type, slug: x.slug }}
                      className="text-foreground/90 hover:text-accent"
                    >
                      {x.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </article>
    </SiteShell>
  );
}

function EntryTable({
  table,
}: {
  table: NonNullable<NonNullable<WikiEntry["sections"]>[number]["table"]>;
}) {
  return (
    <div className="mt-4 overflow-x-auto surface">
      <table className="w-full text-sm">
        <thead>
          <tr>
            {table.head.map((h) => (
              <th
                key={h}
                className="text-left px-4 py-2.5 text-xs uppercase tracking-widest text-muted-foreground border-b border-border"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-2.5 border-b border-border/50 ${j === 0 ? "font-semibold text-foreground" : "text-foreground/90"}`}
                >
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xs uppercase tracking-widest text-accent font-bold">{title}</h2>
      <div className="mt-2 text-foreground/90 leading-relaxed">{children}</div>
    </section>
  );
}
