import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteShell } from "@/components/SiteShell";
import { NewsTicker } from "@/components/NewsTicker";
import { isLinkTargetLive } from "@/lib/related";
import { publicNews } from "@/data/news";
import { publicWiki } from "@/data/wiki";
import { publicAnalyses } from "@/data/analysis";
import { SystemReqsTable } from "@/components/SystemReqsTable";
import { SITE_NAME, SITE_URL, pageHead } from "@/lib/seo";
import { JsonLd } from "@/components/StructuredData";

/** Site-level identity. Homepage only; article pages keep their own Article markup. */
const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

const START_HERE = [
  {
    href: "/gta-6-missions",
    title: "Missions and points of no return",
    desc: "The mission to stop before in every chapter.",
  },
  {
    href: "/gta-6-money",
    title: "How to make money",
    desc: "The best method for the chapter you're in.",
  },
  {
    href: "/gta-6-bank-vaults",
    title: "All 8 bank vaults",
    desc: "Up to $205,000 each, and how to get in.",
  },
  {
    href: "/gta-6-jewelry-stores",
    title: "All 20 jewelry stores",
    desc: "Locations, payouts and safe codes.",
  },
  {
    href: "/gta-6-trophies",
    title: "Trophy guide",
    desc: "All 55 trophies and a simple platinum plan.",
  },
  {
    href: "/wiki/gangs/police-system",
    title: "How to lose the cops",
    desc: "Six stars, every Heat icon and how to clear it.",
  },
  {
    href: "/gta-6-cheats",
    title: "All 61 cheats",
    desc: "Search any code and see how to unlock it.",
  },
  {
    href: "/gta-6-map",
    title: "Map, counties and towns",
    desc: "All five counties, and why size figures differ.",
  },
  {
    href: "/gta-6-vehicles",
    title: "Fastest cars and bikes",
    desc: "Ranked by the game's own stats.",
  },
  {
    href: "/gta-6-weapons",
    title: "All 53 guns and prices",
    desc: "And the cheap ones that hit just as hard.",
  },
  {
    href: "/wiki/gangs/main-gangs-overview",
    title: "All gangs and hideouts",
    desc: "Eight gangs, 39 hideouts and who buys the loot.",
  },
  {
    href: "/gta-6-characters",
    title: "Characters and full cast",
    desc: "Who everyone is and who plays them.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "AllThingsGTA6: GTA 6 Guides, Map, Characters and News",
      description:
        "GTA 6 is out on PS5 and Xbox Series X|S. Explore the Leonida map, the full cast, editions and price, and the latest news, checked against official sources.",
    }),
  component: Index,
});

