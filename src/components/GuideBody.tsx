import type { ReactNode } from "react";
import { EvidenceStatusTable } from "@/components/Evidence";
import { FaqList, GuideFigure, headingId } from "@/components/GuideParts";
import { InlineText } from "@/components/InlineText";
import { CheatFinder } from "@/components/CheatFinder";
import { CompletionTracker } from "@/components/CompletionTracker";
import type { Faq, GuideCta, PageSection } from "@/data/pages";
import type { EvidenceRow } from "@/lib/evidence";
import { isLinkTargetLive } from "@/lib/related";

type Source = { label: string; url?: string };
export type NextLink = { href: string; label: string; desc?: string };

/** Words a reader will actually meet, at 220 words a minute. */
export function readMinutes(sections: PageSection[], faq: Faq[] = [], intro: string[] = []) {
  const text = [
    ...intro,
    ...sections.flatMap((s) => [
      s.heading,
      ...(s.body ?? []),
      ...(s.after ?? []),
      ...(s.list ?? []),
      ...(s.steps ?? []).flatMap((x) => [x.title, x.text]),
      s.tip ?? "",
      ...(s.table?.rows.flat() ?? []),
    ]),
    ...faq.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function ReadTime({ minutes }: { minutes: number }) {
  return <p className="mt-1 text-xs text-muted-foreground">{minutes} min read</p>;
}

/**
 * Data table. Tables with four or more columns turn into stacked cards on a
 * phone, so nobody has to scroll sideways to compare a row.
 */
export function GuideTable({ table }: { table: NonNullable<PageSection["table"]> }) {
  // Short figures stay in columns: a price list is quicker to scan than cards.
  const figures = ["Damage", "Speed", "Needed"].includes(table.head[1]);
  const stack = table.head.length >= 4 && !figures;
  return (
    <div className="mt-4 overflow-x-auto surface">
      <table className={`w-full text-sm ${stack ? "guide-stack" : ""}`}>
        <thead>
          <tr>
            {table.head.map((h) => (
              <th
                key={h}
                scope="col"
                className="text-left px-3 sm:px-4 py-2.5 text-xs uppercase tracking-wider text-muted-foreground border-b border-border"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="odd:bg-foreground/[0.025]">
              {row.map((cell, j) => (
                <td
                  key={j}
                  data-label={table.head[j]}
                  data-number={j === 0 && /^\d/.test(cell) ? "" : undefined}
                  className={`px-3 sm:px-4 py-2.5 border-b border-border/50 align-top ${j === 0 ? "font-semibold text-foreground" : "text-foreground/90"}`}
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

/** One clear next action, placed where the reader has just finished a question. */
export function CtaCard({ cta }: { cta: GuideCta }) {
  if (!isLinkTargetLive(cta.href)) return null;
  return (
    <aside className="guide-cta mt-7 p-5 sm:p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p className="font-extrabold text-lg leading-snug">{cta.title}</p>
        <p className="mt-1 text-sm text-foreground/80">{cta.text}</p>
      </div>
      <a href={cta.href} className="guide-button mt-4 sm:mt-0 shrink-0">
        {cta.label}
        <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}

function GuideSection({ section }: { section: PageSection }) {
  return (
    <section className="mt-10">
      <h2
        id={headingId(section.heading)}
        className="scroll-mt-32 text-xl md:text-2xl font-extrabold tracking-tight"
      >
        {section.heading}
      </h2>
      {section.body?.map((p, i) => (
        <p key={i} className="mt-3 text-foreground/90 leading-relaxed">
          <InlineText text={p} />
        </p>
      ))}
      {section.list?.length ? (
        <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-accent text-foreground/90 leading-relaxed">
          {section.list.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      ) : null}
      {section.steps?.length ? (
        <ol className="mt-4 space-y-3">
          {section.steps.map((s, i) => (
            <li key={s.title} className="surface p-4 flex gap-4">
              <span className="guide-step" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <p className="font-bold">{s.title}</p>
                <p className="mt-1 text-foreground/85 leading-relaxed">
                  <InlineText text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {section.table ? <GuideTable table={section.table} /> : null}
      {section.after?.map((p) => (
        <p key={p} className="mt-3 text-foreground/90 leading-relaxed">
          <InlineText text={p} />
        </p>
      ))}
      {section.widget === "cheats" ? <CheatFinder /> : null}
      {section.widget === "completion" ? <CompletionTracker /> : null}
      {section.tip ? (
        <p className="mt-4 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-foreground/95 leading-relaxed">
          <strong className="text-accent">Tip: </strong>
          <InlineText text={section.tip} />
        </p>
      ) : null}
      {section.image?.width ? (
        <GuideFigure image={section.image} />
      ) : section.image ? (
        <figure className="mt-4">
          <img
            src={section.image.url}
            alt={section.image.alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-xl border border-border/60 bg-muted/30 aspect-[3/2] object-cover"
          />
          {section.image.credit ? (
            <figcaption className="mt-2 text-xs text-muted-foreground">
              {section.image.credit}
            </figcaption>
          ) : null}
        </figure>
      ) : null}
      {section.cta ? <CtaCard cta={section.cta} /> : null}
    </section>
  );
}

/** What readers most often want next, used to top up short "related" lists. */
const POPULAR: NextLink[] = [
  {
    href: "/wiki/gangs/police-system",
    label: "How to lose the cops",
    desc: "Every Heat icon and how to clear it",
  },
  { href: "/gta-6-money", label: "How to make money", desc: "The best method for each chapter" },
  {
    href: "/gta-6-missions",
    label: "Missions and points of no return",
    desc: "What to finish before each chapter ends",
  },
  {
    href: "/gta-6-cheats",
    label: "All 61 cheats",
    desc: "Search any code and see how to unlock it",
  },
  { href: "/gta-6-map", label: "GTA 6 map", desc: "Counties, towns and real size" },
  {
    href: "/gta-6-characters",
    label: "Characters and cast",
    desc: "Who everyone is and who plays them",
  },
  {
    href: "/gta-6-weapons",
    label: "Weapons and prices",
    desc: "All 53 guns and which are worth it",
  },
];

const MIN_LINKS = 6;
const MAX_LINKS = 7;

/** Between five and seven next steps, whatever the entry itself lists. */
export function nextLinks(own: NextLink[] = [], self: string): NextLink[] {
  const seen = new Set([self]);
  const out: NextLink[] = [];
  const add = (l: NextLink) => {
    if (seen.has(l.href) || !isLinkTargetLive(l.href)) return;
    seen.add(l.href);
    out.push(l);
  };
  own.forEach(add);
  for (const p of POPULAR) if (out.length < MIN_LINKS) add(p);
  return out.slice(0, MAX_LINKS);
}

export function ReadNext({ links, self }: { links?: NextLink[]; self: string }) {
  const items = nextLinks(links, self);
  if (!items.length) return null;
  return (
    <section className="mt-12" aria-labelledby="read-next">
      <h2 id="read-next" className="text-xl md:text-2xl font-extrabold tracking-tight">
        What to read next
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((l, i) => (
          <li key={l.href} className={i === 0 ? "sm:col-span-2" : ""}>
            <a
              href={l.href}
              className={`surface surface-hover group flex h-full items-center justify-between gap-4 p-4 ${i === 0 ? "border-primary/50" : ""}`}
            >
              <span>
                <span className="block font-bold leading-snug">{l.label}</span>
                {l.desc ? (
                  <span className="mt-0.5 block text-sm text-muted-foreground">{l.desc}</span>
                ) : null}
              </span>
              <span
                className="text-accent text-lg transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SourceList({ sources }: { sources: Source[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-xs uppercase tracking-widest text-accent font-bold">
        Sources and verification
      </h2>
      <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
        {sources.map((s) => (
          <li key={s.label}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline">
                {s.label} →
              </a>
            ) : (
              s.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Sections, FAQ, next steps, then the references, in the order readers use them. */
export function GuideBody(props: {
  self: string;
  sections: PageSection[];
  faq?: Faq[];
  related?: NextLink[];
  sources?: Source[];
  evidence?: EvidenceRow[];
  children?: ReactNode;
}) {
  return (
    <>
      {props.sections.map((s) => (
        <GuideSection key={s.heading} section={s} />
      ))}
      {props.children}
      {props.faq?.length ? <FaqList items={props.faq} /> : null}
      <ReadNext links={props.related} self={props.self} />
      {props.sources?.length ? <SourceList sources={props.sources} /> : null}
      {props.evidence?.length ? (
        <div className="mt-8">
          <EvidenceStatusTable rows={props.evidence} />
        </div>
      ) : null}
    </>
  );
}
