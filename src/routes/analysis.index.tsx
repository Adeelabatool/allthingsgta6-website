import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { SECTION_CRUMBS, pageHead } from "@/lib/seo";
import { publicAnalyses } from "@/data/analysis";

export const Route = createFileRoute("/analysis/")({
  head: () =>
    pageHead({
      path: "/analysis",
      title: "GTA 6 Analysis: Editions, Map Size and GTA 5 Compared",
      description:
        "GTA 6 comparisons with clear answers: Standard vs Ultimate, GTA 6 vs GTA 5, the real map size, and what Trailer 1 got right.",
      crumbs: [SECTION_CRUMBS.analysis],
    }),
  component: AnalysisIndex,
});

function AnalysisIndex() {
  return (
    <SiteShell>
      <header className="container-page pt-10 pb-6">
        <span className="chip">Analysis</span>
        <h1 className="heading-display text-4xl md:text-6xl mt-3">
          GTA 6 Analysis and Comparisons
        </h1>
        <p className="mt-3 text-lg text-foreground/90 max-w-3xl">
          Longer reads that answer one question properly: which edition to buy, how big the map
          really is, what changed since GTA 5, and what the first trailer got right.
        </p>
        <p className="mt-3 max-w-3xl text-foreground/90 leading-relaxed">
          Each one starts with the answer, shows the numbers behind it and lists its sources. Where
          we give an opinion, we say so. For how to play, see the{" "}
          <Link to="/gta-6-missions" className="text-accent hover:underline">
            missions
          </Link>
          ,{" "}
          <Link to="/gta-6-money" className="text-accent hover:underline">
            money
          </Link>{" "}
          and{" "}
          <Link to="/gta-6-map" className="text-accent hover:underline">
            map
          </Link>{" "}
          guides.
        </p>
      </header>
      <div className="container-page grid gap-4 md:grid-cols-2 pb-16">
        {publicAnalyses().map((a) => (
          <Link
            key={a.slug}
            to="/analysis/$slug"
            params={{ slug: a.slug }}
            className="surface surface-hover p-6"
          >
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="chip chip-neon">Analysis</span>
              <span>{a.date}</span>
            </div>
            <h2 className="mt-3 font-bold text-xl leading-tight">{a.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{a.hook}</p>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
