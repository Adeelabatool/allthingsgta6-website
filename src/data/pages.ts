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
  {
    path: "/gta-6-activities",
    status: "scheduled",
    publishAt: "2026-09-22T13:00:00Z",
    title: "GTA 6 Activities and Minigames: What You Can Actually Do in Leonida",
    seoTitle: "GTA 6 Activities and Minigames: What You Can Actually Do in Leonida",
    metaDescription:
      "GTA 6 shows basketball, gym activity, kayaking, racing, parachuting and more. We separate clearly playable activities from background details.",
    primaryKeyword: "GTA 6 activities",
    intro: [
      "The Extended Look makes one thing clear: GTA 6 is interested in what happens between major story missions.",
      "Rockstar shows sports, exercise, water recreation, racing and ordinary apartment interactions across Leonida. The key is not to label every visible object as a playable minigame.",
    ],
    sections: [
      {
        heading: "Activities shown with strong gameplay evidence",
        body: [
          "Kayaking: Water recreation appears as a controlled activity, fitting Leonida's emphasis on coastlines, rivers and wetlands.",
          "Racing: Street-racing imagery and interface-like presentation support racing as a playable activity rather than background scenery.",
          "Exercise and gym activity: Workout scenes appear in the Extended Look, and reporting around Rockstar's preview has connected exercise with character physique.",
          "Rockstar has not published how exercise affects character stats, so any exact formula is a guess.",
          "Parachuting: Parachuting appears in official material, continuing a familiar GTA activity in a much larger world.",
        ],
      },
      {
        heading: "Basketball",
        body: [
          "Basketball receives enough visual emphasis to deserve tracking, but we distinguish a visible court/sequence from a fully documented NBA-style minigame.",
          "Rockstar has not yet published rules, controls or progression for basketball.",
        ],
      },
      {
        heading: "Apartment interactions",
        body: [
          "One of the quieter details in the showcase is how characters behave at home. Food and household interactions suggest Rockstar wants interiors to feel lived in.",
          "That can add role-playing texture without turning GTA 6 into a survival game.",
        ],
      },
      {
        heading: "Water and diving",
        body: [
          "Scuba imagery supports underwater exploration, while boats and airboats already feature heavily across official media.",
          "Leonida's geography makes water activities more structurally relevant than they were in many earlier GTA maps.",
        ],
      },
      {
        heading: "What not to call confirmed yet",
        body: [
          "Be careful with lists that include hunting, fishing, surfing, bowling, golf or dozens of other activities solely because an object or location appears in the background.",
          "This page uses three labels:",
          "Playable shown",
          "Visible / likely interactive",
          "Not confirmed",
        ],
      },
      {
        heading: "Why activities matter",
        body: [
          "Activities are not just filler. They help Rockstar sell the idea that Jason and Lucia live in Leonida rather than teleport between missions.",
          "That world-building value may be one of the biggest differences between GTA 6 and GTA V's older simulation layer.",
        ],
      },
      {
        heading: "Classify activities by evidence strength",
        body: [
          "The Extended Look and current reporting show a mixture of clearly playable activities, short gameplay montages and cinematic background behavior. Not every activity on the list is a confirmed minigame: some are shown in gameplay, some appear only in the world, and some come from preview reports.",
        ],
      },
      {
        heading: "Water and outdoor activities",
        body: [
          "Scuba diving, boats and kayaking/canoeing are among the strongest water-related observations around the Extended Look. They fit Leonida’s Keys, wetlands and coastline, making water travel more structurally important than a one-off side activity.",
        ],
      },
      {
        heading: "Sports, nightlife and downtime",
        body: [
          "Basketball is visible in recent footage, while nightlife, bars and clubs, domestic scenes and social spaces are repeatedly shown. We separate an activity you can actually play from a location that merely contains people doing something in the background — footage alone rarely settles which is which.",
          "GTA 6 is now out. Locations, rewards and unlock requirements will be added here once they are verified in the game.",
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
        label: "Rockstar Games - Grand Theft Auto VI: An Extended Look",
        url: "https://www.rockstargames.com/VI/an-extended-look",
      },
      {
        label: "PC Gamer - GTA 6 Gameplay Reveal Breakdown",
        url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-gameplay-reveal-details-breakdown/",
      },
      {
        label: "The Verge - GTA VI Extended Look",
        needsReview: true,
      },
    ],
    related: [
      {
        href: "/gta-6-characters",
        label: "GTA 6 characters and full cast",
      },
      {
        href: "/gta-6-gameplay",
        label: "GTA 6 Gameplay",
      },
      {
        href: "/gta-6-map",
        label: "GTA 6 Map",
      },
      {
        href: "/gta-6-locations",
        label: "GTA 6 Locations",
      },
    ],
    lastVerified: "2026-09-22",
    breadcrumb: [
      {
        label: "GTA 6 Activities and Minigames: What You Can Actually Do in Leonida",
      },
    ],
  },
  charactersPage,
  gameplayPage,
  locationsPage,
  mapPage,
  {
    path: "/gta-6-online",
    status: "scheduled",
    publishAt: "2026-09-30T13:00:00Z",
    title: "GTA 6 Online: What Rockstar Has Actually Confirmed - and What It Hasn’t",
    seoTitle: "GTA 6 Online: What Rockstar Has Actually Confirmed - and What It Hasn’t",
    metaDescription:
      "Will GTA 6 have an online mode? Here’s what Rockstar and Take-Two have actually confirmed, what GTA+ means, and what remains speculation.",
    primaryKeyword: "GTA 6 Online",
    intro: [
      "GTA 6 is out now, but Rockstar has described Grand Theft Auto VI as a single-player experience, and its GTA VI website does not mention a GTA VI online mode.",
      "That does not mean Rockstar is abandoning GTA Online. It means there is a difference between what seems likely and what has been formally announced for GTA 6.",
    ],
    sections: [
      {
        heading: "What is confirmed",
        body: [
          "Take-Two's June 2026 announcement describes GTA 6 as a single-player experience for [PS5 and Xbox Series X|S](/gta-6-platforms). The game [launched on November 19, 2026](/gta-6-release-date).",
          "GTA+ continues to exist as Rockstar's subscription tied to the “ever-evolving world of GTA Online” and other benefits. Digital GTA 6 pre-orders currently include a free month of GTA+.",
        ],
      },
      {
        heading: "What is not yet fully confirmed",
        body: [
          "Rockstar has not published a detailed announcement covering:",
          "the name of a GTA 6-era online product;",
          "its launch date;",
          "whether it launches day one with the single-player game;",
          "character transfer from current GTA Online;",
          "map access rules;",
          "pricing or standalone availability;",
          "player counts;",
          "cross-platform play.",
          "Any page giving definite answers to those questions needs evidence stronger than “Rockstar would obviously do it.”",
        ],
      },
      {
        heading: "Will GTA 6 eventually have online multiplayer?",
        body: [
          "It would be surprising if Rockstar did not build on GTA Online's enormous success, and Take-Two continues to discuss GTA Online as an evolving business.",
          "But a likely business decision is not the same as an announcement.",
          "The useful answer today is: an online future is highly plausible, but the GTA 6-specific structure and timing are not yet officially detailed.",
        ],
      },
      {
        heading: "Does GTA+ prove GTA 6 Online launches immediately?",
        body: [
          "No.",
          "The free GTA+ month attached to digital GTA 6 pre-orders can be used with current GTA Online and the GTA+ Games Library. It is not proof of a GTA 6 multiplayer mode at launch.",
        ],
      },
      {
        heading: "Open questions about GTA 6 Online",
        body: [
          "Players are still waiting for answers to five practical questions:",
          "Is GTA 6 multiplayer available at launch?",
          "Does the new online world use the full Leonida map?",
          "Do GTA Online purchases or characters transfer?",
          "Will cross-play be supported?",
          "What role will GTA+ have?",
          "Until Rockstar answers them, this page lists them as not announced.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "GTA 6's single-player release is fully dated and priced. Its next-generation online plan is not yet explained in comparable detail.",
          "That is not a weakness in this guide-it is the most accurate answer available before Rockstar publishes more.",
        ],
      },
      {
        heading: "What Rockstar has actually confirmed",
        body: [
          "Rockstar’s June 2026 pre-order announcement describes GTA VI as a single-player experience, and the game launched on November 19, 2026. As of November 21, 2026, Rockstar’s GTA VI website does not mention a GTA VI online mode, launch date, feature list or branding.",
          "That is the starting point here, rather than an assumption that “GTA 6 Online” is a day-one product.",
        ],
      },
      {
        heading: "GTA+ does not equal a GTA VI Online announcement",
        body: [
          "Digital GTA VI preorders include a free month of GTA+, and Take-Two describes GTA+ as a way to get more from the evolving world of GTA Online and access classic Rockstar titles. This is a current subscription benefit, not by itself proof of a specific GTA VI multiplayer launch schedule.",
          "GTA+, current GTA Online and any future GTA VI-era multiplayer are separate things.",
        ],
      },
      {
        heading: "What remains unknown",
        body: [
          "Unknowns include launch timing, whether the online product uses a new name, cross-platform rules, player counts, progression carryover, monetization structure and whether it ships alongside or after the single-player release. All of these remain unknown until Rockstar publishes details.",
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
        label: "Take-Two - Rockstar Games Announces Pre-Orders for Grand Theft Auto VI",
        url: "https://www.take2games.com/ir/news/rockstar-games-announces-pre-orders-grand-theft-auto-vi",
      },
      {
        label: "Rockstar Games - Grand Theft Auto VI",
        url: "https://www.rockstargames.com/VI",
      },
      {
        label: "PC Gamer - GTA 6: What We Know",
        url: "https://www.pcgamer.com/grand-theft-auto/gta-6-guide/",
      },
    ],
    related: [
      {
        href: "/gta-6-characters",
        label: "GTA 6 characters and full cast",
      },
      {
        href: "/gta-6-gameplay",
        label: "GTA 6 Gameplay",
      },
      {
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
    ],
    lastVerified: "2026-11-21",
    breadcrumb: [
      {
        label: "GTA 6 Online: What Rockstar Has Actually Confirmed - and What It Hasn’t",
      },
    ],
  },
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
  {
    path: "/gta-6-platforms",
    status: "scheduled",
    publishAt: "2026-09-04T13:00:00Z",
    title: "What Platforms Is GTA 6 On? PS5, Xbox Series X|S and PC Status",
    seoTitle: "What Platforms Is GTA 6 On? PS5, Xbox Series X|S and PC Status",
    metaDescription:
      "GTA 6 launched on PS5 and Xbox Series X|S on November 19, 2026. Rockstar has not announced a PC version, and there is no PS4 or Xbox One version.",
    primaryKeyword: "GTA 6 platforms",
    intro: [
      "GTA 6 is out now. It launched on PlayStation 5 and Xbox Series X|S on November 19, 2026.",
      "Rockstar has not announced a PC version, and PS4 and Xbox One are not supported.",
      "This page covers which consoles run GTA 6. For the latest on a PC version, see our [GTA 6 PC requirements page](/system-requirements).",
    ],
    sections: [
      {
        heading: "GTA 6 platform status",
        table: {
          head: ["Platform", "Status"],
          rows: [
            ["PlayStation 5", "Confirmed"],
            ["PS5 Pro", "Supported / PS5 Pro Enhanced listing"],
            ["Xbox Series X", "Confirmed"],
            ["Xbox Series S", "Confirmed"],
            ["PC", "Not announced"],
            ["PlayStation 4", "Not announced"],
            ["Xbox One", "Not announced"],
            ["Nintendo platforms", "Not announced"],
          ],
        },
      },
      {
        heading: "GTA 6 on PS5",
        body: [
          "PlayStation's official listing includes GTA 6 for PS5 and marks it as PS5 Pro Enhanced. It also lists DualSense vibration and trigger-effect support.",
          "The August 27 Extended Look was captured from the PS5 version, giving players a real example of the game's presentation on console hardware.",
        ],
      },
      {
        heading: "GTA 6 on Xbox Series X and Series S",
        body: [
          "Rockstar consistently names Xbox Series X|S, which means Series S is part of the confirmed launch plan rather than an afterthought.",
          "Rockstar has not published a detailed comparison of Series X and Series S performance modes.",
        ],
      },
      {
        heading: "Is GTA 6 coming to PC?",
        body: [
          "Possibly later, but “possibly” is not the same as confirmed.",
          "Rockstar has not announced the PC edition or PC system requirements. Historical release patterns make a later port plausible, but that history is not a release date.",
          "Our [GTA 6 PC requirements page](/system-requirements) tracks the PC status.",
        ],
      },
      {
        heading: "Why isn't GTA 6 on PS4 or Xbox One?",
        body: [
          "Rockstar has not provided a detailed technical explanation, but those consoles are simply absent from the announced platform list.",
          "GTA 6's world density, modern rendering, CPU-heavy simulation and storage expectations make current-generation hardware the natural target. That is analysis, however-not an official statement that one specific technical feature “made” last-gen versions impossible.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "Buying now? Your choices are PS5/PS5 Pro or Xbox Series X|S.",
          "Waiting for PC? Wait for Rockstar, not a retailer placeholder or rumor account.",
        ],
      },
      {
        heading: "Platform status at a glance",
        body: [
          "PS5: available since November 19, 2026. PS5 Pro: the PlayStation Store labels GTA VI as PS5 Pro Enhanced. Xbox Series X|S: available since November 19, 2026. PC: not announced. PS4 and Xbox One: not announced and not supported.",
        ],
      },
      {
        heading: "What PS5-specific information is official",
        body: [
          "PlayStation’s product page lists DualSense vibration and trigger-effect support, Remote Play, offline play for one player and PS5 Pro Enhanced status. These details come directly from PlayStation's store listing.",
          "This page doesn’t assume equivalent Xbox controller features unless Microsoft or Rockstar documents them.",
        ],
      },
      {
        heading: "Is GTA 6 on PS4 or Xbox One?",
        body: [
          "No. Rockstar has not announced PS4 or Xbox One versions, and its GTA VI website lists only PlayStation 5 and Xbox Series X|S. Rockstar has not said those older consoles “cannot run” the game; they are simply not supported.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: [
          "Rockstar has not announced a PC version, a PC release date or PC system requirements, and it has not published a Series X vs Series S performance comparison.",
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
        label: "Rockstar Games - Grand Theft Auto VI",
        url: "https://www.rockstargames.com/VI",
      },
      {
        label: "Rockstar Support - GTA VI Platforms, Editions, and Versions",
        url: "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
      },
      {
        label: "PlayStation Store - Grand Theft Auto VI",
        url: "https://store.playstation.com/en-us/product/EP1004-PPSA01547_00-GTAVISTANDARD001",
      },
    ],
    related: [
      {
        href: "/news/gta-6-limited-edition-dualsense-controller",
        label: "GTA 6 Limited Edition DualSense Controllers",
      },
      {
        href: "/system-requirements",
        label: "GTA 6 PC System Requirements",
      },
      {
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
    ],
    lastVerified: "2026-11-21",
    breadcrumb: [
      {
        label: "What Platforms Is GTA 6 On? PS5, Xbox Series X|S and PC Status",
      },
    ],
  },
  {
    path: "/gta-6-price",
    status: "scheduled",
    publishAt: "2026-09-01T13:00:00Z",
    title: "GTA 6 Price Confirmed: Standard and Ultimate Edition Cost Explained",
    seoTitle: "GTA 6 Price Confirmed: Standard and Ultimate Edition Cost Explained",
    metaDescription:
      "GTA 6 costs $79.99 for the Standard Edition and $99.99 for Ultimate in the US. See confirmed pricing, regional differences and what you get.",
    primaryKeyword: "GTA 6 price",
    intro: [
      "GTA 6 has an official price. The Standard Edition costs $79.99 in the United States, while the Ultimate Edition costs $99.99.",
      "Those prices were announced by Take-Two and are reflected on Rockstar and PlayStation storefronts.",
      "This page covers what each edition costs. For the full list of Ultimate Edition contents, see our [GTA 6 Ultimate Edition guide](/gta-6-ultimate-edition). If you're deciding which one to buy, read [Standard vs Ultimate: which edition to buy](/analysis/gta-6-standard-vs-ultimate).",
    ],
    sections: [
      {
        heading: "Confirmed US pricing",
        body: [
          "This ends years of speculation that GTA 6 might launch at $100, $120 or another unusually high base price.",
        ],
        table: {
          head: ["Edition", "Price"],
          rows: [
            ["GTA 6 Standard Edition", "$79.99"],
            ["GTA 6 Ultimate Edition", "$99.99"],
            ["Difference", "$20"],
          ],
        },
      },
      {
        heading: "Why is the Standard Edition $79.99?",
        body: [
          "GTA 6 is entering the market above the $69.99 price that became common for many premium console releases earlier in the generation.",
          "Take-Two has not framed the $79.99 tag as a universal new industry standard; it is simply the announced US price for GTA 6.",
          "The more useful question for buyers is whether that price includes the full core game. Rockstar's material presents the Standard Edition as the complete GTA 6 single-player experience.",
        ],
      },
      {
        heading: "What do you get for $99.99?",
        body: [
          "Ultimate includes the base game plus premium vehicles, weapons, styles and other content associated with Jason and Lucia's story.",
          "The difference is content, not earlier release timing. Rockstar has not announced an Ultimate-only early-access window.",
          "See [GTA 6 Ultimate Edition](/gta-6-ultimate-edition) for the itemized list.",
        ],
      },
      {
        heading: "Will GTA 6 cost the same everywhere?",
        body: [
          "No. Regional pricing, taxes and platform storefront policies can change the final amount.",
          "Use the price shown by the official PlayStation, Xbox or Rockstar storefront in your country. A converted US price is not necessarily what players elsewhere will pay.",
        ],
      },
      {
        heading: "What about physical copies?",
        body: [
          "Rockstar's current physical product is described as a code-in-box version. The box does not contain a game disc.",
          "That is especially important for buyers who associate “physical edition” with disc ownership or resale.",
        ],
      },
      {
        heading: "Are pre-orders more expensive?",
        body: [
          "The Standard and Ultimate pre-order listings use the normal announced edition prices. Pre-ordering adds eligible bonuses; it does not create a separate base-game price tier.",
        ],
      },
      {
        heading: "Is GTA 6 worth $79.99?",
        body: [
          "That depends on what you want from it. The package is one of Rockstar's largest single-player releases, with a new Leonida setting, dual protagonists, and a much broader open-world presentation than GTA V.",
          "Value is ultimately personal, and hype is not a review score.",
        ],
      },
      {
        heading: "Is there a GTA 6 Collector's Edition?",
        body: [
          "No. Rockstar sells two editions: Standard at $79.99 and Ultimate at $99.99 in the US. Shop listings that appeared briefly in March 2026 showed a $149.99 Collector's Edition and a $69.99 Standard Edition, but both turned out to be wrong.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "The official US starting price is $79.99, not $100. Ultimate is $99.99.",
          "If you only want the game, Standard is the lower-cost choice. If you want the additional content bundle, compare [Standard vs Ultimate](/analysis/gta-6-standard-vs-ultimate).",
        ],
      },
      {
        heading: "Official US price",
        body: [
          "Take-Two’s June 24 announcement sets GTA VI at $79.99 for the Standard Edition and $99.99 for the Ultimate Edition in the United States. Rockstar Store and PlayStation Store listings corroborate the $79.99 Standard price, while PlayStation surfaces the $99.99 Ultimate price.",
          "This is stronger evidence than retailer rumor or analyst expectations because it comes from the publisher and platform storefronts.",
        ],
      },
      {
        heading: "Prices outside the US",
        body: [
          "A US MSRP converted with a currency calculator is not another country’s official price. Regional storefronts may use different list prices, taxes and local policies, so regional figures appear here only once a platform or the Rockstar Store publishes them.",
          "That same rule applies to sales. A temporary retailer discount is not a new MSRP.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: [
          "This page lists the US prices Rockstar announced. Official prices for other countries appear here only once a storefront publishes them.",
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
        label: "Take-Two - Rockstar Games Announces Pre-Orders for Grand Theft Auto VI",
        url: "https://www.take2games.com/ir/news/rockstar-games-announces-pre-orders-grand-theft-auto-vi",
      },
      {
        label: "Rockstar Store - Grand Theft Auto VI",
        url: "https://store.rockstargames.com/game/buy-gta-vi",
      },
      {
        label: "PlayStation Store - Grand Theft Auto VI",
        url: "https://store.playstation.com/en-us/product/EP1004-PPSA01547_00-GTAVISTANDARD001",
      },
    ],
    related: [
      {
        href: "/news/gta-6-limited-edition-dualsense-controller",
        label: "GTA 6 Limited Edition DualSense Controllers",
      },
      {
        href: "/gta-6-ultimate-edition",
        label: "GTA 6 Ultimate Edition",
      },
      {
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Standard vs Ultimate",
      },
      {
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
    ],
    lastVerified: "2026-11-21",
    breadcrumb: [
      {
        label: "GTA 6 Price Confirmed: Standard and Ultimate Edition Cost Explained",
      },
    ],
  },
  {
    path: "/gta-6-release-date",
    status: "scheduled",
    publishAt: "2026-08-31T13:00:00Z",
    title: "GTA 6 Release Date: Out Now Since November 19, 2026",
    seoTitle: "GTA 6 Release Date: Out Now on PS5 and Xbox Series X|S",
    metaDescription:
      "GTA 6 launched November 19, 2026 on PS5 and Xbox Series X|S. Rockstar hasn't announced a PC version. Platforms, editions, price and how the date changed.",
    primaryKeyword: "GTA 6 release date",
    intro: [
      "GTA 6 is out now. Grand Theft Auto VI launched on Thursday, November 19, 2026 for PlayStation 5 and Xbox Series X|S. Rockstar has not announced a PC version or a PC release date.",
      "November 19 was the date Rockstar confirmed after moving GTA 6 later in its development schedule. It appeared consistently across Rockstar's GTA VI website, Rockstar Store, PlayStation Store and Take-Two investor communications, and Rockstar announced the game's availability on launch day.",
      "This page covers when GTA 6 came out and how the date changed. For PC status, see our [GTA 6 PC requirements page](/system-requirements). For what it costs, see our [GTA 6 price guide](/gta-6-price).",
    ],
    sections: [
      {
        heading: "GTA 6 release details",
        table: {
          head: ["Question", "Confirmed answer"],
          rows: [
            ["GTA 6 release date", "November 19, 2026 (out now)"],
            ["PS5", "Yes"],
            ["PS5 Pro Enhanced", "Listed by PlayStation"],
            ["Xbox Series X|S", "Yes"],
            ["PC", "Not announced"],
            ["PS4", "Not announced; not a launch platform"],
            ["Xbox One", "Not announced; not a launch platform"],
            ["Digital pre-load", "Opened before launch for eligible digital pre-orders"],
          ],
        },
      },
      {
        heading: "Why the date changed",
        body: [
          "Rockstar said the additional development time was needed to finish the game with the level of polish players expect. That explanation came directly from Rockstar when it announced the November 19 date.",
          "Rockstar kept to that date, and the game launched on November 19, 2026.",
        ],
      },
      {
        heading: "What platforms is GTA 6 on?",
        body: [
          "GTA 6 is available on [PlayStation 5 and Xbox Series X|S](/gta-6-platforms).",
          "The PlayStation Store also lists the game as PS5 Pro Enhanced and notes support for DualSense vibration and trigger effects. Xbox Series S is included under Rockstar's Xbox Series X|S announcement.",
          "There is no official PS4 or Xbox One version.",
        ],
      },
      {
        heading: "Is GTA 6 on PC?",
        body: [
          "No. Rockstar has not announced GTA 6 for PC, and its official GTA VI website lists only PlayStation 5 and Xbox Series X|S.",
          "Previous Rockstar releases are useful historical context but not a release schedule. GTA V arrived on PC well after its original console launch, while Red Dead Redemption 2 also reached PC after the console version. Those gaps show that a later PC release would not be unusual, but they do not prove a particular GTA 6 date.",
          "Our [GTA 6 PC requirements page](/system-requirements) tracks the PC status.",
        ],
      },
      {
        heading: "Could GTA 6 be preloaded?",
        body: [
          "Yes. Rockstar let eligible digital pre-orders pre-load the game ahead of the November 19 launch.",
        ],
      },
      {
        heading: "How much does GTA 6 cost?",
        body: [
          "[US pricing](/gta-6-price) is:",
          "Standard Edition: $79.99",
          "Ultimate Edition: $99.99",
          "Rockstar's pre-order offer included the Vintage Vice City Pack for pre-orders and qualifying purchases made before November 20, 2026, and a free month of GTA+ with digital pre-orders.",
          "Our editions guides compare [Standard and Ultimate](/analysis/gta-6-standard-vs-ultimate) and list everything in the [Ultimate Edition](/gta-6-ultimate-edition).",
        ],
      },
      {
        heading: "Physical copies: code in a box",
        body: [
          "Rockstar Support says the physical retail version is a code-in-box product, not a disc. Boxed copies contain a download code, so buyers should plan for the same large digital installation as digital buyers.",
        ],
      },
      {
        heading: "How the release date changed",
        body: [
          "GTA VI was previously associated with earlier launch windows before Rockstar announced November 19, 2026. Older articles and social posts quoting those dates are out of date: the game launched on November 19, 2026.",
          "Release-time details can vary by storefront and region, so this page does not quote a universal unlock hour.",
        ],
      },
      {
        heading: "GTA 6 release FAQ",
        body: [
          "Is GTA 6 out? Yes, it launched on November 19, 2026 for PS5 and Xbox Series X|S. Is there a disc? Rockstar says the physical version is code-in-box and does not include a disc. Is GTA 6 on PC? No PC version has been announced.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: [
          "Rockstar has not announced a PC version, a PC release date or official PC system requirements.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "GTA 6 is out now on PS5 and Xbox Series X|S, having launched on November 19, 2026. If you are waiting for PC, there is no official announcement yet.",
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
        label: "Rockstar Games - Grand Theft Auto VI",
        url: "https://www.rockstargames.com/VI",
      },
      {
        label: "Rockstar Games Newswire - Pre-Order Grand Theft Auto VI on June 25",
        url: "https://www.rockstargames.com/newswire/article/5171972o3ak5oa/pre-order-grand-theft-auto-vi-on-june-25",
      },
      {
        label: "Take-Two - Rockstar Games Announces Pre-Orders for Grand Theft Auto VI",
        url: "https://www.take2games.com/ir/news/rockstar-games-announces-pre-orders-grand-theft-auto-vi",
      },
      {
        label: "Rockstar Support - GTA VI Platforms, Editions, and Versions",
        url: "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
      },
      {
        label: "Rockstar Games Newswire - Grand Theft Auto VI Now Available (November 19, 2026)",
        url: "https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available",
      },
      {
        label: "PlayStation Blog - Grand Theft Auto VI launches tomorrow, November 19",
        url: "https://blog.playstation.com/2026/11/18/grand-theft-auto-vi-launches-tomorrow-november-19/",
      },
    ],
    related: [
      {
        href: "/gta-6-characters",
        label: "GTA 6 characters and full cast",
      },
      {
        href: "/gta-6-map",
        label: "GTA 6 map: size, counties and cities",
      },
      {
        href: "/gta-6-platforms",
        label: "GTA 6 Platforms",
      },
      {
        href: "/gta-6-price",
        label: "GTA 6 Price",
      },
      {
        href: "/gta-6-ultimate-edition",
        label: "GTA 6 Ultimate Edition",
      },
      {
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Standard vs Ultimate",
      },
      {
        href: "/system-requirements",
        label: "GTA 6 PC requirements and PC status",
      },
      {
        href: "/news/gta-6-limited-edition-dualsense-controller",
        label: "GTA 6 Limited Edition DualSense controllers",
      },
    ],
    lastVerified: "2026-11-20",
    breadcrumb: [
      {
        label: "GTA 6 Release Date: Out Now Since November 19, 2026",
      },
    ],
  },
  {
    path: "/gta-6-trailers",
    status: "scheduled",
    publishAt: "2026-09-24T13:00:00Z",
    title: "GTA 6 Trailers Guide: Trailer 1, Trailer 2 and the Extended Look",
    seoTitle: "GTA 6 Trailers Guide: Trailer 1, Trailer 2 and the Extended Look",
    metaDescription:
      "Watch and understand every major official GTA 6 video: Trailer 1, Trailer 2 and Rockstar’s 2026 Extended Look, with key reveals from each.",
    primaryKeyword: "GTA 6 trailers",
    intro: [
      "Rockstar’s official GTA VI video page lists five main videos: Trailer 1, Trailer 2, Grand Theft Auto VI: An Extended Look, the Grand Theft Auto VI Launch Trailer and Grand Theft Auto VI: Out Now.",
      "Each serves a different purpose. Trailer 1 introduced Leonida's culture. Trailer 2 expanded Jason and Lucia's story. The Extended Look finally gave players a much longer view of the game in motion.",
      "This is our main guide to GTA 6's official videos. For a detailed look at the first trailer, read our [Trailer 1 breakdown](/analysis/trailer-1-breakdown).",
    ],
    sections: [
      {
        heading: "GTA 6 video timeline",
        table: {
          head: ["Video", "Date", "Main purpose"],
          rows: [
            ["Trailer 1", "December 2023", "World, tone, Lucia, modern Vice City"],
            ["Trailer 2", "May 6, 2025", "Jason, Lucia, story and broader Leonida"],
            ["Extended Look", "August 27, 2026", "Longer gameplay/world presentation"],
          ],
        },
      },
      {
        heading: "Trailer 1",
        body: [
          "Trailer 1's biggest achievement was establishing the setting.",
          "It showed beaches, traffic, nightlife, wildlife, social-media-style clips and Lucia's introduction from incarceration. It made clear that Rockstar's modern Vice City would satirize contemporary Florida rather than revisit the 1980s.",
          "Read our [Trailer 1 breakdown](/analysis/trailer-1-breakdown).",
        ],
      },
      {
        heading: "Trailer 2",
        body: [
          "Trailer 2 gave Jason far more prominence and expanded the central relationship.",
          "Rockstar also used its surrounding media release to publish character profiles, location pages and a large screenshot set, turning Trailer 2 into a broader information drop rather than one isolated video.",
          "Read Trailer 2 breakdown.",
        ],
      },
      {
        heading: "The Extended Look",
        body: [
          "At almost 27 minutes, the Extended Look is the most information-dense official GTA 6 video so far.",
          "It moves beyond teaser editing and shows longer stretches of missions, driving, combat, activities and character interaction. The footage was captured from the PS5 version.",
          "See our full [Extended Look breakdown](/news/gta-6-extended-look-breakdown).",
        ],
      },
      {
        heading: "The launch trailer and later videos",
        body: [
          "Rockstar’s official video page also lists a Grand Theft Auto VI Launch Trailer and a video titled Grand Theft Auto VI: Out Now. Their release dates and details will be added here once they are verified. Any further official Rockstar videos will be added here too.",
          "We do not use unofficial “Trailer 3 date” countdowns unless Rockstar announces one.",
        ],
      },
      {
        heading: "Rockstar’s official GTA VI videos",
        body: [
          "Rockstar’s media library centers on its main GTA VI videos: Trailer 1, Trailer 2, the August 27, 2026 Extended Look, the Launch Trailer and Grand Theft Auto VI: Out Now. The company also provides nine short character/media clips.",
          "Each video changed what could be stated confidently about the game.",
        ],
      },
      {
        heading: "Trailer 1: setting and protagonists",
        body: [
          "Trailer 1 established the modern Leonida/Vice City setting and Lucia’s central role, while showing the social-media-saturated tone of the world. Later official material clarified Jason’s identity and greatly expanded the cast and region list.",
        ],
      },
      {
        heading: "Trailer 2: relationship, cast and world detail",
        body: [
          "Trailer 2 focused more heavily on Jason and Lucia’s relationship and seeded many details later supported by Rockstar’s character/location pages. It is the bridge between the initial reveal and the fully structured People & Places information drop.",
          "Link individual trailer moments to dedicated character and location pages instead of repeating full bios.",
        ],
      },
      {
        heading: "Extended Look: systems over spectacle",
        body: [
          "The Extended Look is the first long-form official in-game presentation and materially expands gameplay evidence: combat, wanted response, activities, driving and character partnership.",
          "When new official videos arrive, add a “what this changed” column to the timeline so users immediately understand why the video matters.",
        ],
      },
      {
        heading: "How this differs from a shot-by-shot index",
        body: [
          "Tracker.gg’s GTA 6 Database indexes the Extended Look shot by shot, all 183 of them, and it is the better tool if that is what you need. This page does something different: it takes each major reveal, records its evidence status, and connects it to the hub that covers it in depth.",
          "The trailers are treated as sources; the map, characters, vehicles, weapons and gameplay are the things those sources tell us about.",
        ],
      },
      {
        heading: "Video-by-video evidence",
        body: [
          "Trailer 1 was released in December 2023 and runs about 1 minute 31 seconds on Rockstar’s current media pages. Trailer 2 arrived May 6, 2025 at roughly 2 minutes 47 seconds. The Extended Look arrived August 27, 2026 and runs roughly 26 minutes 48 seconds.",
        ],
      },
      {
        heading: "What changed after each reveal",
        body: [
          "Trailer 1 established Leonida, Vice City and Lucia. Trailer 2 and the material around it introduced much more of the cast and the places they live and work. The Extended Look added long-form in-game footage of gameplay, police, weapons, activities and vehicles.",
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
        label: "Rockstar Games - GTA VI Videos",
        url: "https://www.rockstargames.com/VI/media/videos",
      },
      {
        label: "Rockstar Games - GTA VI Trailer 1",
        url: "https://www.rockstargames.com/videos/rkoCtr1r",
      },
      {
        label: "GTA 6 Database / Tracker - Trailers and Previews",
        url: "https://tracker.gg/gta6/previews/",
      },
      {
        label: "PC Gamer - GTA 6: What We Know",
        url: "https://www.pcgamer.com/grand-theft-auto/gta-6-guide/",
      },
    ],
    related: [
      {
        href: "/wiki/characters/jason",
        label: "Jason Duval: age, height, actor",
      },
      {
        href: "/wiki/characters/lucia",
        label: "Lucia Caminos: age, ethnicity, actress",
      },
      {
        href: "/gta-6-characters",
        label: "GTA 6 characters and full cast",
      },
      {
        href: "/analysis/trailer-1-breakdown",
        label: "Trailer 1 Breakdown",
      },
      {
        href: "/news/gta-6-extended-look-breakdown",
        label: "Extended Look Breakdown",
      },
      {
        href: "/gta-6-gameplay",
        label: "GTA 6 Gameplay",
      },
    ],
    lastVerified: "2026-09-24",
    breadcrumb: [
      {
        label: "GTA 6 Trailers Guide: Trailer 1, Trailer 2 and the Extended Look",
      },
    ],
  },
  {
    path: "/gta-6-ultimate-edition",
    status: "scheduled",
    publishAt: "2026-09-02T13:00:00Z",
    title: "GTA 6 Ultimate Edition: Everything Included for $99.99",
    seoTitle: "GTA 6 Ultimate Edition: Everything Included for $99.99",
    metaDescription:
      "The GTA 6 Ultimate Edition costs $99.99 in the US. Here’s what Rockstar includes and how it differs from the $79.99 Standard Edition.",
    primaryKeyword: "GTA 6 Ultimate Edition",
    intro: [
      "The Grand Theft Auto VI Ultimate Edition costs $99.99 in the United States, $20 more than the $79.99 Standard Edition. It includes the full game plus an Ultimate Edition Upgrade containing exclusive vehicles, weapons, styles and locations tied to Jason and Lucia's single-player story.",
      "Unlike years of speculative “collector's edition” lists, Rockstar has now published the actual package.",
      "This page covers what the Ultimate Edition includes. For how pricing works outside the US, see our [GTA 6 price guide](/gta-6-price).",
    ],
    sections: [
      {
        heading: "GTA 6 Ultimate Edition at a glance",
        table: {
          head: ["Detail", "Ultimate Edition"],
          rows: [
            ["US price", "$99.99"],
            ["Full GTA 6 game", "Yes"],
            [
              "Vintage Vice City Pack",
              "Included with pre-orders and purchases made before November 20, 2026",
            ],
            ["Free GTA+ month", "Included with qualifying digital pre-orders"],
            ["Ultimate Edition Upgrade", "Yes"],
            ["Released", "November 19, 2026"],
          ],
        },
      },
      {
        heading: "Confirmed Ultimate Edition content",
        body: [
          "Rockstar's edition page lists benefits including the '95 Grotti Cheetah, Hawk & Little Morgan Revolvers, personalized weapon variants, Vice City styles, Jason's safehouse vehicles, the Ganado Retro Build and multiple customization/business locations.",
          "Other named benefits include Rideout Customs Mod Shop, Sara's Unisex Salon, the Shitzu Squalo, Stock 305 Clothing Store, a '67 Vapid Dominator Buggy, Electric Fang Tattoo Parlor, One-Eyed Willie's Mod Shop, Goodtime Gear and additional collection content.",
          "The important point is that these are now official edition benefits, not leaked names.",
        ],
      },
      {
        heading: "Does Ultimate include early access?",
        body: [
          "Rockstar has not advertised early gameplay access as an Ultimate Edition benefit.",
          "Digital pre-orders could pre-load before launch, but that is not early access. GTA 6 launched on November 19, 2026.",
          "Do not confuse pre-loading with early access.",
        ],
      },
      {
        heading: "Is Ultimate worth the extra $20?",
        body: [
          "That depends on what you value.",
          "Buy Standard if your main goal is the core GTA 6 experience. Rockstar's announcement describes GTA 6 as a single-player experience, and the Standard Edition is the complete base game.",
          "Ultimate makes more sense for players who care about vehicle collecting, weapon variants, cosmetic customization and access to the additional locations or activities bundled into the upgrade.",
          "The price difference is small relative to the full game, but that does not automatically make the extra content valuable to every player.",
        ],
      },
      {
        heading: "Can you upgrade later?",
        body: [
          "Rockstar Store material indicates an Ultimate Edition upgrade path, and PlayStation listings show an Ultimate Edition Upgrade add-on. Availability can vary by storefront, so check your platform before assuming the same purchase flow everywhere.",
          "That makes Standard a less risky choice for players who are undecided, because you can upgrade later if you want the extra items.",
        ],
      },
      {
        heading: "What about the Vintage Vice City Pack?",
        body: [
          "The Vintage Vice City Pack is a pre-order/early-purchase incentive rather than the defining Ultimate-only bundle. Qualifying Standard buyers can also receive it.",
          "So the Vintage Vice City Pack is a pre-order and early-purchase bonus, not an Ultimate Edition exclusive.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "GTA 6 Ultimate is not a different game. It is the base game plus a package of premium in-game content for $99.99 in the US.",
          "For a direct side-by-side, see [GTA 6 Standard vs Ultimate](/analysis/gta-6-standard-vs-ultimate).",
        ],
      },
      {
        heading: "What the extra $20 buys",
        body: [
          "The Ultimate Edition is officially priced at $99.99 in the United States, $20 above the $79.99 Standard Edition. Rockstar presents it as an upgrade threaded across Jason and Lucia’s story rather than a separate campaign.",
          "The most useful way to evaluate the edition is by benefit category: vehicles, weapons, customization, businesses/services and collections. That structure is easier to scan than Rockstar’s promotional carousel and reduces the chance of omitting an item.",
        ],
      },
      {
        heading: "Official Ultimate Edition inventory",
        body: [
          "Named benefits include the 1995 Grotti Cheetah; Hawk and Little Morgan Revolvers; personalized weapon variants; Vice City Style; Jason’s Safehouse Vehicles; Ganado Retro Build; Rideout Customs Mod Shop; Sara’s Unisex Salon; Shitzu Squalo; Stock 305 Clothing Store; the 1967 Vapid Dominator Buggy; Electric Fang Tattoo Parlor; One-Eyed Willie’s Mod Shop; Goodtime Gear; PTT Youngin$ Illegal Goods Store/Compound labeling across Rockstar surfaces; and a Classic Car Collection.",
        ],
      },
      {
        heading: "Upgrade path matters",
        body: [
          "Rockstar Support says Standard Edition owners can buy the Ultimate Edition Upgrade separately later. Physical code-in-box buyers can upgrade after redeeming their game code. That means the decision is not necessarily permanent at checkout.",
          "For undecided players, that lowers the risk of choosing Standard. There is no deadline pressure worth manufacturing here: what matters is which content is exclusive and which can be added later.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: ["Rockstar has not announced any Ultimate-only missions or story content."],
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
        label: "Rockstar Games - GTA VI Ultimate Edition",
        url: "https://www.rockstargames.com/VI/ultimate-edition",
      },
      {
        label: "Rockstar Support - GTA VI Platforms, Editions, and Versions",
        url: "https://support.rockstargames.com/articles/4QfG4FmZCf5W1gS8jy4UVT/grand-theft-auto-vi-platform-editions-and-versions",
      },
      {
        label: "Take-Two - Rockstar Games Announces Pre-Orders for Grand Theft Auto VI",
        url: "https://www.take2games.com/ir/news/rockstar-games-announces-pre-orders-grand-theft-auto-vi",
      },
      {
        label: "Rockstar Store - Grand Theft Auto VI",
        url: "https://store.rockstargames.com/game/buy-gta-vi",
      },
    ],
    related: [
      {
        href: "/gta-6-price",
        label: "GTA 6 Price",
      },
      {
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Standard vs Ultimate",
      },
      {
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
    ],
    lastVerified: "2026-09-02",
    breadcrumb: [
      {
        label: "GTA 6 Ultimate Edition: Everything Included for $99.99",
      },
    ],
  },
  vehiclesPage,
  weaponsPage,
  {
    path: "/system-requirements",
    status: "scheduled",
    publishAt: "2026-09-05T13:00:00Z",
    title: "GTA 6 PC System Requirements: Not Announced Yet",
    seoTitle: "GTA 6 PC Requirements: Is GTA 6 on PC? (Status After Launch)",
    metaDescription:
      "GTA 6 is out on PS5 and Xbox Series X|S, but Rockstar hasn't announced a PC version or official PC specs. What's confirmed, and which spec lists to ignore.",
    primaryKeyword: "GTA 6 PC requirements",
    intro: [
      "There are no official GTA 6 PC system requirements because Rockstar has not announced a PC version of GTA 6. The game [launched on November 19, 2026](/gta-6-release-date) for [PlayStation 5 and Xbox Series X|S](/gta-6-platforms) only.",
      "That means every current page claiming an “official minimum RTX 3060,” “recommended RTX 4070,” exact RAM requirement or fixed PC storage number is either estimating or fabricating information unless Rockstar has made a newer announcement.",
      "This is our main page for GTA 6 on PC. It tracks the PC status and will list official specs only if Rockstar publishes them.",
    ],
    sections: [
      {
        heading: "Confirmed status",
        table: {
          head: ["Spec", "Official GTA 6 PC requirement"],
          rows: [
            ["CPU", "Not announced"],
            ["GPU", "Not announced"],
            ["RAM", "Not announced"],
            ["Storage", "Not announced"],
            ["Operating system", "Not announced"],
            ["DirectX/API", "Not announced"],
          ],
        },
      },
      {
        heading: "What we can learn from consoles",
        body: [
          "GTA 6 is available on PS5 and Xbox Series X|S. Those machines use AMD Zen 2-era CPUs, RDNA 2-family graphics and SSD storage architectures.",
          "That provides development context, but console specifications cannot be converted directly into PC minimum requirements. Consoles use fixed hardware, unified memory systems and platform-specific optimization.",
        ],
      },
      {
        heading: "Rockstar's recent PC games",
        body: [
          "Historical official minimum requirements are more useful than invented GTA 6 numbers.",
          "GTA V's original PC minimum was built around much older hardware and 4 GB of RAM. Red Dead Redemption 2's launch minimum moved substantially higher, including 8 GB of memory and far more storage.",
          "GTA 6 will obviously target a newer generation than either game, but “newer” is not a specification.",
        ],
      },
      {
        heading: "Why you'll see estimated spec lists elsewhere",
        body: [
          "Many sites publish estimated minimum and recommended specs to fill the gap. Those tables are often copied from one another until repeated numbers look official. They aren't: this page doesn't publish an estimated minimum or recommended table.",
        ],
      },
      {
        heading: "What PC players should prepare for",
        body: [
          "Without inventing numbers, three practical conclusions are reasonable:",
          "SSD storage will matter. GTA 6 is built around current-generation consoles that rely on fast solid-state storage.",
          "Modern CPU performance will matter. The Extended Look emphasizes dense crowds, traffic, interiors and simulation-heavy urban environments.",
          "Final storage size could be large. But Rockstar has not published the exact number, so do not buy a drive based on a viral screenshot.",
        ],
      },
      {
        heading: "When will official specs appear?",
        body: [
          "Usually after the PC version itself is announced. At that point Rockstar can publish store pages, supported operating systems and minimum/recommended hardware.",
          "Until then, no minimum or recommended specs on any site are official.",
        ],
      },
      {
        heading: "How to spot an unofficial spec list",
        body: [
          "Because Rockstar has not announced a PC version, it has also not published minimum or recommended PC specifications. Pages that list an exact CPU, GPU, RAM amount or storage requirement today are not quoting an official Rockstar spec sheet.",
          "Estimates age badly and are often copied between sites without a source, so a predicted graphics card or RAM figure can look confirmed when it isn't. For general preparation, modern SSD storage, current drivers and plenty of free space are sensible without guessing Rockstar's minimums.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: [
          "Rockstar has not announced a PC version of GTA 6, a PC release date, or any official PC system requirements.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "There is no official GTA 6 PC requirements chart, because there is no announced PC version yet. When Rockstar publishes PC specifications, this page will replace the “Not announced” fields with them.",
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
    ],
    related: [
      {
        href: "/gta-6-platforms",
        label: "GTA 6 Platforms",
      },
      {
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
    ],
    lastVerified: "2026-11-20",
    breadcrumb: [
      {
        label: "GTA 6 PC System Requirements: Not Announced Yet",
      },
    ],
  },
  missionsPage,
  moneyPage,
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
