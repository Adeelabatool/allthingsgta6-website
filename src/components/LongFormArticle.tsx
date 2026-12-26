import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/StructuredData";
import { LastVerified } from "@/components/LastVerified";
import { InlineText } from "@/components/InlineText";
import { GuideBody, ReadTime, readMinutes } from "@/components/GuideBody";
import { Contents, QuickAnswer } from "@/components/GuideParts";
import { ReadingProgress } from "@/components/ReadingProgress";
import type { SitePage } from "@/data/pages";
import { publishedTimestamp } from "@/lib/publishing";

/**
 * Renders a long-form hub, guide or entity page: direct answer, sections with
 * optional data tables, evidence status, sources, and the freshness stamp —
 * plus its Article/Breadcrumb structured data.
 */
export function LongFormArticle({ page }: { page: SitePage }) {
  return (
    <SiteShell>
      <ReadingProgress />
      <ArticleJsonLd
        type={page.schemaType ?? "Article"}
        headline={page.title}
        description={page.metaDescription}
        path={page.path}
        datePublished={publishedTimestamp({ ...page, date: page.lastVerified ?? "" })}
        dateModified={
          page.publishAt && page.publishAt > (page.lastVerified ?? "")
            ? page.publishAt
            : page.lastVerified
        }
        sources={page.sources}
      />
      <article className="container-page py-10 max-w-3xl">
        <Breadcrumbs trail={[{ name: page.title, path: page.path }]} />
        <h1 className="heading-display text-3xl md:text-5xl mt-4">{page.title}</h1>
        {page.lastVerified && <LastVerified date={page.lastVerified} />}
        <ReadTime minutes={readMinutes(page.sections, page.faq, page.intro)} />

        {page.quickAnswer ? <QuickAnswer text={page.quickAnswer} /> : null}

        {page.intro.map((p, i) => (
          <p
            key={i}
            className={
              i === 0
                ? "mt-4 text-lg text-foreground/90 leading-relaxed"
                : "mt-3 text-foreground/90 leading-relaxed"
            }
          >
            <InlineText text={p} />
          </p>
        ))}

        {page.showContents ? (
          <Contents
            headings={[
              ...page.sections.map((s) => s.heading),
              ...(page.faq?.length ? ["FAQ"] : []),
            ]}
          />
        ) : null}

        <GuideBody
          self={page.path}
          sections={page.sections}
          faq={page.faq}
          related={page.related}
          sources={page.sources}
          evidence={page.evidence}
        />
      </article>
    </SiteShell>
  );
}
