import { InlineText } from "@/components/InlineText";
import type { ArticleImage, Faq } from "@/data/pages";

/** Stable anchor for a heading: "Is Jason a cop?" becomes "is-jason-a-cop". */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2019']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The two-sentence answer a searcher came for, set apart from the article. */
export function QuickAnswer({ text }: { text: string }) {
  return (
    <div className="mt-6 surface p-5 border-l-4 border-l-accent">
      <div className="text-xs uppercase tracking-widest text-accent font-bold">Quick answer</div>
      <p className="mt-2 text-lg text-foreground leading-relaxed">
        <InlineText text={text} />
      </p>
    </div>
  );
}

/** Jump links to each section. */
export function Contents({ headings }: { headings: string[] }) {
  return (
    <nav aria-label="In this guide" className="mt-6 surface p-5">
      <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
        In this guide
      </div>
      <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-sm">
        {headings.map((h) => (
          <li key={h}>
            <a href={`#${headingId(h)}`} className="text-accent hover:underline">
              {h}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Own charts. Shown whole, never cropped, because they carry labels. */
export function GuideFigure({ image }: { image: ArticleImage }) {
  return (
    <figure className="mt-5">
      <img
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto rounded-xl border border-border/60"
      />
      {image.credit ? (
        <figcaption className="mt-2 text-xs text-muted-foreground">{image.credit}</figcaption>
      ) : null}
    </figure>
  );
}

/** Visible questions and answers. No FAQ schema is emitted, by site policy. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <section className="mt-10">
      <h2 id="faq" className="scroll-mt-32 text-xl md:text-2xl font-extrabold tracking-tight">
        FAQ
      </h2>
      {items.map((f) => (
        <div key={f.q} className="mt-5">
          <h3 className="font-bold text-lg">{f.q}</h3>
          <p className="mt-1.5 text-foreground/90 leading-relaxed">
            <InlineText text={f.a} />
          </p>
        </div>
      ))}
    </section>
  );
}
