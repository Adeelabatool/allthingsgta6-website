import { extendedLook } from "@/data/guides/extended-look";
import { august2026 } from "@/data/guides/august-2026";
import { newsPatch } from "@/data/guides/news-patch";
import { newsSales } from "@/data/guides/news-sales";
import { newsAwards } from "@/data/guides/news-awards";
import { newsSixm } from "@/data/guides/news-sixm";
import { soundtrack } from "@/data/guides/soundtrack";
import { dualsense } from "@/data/guides/dualsense";
import type { EvidenceRow } from "@/lib/evidence";
import type { Faq, ArticleImage, PageSection } from "@/data/pages";
import { publicEntry, publicOnly, type PendingRevision, type Publishable } from "@/lib/publishing";

export type NewsCategory =
  "rockstar-updates" | "leaks" | "trailer-news" | "release-updates" | "community-reactions";

export interface NewsItem extends Publishable {
  /** Two or three sentences that fully answer the title. Replaces the summary on the page. */
  quickAnswer?: string;
  /** Adds an "In this guide" list of jump links. */
  showContents?: boolean;
  faq?: Faq[];
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  date: string;
  /** Legacy single-source field. Superseded by `sources` on long-form entries. */
  source?: { label: string; url: string };
  /** Legacy three-part body. Superseded by `sections` on long-form entries. */
  whatHappened?: string;
  analysis?: string;
  meansForGta6?: string;
  /** Direct-answer paragraphs above the first heading. */
  intro?: string[];
  related?: { type: "wiki" | "analysis" | "pillar"; href: string; label: string; desc?: string }[];
  /** Overrides the <title> tag when the SEO title differs from the H1. */
  seoTitle?: string;
  /** Overrides the meta description when it differs from the summary. */
  metaDescription?: string;
  /** Long-form body for articles that outgrow the three-part news structure. */
  sections?: PageSection[];
  /**
   * Lead image. Also becomes the og:image and the structured-data image, so a
   * story with real photography shares as itself rather than the site card.
   */
  heroImage?: ArticleImage;
  /** Per-article evidence status table. */
  evidence?: EvidenceRow[];
  /**
   * Sources and verification, first-party first. `url` is present only where the
   * canonical source was actually verified; `needsReview` marks the rest for an
   * editor rather than shipping a guessed link.
   */
  sources?: { label: string; url?: string; needsReview?: boolean }[];
  /**
   * Set only to consolidate this URL onto another page. Absent means the
   * article canonicalises to itself, which is the default for everything.
   */
  canonicalOverride?: string;
  /**
   * Schema type. News reporting is NewsArticle; anything evergreen that happens
   * to live in the news namespace is Article.
   */
  schemaType?: "NewsArticle" | "Article";
  /** A staged edit to an entry that is already live. */
  pendingRevision?: PendingRevision<NewsItem>;
}

export const newsCategories: { slug: NewsCategory; label: string }[] = [
  { slug: "rockstar-updates", label: "Rockstar Updates" },
  { slug: "trailer-news", label: "Trailer News" },
  { slug: "release-updates", label: "Release Updates" },
];

