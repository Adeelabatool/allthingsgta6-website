import { calHampton } from "@/data/guides/cal";
import { boobieIke } from "@/data/guides/boobie";
import { raulBautista } from "@/data/guides/raul";
import { gangs } from "@/data/guides/gangs";
import { viceCity } from "@/data/guides/vice-city";
import { jason } from "@/data/guides/jason";
import { lucia } from "@/data/guides/lucia";
import { policeSystem } from "@/data/guides/police";
import type { EvidenceRow } from "@/lib/evidence";
import { publicEntry, publicOnly, type PendingRevision, type Publishable } from "@/lib/publishing";
import type { Faq, PageSection } from "@/data/pages";

export type WikiType = "characters" | "map" | "vehicles" | "weapons" | "gangs" | "companies";

export interface WikiEntry extends Publishable {
  slug: string;
  type: WikiType;
  name: string;
  overview: string;
  /** Legacy fields. Superseded by `intro` + `sections` on long-form entries. */
  background?: string;
  roleInGta6?: string;
  details?: { label: string; value: string }[];
  related?: { type: WikiType | "pillar"; href: string; label: string; desc?: string }[];
  trivia?: string[];
  updates?: string;
  seoTitle?: string;
  metaDescription?: string;
  /** Per-entry evidence status table. */
  evidence?: EvidenceRow[];
  /**
   * Sources and verification, first-party first. `url` is present only where the
   * canonical source was actually verified; `needsReview` marks the rest for an
   * editor rather than shipping a guessed link.
   */
  sources?: { label: string; url?: string; needsReview?: boolean }[];
  /** Set only to consolidate this URL onto another page. */
  canonicalOverride?: string;
  /** H1, when it should say more than the entity name. */
  title?: string;
  /** Two or three sentences that fully answer the title. Shown in its own box. */
  quickAnswer?: string;
  /** Adds an "In this guide" list of jump links. */
  showContents?: boolean;
  faq?: Faq[];
  /** Direct-answer paragraphs, shown above the structured fields. */
  intro?: string[];
  /**
   * Long-form body. When present it replaces the overview/background/role
   * fields in the rendered page; those stay as the fallback for short entries.
   */
  sections?: PageSection[];
  /** A staged edit to an entry that is already live. */
  pendingRevision?: PendingRevision<WikiEntry>;
}

export const wikiTypes: { slug: WikiType; label: string }[] = [
  { slug: "characters", label: "Characters" },
  { slug: "map", label: "Map & Locations" },
  { slug: "vehicles", label: "Vehicles" },
  { slug: "weapons", label: "Weapons" },
  { slug: "gangs", label: "Gangs" },
  { slug: "companies", label: "Companies" },
];

export const wiki: WikiEntry[] = [
  calHampton,
  boobieIke,
  raulBautista,
  // Characters
  jason,
  lucia,
  // Map
  viceCity,
  // Gangs
  gangs,
  policeSystem,
];

/** Gated accessors — drafts and future-scheduled entries never render. */
export const publicWiki = (now?: Date) => publicOnly(wiki, now);

export const wikiBySlug = (type: string, slug: string, now?: Date) =>
  publicEntry(
    wiki.find((w) => w.type === type && w.slug === slug),
    now,
  );

export const wikiByType = (type: string, now?: Date) =>
  publicWiki(now).filter((w) => w.type === type);

/** Unfiltered. Editorial tooling only. */
export const allWiki = wiki;
