import { trailer1 } from "@/data/guides/trailer-1";
import { standardVsUltimate } from "@/data/guides/standard-vs-ultimate";
import { mapVsGta5 } from "@/data/guides/map-vs-gta5";
import { vsGta5 } from "@/data/guides/vs-gta5";
import type { EvidenceRow } from "@/lib/evidence";
import type { Faq, PageSection } from "@/data/pages";
import { publicEntry, publicOnly, type PendingRevision, type Publishable } from "@/lib/publishing";

export interface AnalysisArticle extends Publishable {
  slug: string;
  title: string;
  hook: string;
  /** Legacy fields. Superseded by `intro` + `sections` on long-form entries. */
  context?: string;
  breakdown?: { heading: string; body: string }[];
  evidence?: { label: string; url: string }[];
  /** Two or three sentences that fully answer the title. Replaces the hook. */
  quickAnswer?: string;
  /** Adds an "In this guide" list of jump links. */
  showContents?: boolean;
  faq?: Faq[];
  /** Direct-answer paragraphs above the first heading. */
  intro?: string[];
  /** Long-form body. When present it replaces `context` and `breakdown`. */
  sections?: PageSection[];
  /** Optional: not every analysis argues competing readings. */
  interpretations?: { stance: string; body: string }[];
  /** Optional: omitted when the piece closes with a plain conclusion section. */
  finalInsight?: string;
  date: string;
  related?: { type: "wiki" | "news" | "pillar"; href: string; label: string; desc?: string }[];
  seoTitle?: string;
  metaDescription?: string;
  /** Per-article evidence status table. */
  evidenceStatus?: EvidenceRow[];
  /** Set only to consolidate this URL onto another page. */
  canonicalOverride?: string;
  /**
   * Sources and verification, first-party first. `url` is present only where the
   * canonical source was actually verified; `needsReview` marks the rest for an
   * editor rather than shipping a guessed link.
   */
  sources?: { label: string; url?: string; needsReview?: boolean }[];
  /** A staged edit to an entry that is already live. */
  pendingRevision?: PendingRevision<AnalysisArticle>;
}

export const analyses: AnalysisArticle[] = [
  standardVsUltimate,
  {
    slug: "trailer-2-breakdown",
    title: "GTA 6 Trailer 2 Breakdown: Jason, Lucia and Leonida Explained",
    hook: "Trailer 2 changed GTA 6 from a mysterious cultural event into a more understandable story.",
    status: "draft",
    date: "2026-09-25",
    lastVerified: "2026-08-29",
    seoTitle: "GTA 6 Trailer 2 Breakdown: Jason, Lucia and Leonida Explained",
    metaDescription:
      "GTA 6 Trailer 2 gave us Jason, Lucia and a much broader Leonida. Here are the story, character, location and gameplay details that matter.",
    intro: [
      "Released May 6, 2025, it gave Jason Duval a real identity, expanded Lucia's role and showed how their relationship sits inside a wider Leonida criminal network.",
    ],
    sections: [
      {
        heading: "Jason becomes a real protagonist",
        body: [
          "Trailer 1 belonged largely to Lucia and the world.",
          "Trailer 2 gives Jason equal narrative weight. Later Rockstar character pages explain his background around criminals, his Army service and his work for drug runners in the Keys.",
          "That context makes the footage easier to read: Jason is not being introduced to crime for the first time.",
        ],
      },
      {
        heading: "The relationship drives the plot",
        body: [
          "Rockstar's official premise says an easy score goes wrong and puts Jason and Lucia inside a criminal conspiracy stretching across Leonida.",
          "Trailer 2 reinforces the pair as partners rather than two separate GTA V-style storylines that occasionally overlap.",
        ],
      },
      {
        heading: "Leonida expands",
        body: [
          "The release around Trailer 2 was as important as the video itself.",
          "Rockstar published detailed location material for Vice City, the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park.",
          "That gave map analysis a first-party foundation.",
        ],
      },
      {
        heading: "The supporting cast arrives",
        body: [
          "Characters such as Cal Hampton, Boobie Ike, Dre'Quan Priest, Real Dimez, Raul Bautista and Brian Heder received official profiles.",
          "Their backgrounds show GTA 6 moving between drugs, music, nightlife, robberies and local business networks.",
        ],
      },
      {
        heading: "Vehicles and weapons",
        body: [
          "Trailer 2 added dozens of new visual references for vehicle and weapon databases.",
          "The safest methodology is to record the evidence source first and model identification second.",
        ],
      },
      {
        heading: "What Trailer 2 still left unclear",
        body: [
          "We still did not have a true long-form gameplay demonstration, detailed police-system explanation or full activity list.",
          "Those gaps are why the August 2026 Extended Look became so important.",
        ],
      },
      {
        heading: "Trailer 2's lasting role",
        body: [
          "Trailer 2 is the bridge between world introduction and gameplay demonstration. It explains who GTA 6 is about and where those people fit inside Leonida.",
          "Continue to GTA 6 Extended Look for the next stage.",
        ],
      },
      {
        heading: "Trailer 2 as the bridge to the character reveal",
        body: [
          "Trailer 2 gave Jason and Lucia far more narrative context and was followed by Rockstar’s extensive People & Places material. This breakdown cross-references the trailer with the official profiles rather than speculating about every face in isolation.",
          "Keeping those apart is what stops a trailer reading from drifting into invention.",
        ],
      },
      {
        heading: "What Trailer 2 added",
        body: [
          "The second trailer expanded the relationship, criminal activity, neighborhoods and supporting cast visible around the protagonists. PC Gamer’s detail breakdown also highlighted small visual clues and possible systems, but those interpretations are kept separate from official character and location facts.",
          "Use “seen,” “later named,” and “still uncertain” labels for major moments.",
        ],
      },
      {
        heading: "How the Extended Look changes Trailer 2 interpretation",
        body: [
          "The August 2026 presentation confirms that many of Trailer 2’s cinematic-looking situations sit inside a broader game with extensive in-game footage. Where the Extended Look shows related mechanics directly, update the Trailer 2 article with a “now confirmed by later footage” note.",
        ],
      },
    ],
    evidenceStatus: [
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
        label: "Rockstar Games - GTA VI Trailer 2",
        url: "https://www.rockstargames.com/videos/cpys7u21",
      },
      {
        label: "PC Gamer - GTA 6 Trailer 2 Details",
        needsReview: true,
      },
      {
        label: "GTA 6 Database / Tracker - Trailers and Previews",
        url: "https://tracker.gg/gta6/previews/",
      },
      {
        label: "Rockstar Games - Only in Leonida: People & Places",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
    ],
    related: [
      {
        type: "pillar",
        href: "/gta-6-characters",
        label: "GTA 6 Characters",
      },
      {
        type: "pillar",
        href: "/gta-6-map",
        label: "GTA 6 Map",
      },
      {
        type: "pillar",
        href: "/gta-6-gameplay",
        label: "GTA 6 Gameplay",
      },
      {
        type: "pillar",
        href: "/gta-6-trailers",
        label: "GTA 6 Trailers",
      },
    ],
  },
  mapVsGta5,
  trailer1,
  vsGta5,
];

/** Gated accessors — drafts and future-scheduled analysis never render. */
export const publicAnalyses = (now?: Date) => publicOnly(analyses, now);

export const analysisBySlug = (slug: string, now?: Date) =>
  publicEntry(
    analyses.find((a) => a.slug === slug),
    now,
  );

/** Unfiltered. Editorial tooling only. */
export const allAnalyses = analyses;
