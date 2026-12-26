import { SiteShell } from "@/components/SiteShell";
import { CtaCard, GuideTable } from "@/components/GuideBody";
import { Contents, headingId } from "@/components/GuideParts";
import { InlineText } from "@/components/InlineText";
import type { PageSection } from "@/data/pages";

/** Layout for plain information pages: About, Contact and Privacy. */
export function TextPage({
  eyebrow,
  title,
  lede,
  updated,
  email,
  sections,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  updated: string;
  /** Shown as a tap-to-write link under the introduction. */
  email?: string;
  sections: PageSection[];
}) {
  return (
    <SiteShell>
      <div className="container-page max-w-3xl pt-12 pb-16">
        <span className="chip chip-neon">{eyebrow}</span>
        <h1 className="heading-display text-4xl md:text-6xl mt-4">{title}</h1>
        <p className="mt-3 text-xs text-muted-foreground">Last updated {updated}</p>
        <p className="mt-4 text-lg text-foreground/90">{lede}</p>
        {email && (
          <p className="mt-4 text-lg">
            <a
              href={`mailto:${email}`}
              className="font-bold text-accent underline underline-offset-4 break-all hover:text-foreground"
            >
              {email}
            </a>
          </p>
        )}
        <Contents headings={sections.map((s) => s.heading)} />
        <div className="space-y-10 mt-10">
          {sections.map((s) => (
            <section key={s.heading} id={headingId(s.heading)} className="scroll-mt-28">
              <h2 className="text-2xl font-extrabold mb-3">{s.heading}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-3 text-foreground/90 leading-relaxed">
                  <InlineText text={p} />
                </p>
              ))}
              {s.table && <GuideTable table={s.table} />}
              {s.list && (
                <ul className="mt-3 space-y-2 list-disc pl-5 text-foreground/90">
                  {s.list.map((l) => (
                    <li key={l}>
                      <InlineText text={l} />
                    </li>
                  ))}
                </ul>
              )}
              {s.cta && <CtaCard cta={s.cta} />}
            </section>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
