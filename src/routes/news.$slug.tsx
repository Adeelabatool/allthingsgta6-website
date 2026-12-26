import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/StructuredData";
import { GuideBody, ReadTime, readMinutes } from "@/components/GuideBody";
import { Contents, QuickAnswer } from "@/components/GuideParts";
import { ReadingProgress } from "@/components/ReadingProgress";
import { LastVerified } from "@/components/LastVerified";
import { InlineText } from "@/components/InlineText";
import { newsBySlug, publicNews, type NewsItem } from "@/data/news";
import type { ArticleImage } from "@/data/pages";
import { SECTION_CRUMBS, articleHead, newsCategoryCrumb } from "@/lib/seo";
import { publishedTimestamp } from "@/lib/publishing";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }) => {
    // newsBySlug is gated: a draft or a scheduled post whose time has not come
    // resolves to undefined and 404s rather than leaking early.
    const item = newsBySlug(params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    loaderData
      ? articleHead({
          path: `/news/${loaderData.slug}`,
          title: loaderData.seoTitle ?? `${loaderData.title} — AllThingsGTA6`,
          description: loaderData.metaDescription ?? loaderData.summary,
          canonicalOverride: loaderData.canonicalOverride,
          image: loaderData.heroImage?.url,
          crumbs: [
            SECTION_CRUMBS.news,
            newsCategoryCrumb(loaderData.category),
            { name: loaderData.title, path: `/news/${loaderData.slug}` },
          ],
        })
      : { meta: [], links: [] },
  component: NewsArticle,
  notFoundComponent: () => (
    <SiteShell>
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-extrabold">Article not found</h1>
      </div>
    </SiteShell>
  ),
});

/**
 * Article imagery. Alt text is required by the type, so an image cannot ship
 * without it, and the intrinsic ratio is reserved with aspect-[3/2] so the
 * text below does not jump once the file arrives.
 */
function ArticleFigure({ image, priority }: { image: ArticleImage; priority?: boolean }) {
  return (
    <figure className="mt-6">
      <img
        src={image.url}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="w-full rounded-xl border border-border/60 bg-muted/30 aspect-[3/2] object-cover"
      />
      {image.credit && (
        <figcaption className="mt-2 text-xs text-muted-foreground">{image.credit}</figcaption>
      )}
    </figure>
  );
}

function NewsArticle() {
  const n = Route.useLoaderData();
  const related = publicNews()
    .filter((x) => x.category === n.category && x.slug !== n.slug)
    .slice(0, 3);
  const categoryLabel = n.category.replace(/-/g, " ");

  return (
    <SiteShell>
      <ReadingProgress />
      <ArticleJsonLd
        type={n.schemaType ?? "NewsArticle"}
        headline={n.title}
        description={n.metaDescription ?? n.summary}
        path={`/news/${n.slug}`}
        datePublished={publishedTimestamp(n)}
        dateModified={n.lastVerified}
        sources={n.sources ?? (n.source ? [n.source] : undefined)}
        image={n.heroImage?.url}
      />
      <article className="container-page py-10 max-w-3xl">
        <Breadcrumbs
          trail={[
            SECTION_CRUMBS.news,
            newsCategoryCrumb(n.category),
            { name: n.title, path: `/news/${n.slug}` },
          ]}
        />
        <div className="mt-4 flex items-center gap-2 flex-wrap text-xs">
          <Link
            to="/news/category/$category"
            params={{ category: n.category }}
            className="chip chip-hot"
          >
            {categoryLabel}
          </Link>
          <span className="text-muted-foreground">{n.date}</span>
        </div>
        <h1 className="heading-display text-3xl md:text-5xl mt-3">{n.title}</h1>
        {n.quickAnswer ? (
          <QuickAnswer text={n.quickAnswer} />
        ) : (
          <p className="mt-4 text-lg text-muted-foreground">{n.summary}</p>
        )}
        {n.heroImage && <ArticleFigure image={n.heroImage} priority />}
        {n.lastVerified && <LastVerified date={n.lastVerified} />}
        {n.sections?.length ? <ReadTime minutes={readMinutes(n.sections, n.faq, n.intro)} /> : null}

        {n.intro?.map((p, i) => (
          <p key={i} className="mt-3 text-foreground/90 leading-relaxed">
            <InlineText text={p} />
          </p>
        ))}

        {n.showContents && n.sections?.length ? (
          <Contents
            headings={[...n.sections.map((x) => x.heading), ...(n.faq?.length ? ["FAQ"] : [])]}
          />
        ) : null}

        <GuideBody
          self={`/news/${n.slug}`}
          sections={n.sections ?? []}
          faq={n.faq}
          related={n.related}
          sources={n.sources ?? (n.source ? [n.source] : [])}
          evidence={n.evidence}
        >
          {n.sections?.length ? null : (
            <>
              {n.whatHappened && <Section title="What happened">{n.whatHappened}</Section>}
              {n.analysis && <Section title="Analysis">{n.analysis}</Section>}
              {n.meansForGta6 && (
                <Section title="What it means for GTA 6">{n.meansForGta6}</Section>
              )}
            </>
          )}
        </GuideBody>

        {related.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold mb-3">More in {categoryLabel}</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/news/$slug"
                  params={{ slug: r.slug }}
                  className="surface surface-hover p-4"
                >
                  <div className="text-xs text-muted-foreground">{r.date}</div>
                  <div className="font-semibold mt-1 line-clamp-3">{r.title}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </SiteShell>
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
