import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { SECTION_CRUMBS, pageHead } from "@/lib/seo";
import { publicNews, newsCategories } from "@/data/news";
import type { PageSection } from "@/data/pages";
import { CtaCard, GuideTable } from "@/components/GuideBody";
import { InlineText } from "@/components/InlineText";

const SECTIONS: PageSection[] = [
  {
    heading: "GTA 6 timeline since launch",
    body: [],
    table: {
      head: ["Date", "What happened"],
      rows: [
        ["November 19", "GTA 6 comes out on PS5 and Xbox Series X|S"],
        ["November 20", "Take-Two reports $3.79 billion in day-one sales"],
        ["November 23", "First update with public notes, and a longer version of The Album"],
        ["November 30", "The biggest update so far, with 117 fixes"],
        ["December 3", "A rumoured online launch date passes with nothing announced"],
        ["December 8", "Three broken missions are fixed. Some Samsung TVs can now stream the game"],
        ["December 9", "Kotaku reports online is unlikely before summer 2027"],
        ["December 10", "Eight Game Awards, including Game of the Year"],
        ["December 11", "Justice's Original Score comes out"],
        ["December 21 to 23", "Take-Two files the SixM trademark"],
        ["December 24", "Travis Scott releases a video with Lucia's actor, Manni L. Perez"],
      ],
    },
  },
  {
    heading: "What we're watching next",
    body: [],
    table: {
      head: ["Topic", "Where it stands"],
      rows: [
        ["[Online mode](/gta-6-online)", "Not announced"],
        ["[PC version](/system-requirements)", "Not announced"],
        ["Next game update", "No date given"],
        ["Story add-ons", "Not announced"],
        ["New official sales figures", "Likely with Take-Two's next results"],
      ],
    },
    cta: {
      title: "Playing right now?",
      text: "Start with the missions and where to save.",
      href: "/gta-6-missions",
      label: "Mission guide",
    },
  },
  {
    heading: "How we handle rumours",
    body: [
      "We say who made a claim and whether Rockstar has confirmed it. If a story turns out to be wrong, we say that too. For example, we list the December 3 online date and the fake March 2027 press release as false on our [online page](/gta-6-online).",
      "Read more about [how we check facts](/about).",
    ],
  },
];

export const Route = createFileRoute("/news/")({
  head: () =>
    pageHead({
      path: "/news",
      title: "GTA 6 News: Latest Updates, Sales, Online and PC",
      description:
        "The latest GTA 6 news with facts and rumours kept apart: game updates, sales, awards, online and PC. Plus a timeline of everything since launch.",
      crumbs: [SECTION_CRUMBS.news],
    }),
  component: NewsIndex,
});

function NewsIndex() {
  return (
    <SiteShell>
      <header className="container-page pt-10 pb-6">
        <span className="chip chip-hot">News</span>
        <h1 className="heading-display text-4xl md:text-6xl mt-3">GTA 6 News</h1>
        <p className="mt-3 text-lg text-foreground/90 max-w-3xl">
          The latest GTA 6 news, with facts and rumours kept apart. The game came out on November
          19, 2026. The newest update is from December 8, and there's still no date for a PC version
          or an online mode.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">Last updated December 26, 2026</p>
      </header>
      <div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3 pb-12">
        {publicNews().map((n) => (
          <Link
            key={n.slug}
            to="/news/$slug"
            params={{ slug: n.slug }}
            className="surface surface-hover p-5"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="chip">{n.category.replace("-", " ")}</span>
              <span>{n.date}</span>
            </div>
            <h2 className="mt-3 font-bold text-lg leading-tight">{n.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{n.summary}</p>
          </Link>
        ))}
      </div>
      <div className="container-page max-w-4xl pb-16 space-y-10">
        {SECTIONS.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{s.heading}</h2>
            {s.body?.map((p) => (
              <p key={p} className="mt-3 text-foreground/90 leading-relaxed">
                <InlineText text={p} />
              </p>
            ))}
            {s.table && <GuideTable table={s.table} />}
            {s.cta && <CtaCard cta={s.cta} />}
          </section>
        ))}
        <section>
          <h2 className="text-2xl font-extrabold">Browse by topic</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {newsCategories.map((c) => (
              <Link
                key={c.slug}
                to="/news/category/$category"
                params={{ category: c.slug }}
                className="chip hover:text-foreground"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
