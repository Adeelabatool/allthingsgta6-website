import { bestSettingsPage } from "@/data/guides/best-settings";
import { trophiesPage } from "@/data/guides/trophies";
import { jewelryStoresPage } from "@/data/guides/jewelry-stores";
import { bankVaultsPage } from "@/data/guides/bank-vaults";
import { activitiesPage } from "@/data/guides/activities";
import { onlinePage } from "@/data/guides/online";
import { platformsPage } from "@/data/guides/platforms";
import { pricePage } from "@/data/guides/price";
import { releaseDatePage } from "@/data/guides/release-date";
import { trailersPage } from "@/data/guides/trailers";
import { ultimatePage } from "@/data/guides/ultimate";
import { systemRequirementsPage } from "@/data/guides/system-requirements";
import { weaponsPage } from "@/data/guides/weapons";
import { vehiclesPage } from "@/data/guides/vehicles";
import { locationsPage } from "@/data/guides/locations";
import { gameplayPage } from "@/data/guides/gameplay";
import { missionsPage } from "@/data/guides/missions";
import { moneyPage } from "@/data/guides/money";
import { cheatsPage } from "@/data/guides/cheats-page";
import { completionPage } from "@/data/guides/completion-page";
import { charactersPage } from "@/data/guides/characters";
import { mapPage } from "@/data/guides/map";
import type { EvidenceRow } from "@/lib/evidence";
import { publicEntry, publicOnly, type PendingRevision, type Publishable } from "@/lib/publishing";

/**
 * Long-form hub, guide and entity pages that live at their own route path.
 *
 * These were previously hardcoded route components with no lifecycle, which
 * meant they could not be drafted, scheduled, or staged for a future update.
 * Holding them as data gives them the same publishing controls as news, wiki
 * and analysis entries.
 */

/**
 * An image with the alt text it must always carry.
 *
 * `url` may be absolute, for official press imagery served from the
 * publisher's own CDN, or a site-relative path once a file has been taken
 * into /public. Swapping one for the other is a data change only.
 */
export interface ArticleImage {
  url: string;
  /** Describes what is actually shown. Never decorative filler. */
  alt: string;
  /** Shown under the image, e.g. to credit the publisher. */
  credit?: string;
  /** Set both for our own charts: they are then shown whole instead of cropped. */
  width?: number;
  height?: number;
}

export interface PageSection {
  heading: string;
  /** Body paragraphs, in order. */
  body?: string[];
  /** Paragraphs that only make sense after the list, steps or table. */
  after?: string[];
  /** Optional data table. `head` is the header row. */
  table?: { head: string[]; rows: string[][] };
  /** Illustrates this section specifically. */
  image?: ArticleImage;
  /** Bulleted points, for items that are read as a list rather than as prose. */
  list?: string[];
  /** Numbered steps, for things done in order. */
  steps?: { title: string; text: string }[];
  /** One short piece of advice, set apart. */
  tip?: string;
  /** The next action after this section. */
  cta?: GuideCta;
  /** An interactive block rendered after the table. */
  widget?: "cheats" | "completion";
}

