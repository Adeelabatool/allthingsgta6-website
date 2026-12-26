import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { SECTION_CRUMBS, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/")({
  head: () =>
    pageHead({
      path: "/tools",
      title: "GTA 6 Tools — Launch Counter and Hype Calculator",
      description: "Interactive GTA 6 tools: time since launch and a hype calculator.",
      crumbs: [SECTION_CRUMBS.tools],
    }),
  component: ToolsIndex,
});

const tools = [
  {
    href: "/tools/countdown",
    icon: "⏳",
    title: "Countdown Timer",
    desc: "GTA 6 launched November 19, 2026. See the time since launch.",
  },
  {
    href: "/tools/hype-calculator",
    icon: "📈",
    title: "Hype Calculator",
    desc: "Score your personal GTA 6 hype level.",
  },
] as const;

function ToolsIndex() {
  return (
    <SiteShell>
      <header className="container-page pt-10 pb-6">
        <span className="chip chip-neon">Engagement Layer</span>
        <h1 className="heading-display text-4xl md:text-6xl mt-3">Interactive Tools</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          See the time since launch, or score your hype.
        </p>
      </header>
      <div className="container-page grid gap-4 md:grid-cols-2 pb-16">
        {tools.map((t) => (
          <Link key={t.href} to={t.href} className="surface surface-hover p-6">
            <div className="text-4xl">{t.icon}</div>
            <h2 className="mt-3 font-bold text-xl">{t.title}</h2>
            <p className="mt-1 text-muted-foreground">{t.desc}</p>
            <div className="mt-4 text-accent">Open →</div>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
