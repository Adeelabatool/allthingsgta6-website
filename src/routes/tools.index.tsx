import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { SECTION_CRUMBS, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools/")({
  head: () =>
    pageHead({
      path: "/tools",
      title: "GTA 6 Tools: 100% Checklist and Cheat Finder",
      description:
        "Free GTA 6 tools: a 100% completion checklist you can tick off, a searchable list of all 61 cheats, and a launch counter.",
      crumbs: [SECTION_CRUMBS.tools],
    }),
  component: ToolsIndex,
});

const tools = [
  {
    href: "/gta-6-100-percent",
    icon: "✅",
    title: "100% Checklist",
    desc: "Tick off all 35 requirements. Your progress stays in your browser.",
  },
  {
    href: "/gta-6-cheats",
    icon: "🎮",
    title: "Cheat Finder",
    desc: "Search all 61 codes by name or by how you unlock them.",
  },
  {
    href: "/tools/countdown",
    icon: "⏳",
    title: "Launch Counter",
    desc: "See how long GTA 6 has been out.",
  },
] as const;

function ToolsIndex() {
  return (
    <SiteShell>
      <header className="container-page pt-10 pb-6">
        <span className="chip chip-neon">Free tools</span>
        <h1 className="heading-display text-4xl md:text-6xl mt-3">GTA 6 Tools</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Track your 100% progress, or find any cheat in seconds.
        </p>
      </header>
      <div className="container-page grid gap-4 md:grid-cols-3 pb-16">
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