function Index() {
  // Every homepage module reads from the gated accessors, so a draft or a
  // not-yet-due scheduled post can never appear in the ticker, the latest
  // grid, the featured rail or the wiki highlights.
  const visibleNews = publicNews();
  const visibleWiki = publicWiki();
  const latest = visibleNews.slice(0, 9);
  const featured = publicAnalyses().slice(0, 3);
  const wikiHighlights = ["jason", "lucia", "police-system", "vice-city", "raul-bautista"]
    .map((slug) => visibleWiki.find((w) => w.slug === slug))
    .filter(Boolean) as typeof visibleWiki;

  return (
    <SiteShell>
      <JsonLd data={HOME_SCHEMA} />
      <NewsTicker />

      {/* Hero */}
      <section className="relative overflow-hidden py-14 px-6 pb-12">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.13 0.03 270) 0%, oklch(0.22 0.08 310 / 0.8) 60%, oklch(0.35 0.12 340 / 0.5) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-50 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)",
          }}
        />
        <div className="relative max-w-[1100px] mx-auto px-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] items-end">
          <div>
            <div
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-5 border"
              style={{
                borderColor: "oklch(0.72 0.25 330 / 0.4)",
                background: "oklch(0.72 0.25 330 / 0.1)",
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-primary)",
              }}
            >
              Out now on PS5 and Xbox Series X|S
            </div>
            <h1
              className="text-5xl md:text-[52px] font-bold leading-[1.05] mb-4"
              style={{ letterSpacing: "-0.03em" }}
            >
              Everything <span className="text-primary">GTA 6</span>.
              <br />
              <span className="text-accent">All in one place.</span>
            </h1>
            <p className="text-base leading-relaxed mb-7 max-w-[480px] text-muted-foreground">
              Clear guides for missions, money, police and 100%. Every page shows where its facts
              come from.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/gta-6-missions"
                className="inline-flex items-center gap-1.5 rounded-md px-5 py-2.5 text-[13px] font-semibold text-white border-0 transition-transform hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.25 330) 0%, oklch(0.6 0.2 300) 50%, oklch(0.78 0.18 200) 100%)",
                }}
              >
                Start with the missions →
              </Link>
              <Link
                to="/gta-6-100-percent"
                className="inline-flex items-center gap-1.5 rounded-md px-5 py-2.5 text-[13px] font-semibold transition-colors hover:bg-accent/15"
                style={{
                  border: "1px solid oklch(0.78 0.18 200 / 0.4)",
                  background: "oklch(0.78 0.18 200 / 0.08)",
                  color: "var(--color-accent)",
                }}
              >
                100% checklist
              </Link>
            </div>
          </div>
          <HeroCountdown />
        </div>
      </section>

      {/* Start Here: the guides most readers search for */}
      <Section title="Start Here" subtitle="Guides for playing right now">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {START_HERE.filter((g) => isLinkTargetLive(g.href)).map((g) => (
            <a key={g.href} href={g.href} className="surface surface-hover p-5 block">
              <h3 className="font-bold text-lg leading-tight">{g.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{g.desc}</p>
              <div className="mt-3 text-accent text-sm">Read the guide →</div>
            </a>
          ))}
        </div>
      </Section>

      {/* Featured Analysis */}
      <Section title="Featured Analysis" subtitle="Comparisons and longer reads" href="/analysis">
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((a) => (
            <Link
              key={a.slug}
              to="/analysis/$slug"
              params={{ slug: a.slug }}
              className="surface surface-hover p-5 block"
            >
              <div className="chip chip-neon mb-3">Analysis</div>
              <h3 className="font-bold text-xl leading-tight">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{a.hook}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Latest News Grid */}
      <Section title="Latest News" subtitle="Newest stories first" href="/news">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((n) => (
            <Link
              key={n.slug}
              to="/news/$slug"
              params={{ slug: n.slug }}
              className="surface surface-hover p-5 block"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="chip">{n.category.replace("-", " ")}</span>
                <span>{n.date}</span>
              </div>
              <h3 className="mt-3 font-bold text-lg leading-tight">{n.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{n.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Wiki Highlights */}
      <Section title="Wiki Highlights" subtitle="Characters, places and gangs" href="/wiki">
        <div className="grid gap-3 md:grid-cols-5">
          {wikiHighlights.map((w) => (
            <Link
              key={w.slug}
              to="/wiki/$type/$slug"
              params={{ type: w.type, slug: w.slug }}
              className="surface surface-hover p-4 block"
            >
              <div className="text-xs uppercase tracking-widest text-accent">{w.type}</div>
              <div className="mt-1 font-bold">{w.name}</div>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-3">{w.overview}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Tools Preview */}
      <Section title="Interactive Tools" subtitle="Free, no sign-up" href="/tools">
        <div className="grid gap-4 md:grid-cols-3">
          <ToolCard
            href="/tools/countdown"
            title="Release Countdown"
            desc="GTA 6 is out. See how long it has been since launch."
            icon="🟢"
          />
          <ToolCard
            href="/gta-6-100-percent"
            title="100% Checklist"
            desc="Tick off all 35 requirements as you play."
            icon="✅"
          />
          <ToolCard
            href="/gta-6-cheats"
            title="Cheat Finder"
            desc="Search all 61 cheat codes."
            icon="🎮"
          />
        </div>
      </Section>

      {/* Consoles */}
      <Section title="How GTA 6 runs on each console" subtitle="Picture, frame rate and storage">
        <SystemReqsTable />
      </Section>
    </SiteShell>
  );
}

function Section({
  title,
  subtitle,
  href,
  children,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-page py-10">
      <div className="flex items-end justify-between mb-5 flex-wrap gap-2">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        {href && (
          <Link to={href} className="text-sm text-accent hover:underline">
            View all →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function ToolCard({
  href,
  title,
  desc,
  icon,
}: {
  href: string;
  title: string;
  desc: string;
  icon: string;
}) {
  return (
    <Link to={href} className="surface surface-hover p-6 block">
      <div className="text-3xl">{icon}</div>
      <div className="mt-3 font-bold text-lg">{title}</div>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
      <div className="mt-4 text-accent text-sm">Open tool →</div>
    </Link>
  );
}

const HERO_TARGET = new Date("2026-11-19T00:00:00Z").getTime();

function HeroCountdown() {
  const [t, setT] = useState(() => {
    const now = Date.now();
    const delta = HERO_TARGET - now;
    const ms = Math.max(0, delta);
    const days = Math.floor(ms / 86_400_000);
    const hours = Math.floor((ms % 86_400_000) / 3_600_000);
    const minutes = Math.floor((ms % 3_600_000) / 60_000);
    const seconds = Math.floor((ms % 60_000) / 1000);
    return { days, hours, minutes, seconds };
  });

  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now();
      const delta = HERO_TARGET - now;
      const ms = Math.max(0, delta);
      const days = Math.floor(ms / 86_400_000);
      const hours = Math.floor((ms % 86_400_000) / 3_600_000);
      const minutes = Math.floor((ms % 3_600_000) / 60_000);
      const seconds = Math.floor((ms % 60_000) / 1000);
      setT({ days, hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const cells = [
    { label: "Days", value: t.days },
    { label: "Hours", value: t.hours },
    { label: "Minutes", value: t.minutes },
    { label: "Seconds", value: t.seconds },
  ];

  if (Date.now() >= HERO_TARGET) {
    return (
      <div className="border border-border/60 bg-card/85 backdrop-blur-xl rounded-[14px] p-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-1">
          Out Now
        </div>
        <div className="text-lg font-bold">Released November 19, 2026</div>
        <p className="mt-2 text-sm text-muted-foreground">
          Available on PlayStation 5 and Xbox Series X|S.
        </p>
        <Link
          to="/gta-6-release-date"
          className="mt-4 inline-block text-sm text-accent hover:underline"
        >
          Release date, platforms and editions →
        </Link>
      </div>
    );
  }

  return (
    <div className="border border-border/60 bg-card/85 backdrop-blur-xl rounded-[14px] p-5">
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-1">
        Confirmed Release
      </div>
      <div className="text-lg font-bold mb-4">November 19, 2026</div>
      <div className="grid grid-cols-4 gap-1.5">
        {cells.map((c) => (
          <div
            key={c.label}
            className="border border-border/60 bg-background/70 rounded-lg py-3 px-2 text-center"
          >
            <div className="font-mono text-[28px] font-bold text-primary tabular-nums">
              {String(c.value).padStart(2, "0")}
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground mt-1">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