/** A call to action: a reason, then one internal link. */
export interface GuideCta {
  title: string;
  text: string;
  href: string;
  label: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface SitePage extends Publishable {
  /** Route path, e.g. "/gta-6-map". This is the canonical URL. */
  path: string;
  /** H1 as shown on the page. */
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  /** Two or three sentences that fully answer the title. Shown in its own box. */
  quickAnswer?: string;
  /** Adds an "In this guide" list of jump links. */
  showContents?: boolean;
  faq?: Faq[];
  /** Direct-answer paragraphs above the first heading. */
  intro: string[];
  sections: PageSection[];
  evidence?: EvidenceRow[];
  /**
   * Sources and verification. Many plan sources are cited by publisher and
   * title with no URL on record; those stay text-only rather than inventing one.
   */
  sources?: { label: string; url?: string; needsReview?: boolean }[];
  /** Contextual links placed where a reader's intent genuinely changes. */
  related?: { href: string; label: string; desc?: string }[];
  /** Breadcrumb trail below Home. Defaults to the page title alone. */
  breadcrumb?: { label: string; href?: string }[];
  /** Evergreen guides and entity pages are Article; only real reporting is NewsArticle. */
  schemaType?: "Article" | "NewsArticle";
  /** Set only to consolidate this URL onto another page. */
  canonicalOverride?: string;
  /** A staged edit to a page that is already live. */
  pendingRevision?: PendingRevision<SitePage>;
}

export const pages: SitePage[] = [
  activitiesPage,
  charactersPage,
  gameplayPage,
  locationsPage,
  mapPage,
  onlinePage,
  {
    path: "/gta-6-pc-release-date",
    status: "draft",
    title: "GTA 6 PC Release Date: What Rockstar Has Confirmed So Far",
    seoTitle: "GTA 6 PC Release Date: What Rockstar Has Confirmed So Far",
    metaDescription:
      "Rockstar has not announced a GTA 6 PC release date. Here’s what is confirmed, Rockstar’s past PC timelines and what we should not assume.",
    primaryKeyword: "GTA 6 PC release date",
    intro: [
      "Short answer: Rockstar has not announced a GTA 6 PC release date.",
      "The confirmed November 19, 2026 launch covers PlayStation 5 and Xbox Series X|S. Any page giving you an exact GTA 6 PC day or month right now is making a prediction unless it can point to a new Rockstar announcement.",
    ],
    sections: [
      {
        heading: "Current GTA 6 PC status",
        table: {
          head: ["Question", "Answer"],
          rows: [
            ["Is GTA 6 confirmed for PC?", "No"],
            ["Is there an official PC date?", "No"],
            ["Is PC included at console launch?", "No"],
            ["Are official PC requirements available?", "No"],
            [
              "Could a later PC version happen?",
              "Yes, based on Rockstar history, but timing is unconfirmed",
            ],
          ],
        },
      },
      {
        heading: "What Rockstar's history tells us",
        body: [
          "GTA V launched on PS3/Xbox 360 in September 2013 and reached PC in April 2015, roughly 18 months later.",
          "Red Dead Redemption 2 launched on consoles in October 2018 and on PC in November 2019, roughly 13 months later.",
          "Those examples explain why many forecasts place GTA 6 PC well after the console launch. They do not prove GTA 6 will repeat either gap.",
        ],
      },
      {
        heading: "Why Rockstar may launch PC later",
        body: [
          "A later PC release gives Rockstar additional optimization time across a huge range of hardware configurations and may allow the company to focus launch testing on a smaller number of console targets.",
          "There are also obvious commercial advantages to staggered releases.",
          "Those are reasonable explanations, but Rockstar has not published a formal “why GTA 6 is console-first” technical statement.",
        ],
      },
      {
        heading: "Could GTA 6 PC arrive in 2027?",
        body: [
          "It is possible. So is 2028.",
          "The responsible way to write this before an announcement is to describe historical ranges and evidence-not turn them into a “likely date” that gets repeated as fact.",
          "If Rockstar follows the 13-18 month gaps seen with RDR2 and GTA V, late 2027 into 2028 would fit precedent. That is historical-context analysis, not a confirmed window.",
        ],
      },
      {
        heading: "Beware fake PC pre-orders and requirements",
        body: [
          "Rockstar's official GTA 6 pre-orders currently cover PS5 and Xbox Series X|S.",
          "Until Rockstar announces PC, avoid:",
          "“official” GTA 6 PC keys;",
          "fake Steam pages;",
          "precise GPU/CPU requirement charts;",
          "claimed PC preload dates;",
          "unofficial benchmark videos presented as real.",
          "See GTA 6 PC requirements for the difference between confirmed facts and estimates.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "There is no GTA 6 PC release date today.",
          "Bookmark this page rather than a rumor: when Rockstar announces a PC edition, this page will be updated with the official date, storefronts and system requirements.",
        ],
      },
      {
        heading: "The answer today",
        body: [
          "Rockstar has not announced a GTA VI PC release date. Its official platform pages list PS5 and Xbox Series X|S for November 19, 2026. Any specific PC date circulating today is therefore a prediction, leak or placeholder unless Rockstar changes that status.",
        ],
      },
      {
        heading: "Historical Rockstar PC timing",
        body: [
          "GTA V launched on PS3 and Xbox 360 in September 2013 and reached PC in April 2015, roughly 19 months later. Red Dead Redemption 2 launched on consoles in October 2018 and reached PC in November 2019, roughly 13 months later. These examples show that Rockstar has previously staggered major PC launches.",
          "They do not create a reliable GTA VI release window. Platform strategy, development scope and commercial timing can change across generations.",
        ],
      },
      {
        heading: "What counts as real evidence for a PC version",
        body: [
          "A Rockstar Newswire post, official platform listing, Take-Two release schedule or Rockstar Support update would be strong evidence. Retail database entries, speculative hardware requirement pages and “insider” dates should remain outside the confirmed box.",
          "When PC is eventually announced, this page will switch from managing predictions to covering requirements, storefronts, features and how the PC launch compares with the console one.",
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
        label: "Rockstar Support - GTA VI Platforms, Editions, and Versions",
        url: "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
      },
      {
        label: "PC Gamer - GTA 6 PC Release Date",
        url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-pc-release-date/",
      },
      {
        label: "PC Gamer - GTA 6: What We Know",
        url: "https://www.pcgamer.com/grand-theft-auto/gta-6-guide/",
      },
    ],
    related: [
      {
        href: "/gta-6-platforms",
        label: "GTA 6 Platforms",
      },
      {
        href: "/system-requirements",
        label: "GTA 6 PC System Requirements",
      },
    ],
    lastVerified: "2026-08-29",
    breadcrumb: [
      {
        label: "GTA 6 PC Release Date: What Rockstar Has Confirmed So Far",
      },
    ],
  },
  platformsPage,
  pricePage,
  releaseDatePage,
  trailersPage,
  ultimatePage,
  vehiclesPage,
  weaponsPage,
  systemRequirementsPage,
  missionsPage,
  moneyPage,
  bestSettingsPage,
  trophiesPage,
  jewelryStoresPage,
  bankVaultsPage,
  cheatsPage,
  completionPage,
];

/** Gated accessors — drafts and future-scheduled pages never render. */
export const publicPages = (now?: Date) => publicOnly(pages, now);

export const pageByPath = (path: string, now?: Date) =>
  publicEntry(
    pages.find((p) => p.path === path),
    now,
  );

/** Unfiltered. Editorial tooling only. */
export const allPages = pages;