export const news: NewsItem[] = [
  newsSixm,
  newsAwards,
  newsSales,
  newsPatch,
  soundtrack,
  dualsense,
  extendedLook,
  august2026,
  {
    slug: "gta-6-pre-order",
    title: "GTA 6 Pre-Order Guide: Bonuses, Preload Date and Where to Buy",
    summary:
      "GTA 6 pre-orders are live. See the confirmed bonuses, November 12 preload date, Standard and Ultimate pricing, and what physical buyers actually receive.",
    category: "release-updates",
    date: "2026-09-01",
    status: "draft",
    lastVerified: "2026-08-29",
    seoTitle: "GTA 6 Pre-Order Guide: Bonuses, Preload Date and Where to Buy",
    metaDescription:
      "GTA 6 pre-orders are live. See the confirmed bonuses, November 12 preload date, Standard and Ultimate pricing, and what physical buyers actually receive.",
    schemaType: "Article",
    intro: [
      "GTA 6 pre-orders are live for PlayStation 5 and Xbox Series X|S. Rockstar opened global pre-orders on June 25, 2026 and confirmed both digital and code-in-box options ahead of the November 19 launch.",
      "The most important detail is easy to miss: Rockstar's current physical version is a box containing a download code, not a game disc.",
    ],
    sections: [
      {
        heading: "GTA 6 pre-order facts",
        table: {
          head: ["Item", "Details"],
          rows: [
            ["Pre-orders opened", "June 25, 2026"],
            ["Standard Edition", "$79.99 US"],
            ["Ultimate Edition", "$99.99 US"],
            ["Launch", "November 19, 2026"],
            ["Digital preload", "November 12, 2026"],
            ["Main pre-order bonus", "Vintage Vice City Pack"],
            ["Digital extra", "One free month of GTA+"],
            ["Physical format", "Code in box; no disc"],
          ],
        },
      },
      {
        heading: "What is the Vintage Vice City Pack?",
        body: [
          "Rockstar describes the Vintage Vice City Pack as a collection of items inspired by the era when Vice City's neon aesthetic was at its brightest.",
          "Current Rockstar Store details list bonus content including a '55 Vapid Stanier Sedan and Garage, outfits and hairstyles, and an exclusive weapon pattern.",
          "Because pre-order bundles can be region- or storefront-specific, check the exact listing shown at checkout rather than relying on screenshots from another market.",
        ],
      },
      {
        heading: "Digital pre-orders get early downloading, not early access",
        body: [
          "Rockstar says players who pre-order digitally can begin pre-loading on November 12.",
          "That does not mean the game unlocks a week early. GTA 6's confirmed release date remains November 19.",
          "Pre-loading simply allows the game files to be downloaded in advance so the console is ready when access unlocks.",
        ],
      },
      {
        heading: "Should you buy Standard or Ultimate?",
        body: [
          "The Standard Edition includes the full GTA 6 single-player experience. The Ultimate Edition costs $20 more in the US and adds a collection of vehicles, weapons, styles, customization locations and other bonuses tied to Jason and Lucia's story.",
          "If your priority is simply playing GTA 6 at launch, Standard is the straightforward option. If you value exclusive in-game items and customization content, compare the Ultimate benefits individually rather than buying based on the word “Ultimate.”",
          "Read our Standard vs Ultimate comparison for the full breakdown.",
        ],
      },
      {
        heading: "Where can GTA 6 be pre-ordered?",
        body: [
          "Rockstar lists pre-orders through the Rockstar Store, PlayStation Store and Xbox Store, with availability through selected retailers depending on country.",
          "Use official storefronts or established retailers. GTA 6's popularity makes fake “PC pre-order,” “early access” and key-selling pages particularly easy to mistake for legitimate listings.",
          "Remember: Rockstar has not announced a PC version, so an unofficial listing selling a GTA 6 PC key is not an official Rockstar PC pre-order.",
        ],
      },
      {
        heading: "Is there a collector's edition?",
        body: [
          "Rockstar currently promotes Standard and Ultimate editions. Treat any separate “Collector's Edition” listing as unconfirmed unless Rockstar adds it to its official edition page.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "Pre-ordering is optional. The meaningful practical benefit for digital buyers is pre-loading, while the main content incentives are the Vintage Vice City Pack and, for digital orders, a free month of GTA+ under the current offer.",
          "Before buying, compare GTA 6 editions, confirm your platform and verify regional pricing.",
        ],
      },
      {
        heading: "Primary sources",
        body: [
          "Rockstar Games Newswire, June 24-25, 2026; Rockstar Support pre-order details; Rockstar Store; PlayStation Store; Take-Two Interactive investor announcement.",
          "---",
        ],
      },
      {
        heading: "Preorder eligibility in plain English",
        body: [
          "Rockstar says all GTA VI preorders and purchases made before November 20, 2026 receive the Vintage Vice City Pack. Digital preorders also include a free month of GTA+. The crucial distinction is that the GTA+ month is a digital preorder benefit, while the Vintage Vice City Pack has broader eligibility under Rockstar’s published wording.",
        ],
      },
      {
        heading: "What the Vintage Vice City Pack includes",
        body: [
          "Rockstar Support lists a 1955 Vapid Stanier Sedan and Garage, outfits and hairstyles, and an exclusive weapon pattern. These are official named preorder benefits, so they can be described without “reportedly” or “appears to.”",
          "Preorder items appear to be cosmetic or convenience-oriented rather than core story content, so none of them is necessary to experience GTA VI.",
        ],
      },
      {
        heading: "Physical code-in-box versus digital",
        body: [
          "The boxed release is not a disc release. Rockstar says the physical version contains a download code and will be available from November 12 to support preload. That is a purchasing detail competitors often bury, but it can affect collectors, users with bandwidth limits and anyone expecting offline disc installation.",
          "If Rockstar later announces a true disc edition, update this section rather than silently replacing it; the change itself would be newsworthy.",
        ],
      },
    ],
    evidence: [
      {
        kind: "confirmed",
        usage: "Primary-source facts are stated directly and dated.",
      },
      {
        kind: "observed",
        usage:
          "Details visible in official footage are described as observations, not automatically named features.",
      },
      {
        kind: "reported",
        usage: "Third-party context is attributed and kept separate from Rockstar confirmation.",
      },
      {
        kind: "speculation",
        usage: "Open questions are identified instead of converted into facts.",
      },
    ],
    sources: [
      {
        label: "Rockstar Games Newswire - Pre-Order Grand Theft Auto VI on June 25",
        url: "https://www.rockstargames.com/newswire/article/5171972o3ak5oa/pre-order-grand-theft-auto-vi-on-june-25",
      },
      {
        label: "Rockstar Support - GTA VI Platforms, Editions, and Versions",
        url: "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
      },
      {
        label: "Rockstar Store - Grand Theft Auto VI",
        url: "https://store.rockstargames.com/game/buy-gta-vi",
      },
      {
        label: "Take-Two - Rockstar Games Announces Pre-Orders for Grand Theft Auto VI",
        url: "https://www.take2games.com/ir/news/rockstar-games-announces-pre-orders-grand-theft-auto-vi",
      },
    ],
    related: [
      {
        type: "pillar",
        href: "/gta-6-price",
        label: "GTA 6 Price",
      },
      {
        type: "pillar",
        href: "/gta-6-ultimate-edition",
        label: "GTA 6 Ultimate Edition",
      },
      {
        type: "pillar",
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
      {
        type: "pillar",
        href: "/gta-6-platforms",
        label: "GTA 6 Platforms",
      },
    ],
  },
];

/**
 * Public accessors. Every one of these is gated: drafts and not-yet-due
 * scheduled posts are invisible to readers, category pages, related widgets,
 * homepage modules and feeds alike.
 *
 * Use `allNews` only for editorial tooling that must see unpublished work.
 */
export const publicNews = (now?: Date) => publicOnly(news, now);

export const newsBySlug = (slug: string, now?: Date) =>
  publicEntry(
    news.find((n) => n.slug === slug),
    now,
  );

export const newsByCategory = (category: string, now?: Date) =>
  publicNews(now).filter((n) => n.category === category);

/** Unfiltered, including drafts and scheduled posts. Not for public surfaces. */
export const allNews = news;
