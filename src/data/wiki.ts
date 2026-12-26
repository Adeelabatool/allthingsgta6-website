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
  {
    slug: "cal-hampton",
    type: "characters",
    name: "Cal Hampton",
    overview:
      "Cal Hampton is one of GTA 6's officially revealed supporting characters and a friend of protagonist Jason Duval.",
    status: "scheduled",
    publishAt: "2026-09-15T13:00:00Z",
    lastVerified: "2026-09-15",
    seoTitle: "Cal Hampton in GTA 6: Jason’s Paranoid Friend Explained",
    metaDescription:
      "Cal Hampton is Jason’s conspiracy-minded friend in GTA 6. Here’s what Rockstar has confirmed about his personality, Brian connection and role.",
    intro: [
      "Rockstar's description makes Cal immediately recognizable: he prefers staying home, drinking beer, snooping on Coast Guard communications and wondering whether the strangest things on the internet might actually be true.",
    ],
    sections: [
      {
        heading: "What Rockstar confirms about Cal",
        body: [
          "Cal is both Jason's friend and an associate of Brian Heder.",
          "That places him inside the Leonida Keys side of Jason's life rather than the glamorous Vice City nightlife network associated with characters such as Boobie Ike and Dre'Quan Priest.",
        ],
      },
      {
        heading: "Cal's personality",
        body: [
          "Rockstar leans heavily into casual paranoia. His official lines worry about patterns in the sky and the people in charge, while his biography describes him as comfortable at “the low tide of America.”",
          "The character looks designed to satirize online conspiracy culture without needing to turn every theory into a major plot reveal.",
        ],
      },
      {
        heading: "How does Cal know Jason?",
        body: [
          "Rockstar identifies the friendship directly but has not published a full history of when or how they met.",
          "Because both are connected to Brian, the safest interpretation is that they overlap within Jason's Keys-based criminal/social network.",
        ],
      },
      {
        heading: "Is Cal playable?",
        body: [
          "Rockstar has only confirmed Jason and Lucia as the main playable protagonists.",
          "So Cal is a supporting character unless Rockstar says otherwise.",
        ],
      },
      {
        heading: "What could his role be?",
        body: [
          "Cal's Coast Guard monitoring and interest in information make him an obvious source of tips, chatter or situational knowledge for Jason.",
          "That is analysis based on his official profile-not confirmation of a specific mission mechanic.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "Cal looks like one of GTA 6's classic Rockstar supporting characters: funny on the surface, socially specific, and potentially useful to the protagonists in ways that make sense inside the satire.",
          "See [all GTA 6 characters](/gta-6-characters) and [Jason Duval](/wiki/characters/jason).",
        ],
      },
      {
        heading: "Primary source",
        body: ["Rockstar Games - Cal Hampton official character profile."],
      },
      {
        heading: "Who Cal Hampton is",
        body: [
          "Rockstar describes Cal as Jason’s friend and a fellow associate of Brian Heder. He prefers staying home, monitoring Coast Guard communications and feeding a conspiracy-minded worldview with beer and private browser tabs.",
          "That suggests he may be a source of information in the story, though Rockstar has not explained his mission role.",
        ],
      },
      {
        heading: "Fact versus interpretation",
        body: [
          "Confirmed: friendship with Jason, association with Brian, Coast Guard monitoring and a paranoid personality. Interpretation: Cal may provide information, surveillance or mission leads.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: [
          "Rockstar has not published Cal's full backstory or his role in the story's missions.",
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
        label: "Rockstar Games - Only in Leonida: People & Places",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        label: "PC Gamer - GTA 6 Characters",
        url: "https://www.pcgamer.com/games/action/grand-theft-auto/gta6-characters/",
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
        href: "/wiki/characters/jason",
        label: "Jason Duval",
      },
    ],
  },
  {
    slug: "boobie-ike",
    type: "characters",
    name: "Boobie Ike",
    overview:
      "Boobie Ike is one of the supporting characters Rockstar has officially introduced for GTA 6 and appears closely tied to Vice City's nightlife and business scene.",
    status: "scheduled",
    publishAt: "2026-09-16T13:00:00Z",
    lastVerified: "2026-09-16",
    seoTitle: "Boobie Ike in GTA 6: Vice City Businessman and Nightlife Figure",
    metaDescription:
      "Who is Boobie Ike in GTA 6? Here’s what Rockstar has confirmed about his Vice City businesses, nightlife influence and connection to Dre’Quan Priest.",
    intro: [
      "Unlike Jason's Keys-based associates, Boobie represents the more public, flashy side of Leonida's economy.",
    ],
    sections: [
      {
        heading: "Boobie's place in Vice City",
        body: [
          "Rockstar's character network links Boobie with a strip-club environment and with Dre'Quan Priest, whose music career has used Boobie's venue as part of its early ecosystem.",
          "That immediately places Boobie at the intersection of entertainment, business and street relationships.",
        ],
      },
      {
        heading: "Connection to Dre'Quan Priest",
        body: [
          "Dre'Quan's official biography says his ambitions may soon outgrow booking acts into Boobie's club now that he has signed Real Dimez.",
          "That relationship is useful because it shows how GTA 6's supporting cast overlaps. These are not isolated character cards; Rockstar is building a network in which businesses, artists and criminals know one another.",
        ],
      },
      {
        heading: "Is Boobie a villain?",
        body: [
          "Rockstar has not labeled him an antagonist.",
          "Until the game reveals how Jason and Lucia interact with him, “businessman,” “nightlife figure” or “supporting character” is more accurate than assuming he is a boss or enemy.",
        ],
      },
      {
        heading: "Why he matters",
        body: [
          "GTA has always used clubs, music and nightlife to make its cities feel culturally specific.",
          "Boobie's role suggests Vice City's entertainment scene may be integrated into the story rather than existing only as optional scenery.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "Boobie Ike is a useful example of GTA 6's wider character design: he occupies a recognizable piece of Vice City life and connects directly to other named characters.",
          "Explore Dre'Quan Priest and the GTA 6 music scene or return to all GTA 6 characters.",
        ],
      },
      {
        heading: "Primary source",
        body: ["Rockstar Games official GTA VI character and location material."],
      },
      {
        heading: "Boobie Ike’s business network",
        body: [
          "Rockstar calls Boobie a Vice City legend who turned street success into a legitimate empire spanning real estate, a strip club and a recording studio. That makes him more than a colorful side character: he sits at the intersection of property, nightlife, music and crime.",
          "His partnership with Dre’Quan Priest around Only Raw Records is the strongest confirmed relationship on the business side of the cast.",
        ],
      },
      {
        heading: "Boobie's connections",
        body: [
          "Boobie is linked to Vice City's nightlife and business world, to Dre’Quan Priest and Real Dimez, and to Only Raw Records.",
        ],
      },
      {
        heading: "What is still not confirmed",
        body: ["Rockstar has not revealed Boobie's role in the story's missions."],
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
        label: "Rockstar Games - Only in Leonida: People & Places",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        label: "PC Gamer - GTA 6 Characters",
        url: "https://www.pcgamer.com/games/action/grand-theft-auto/gta6-characters/",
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
        href: "/wiki/map/vice-city",
        label: "Vice City",
      },
    ],
  },
  {
    slug: "raul-bautista",
    type: "characters",
    name: "Raul Bautista",
    overview:
      "Raul Bautista is one of GTA 6's most clearly defined criminal supporting characters.",
    status: "scheduled",
    publishAt: "2026-09-17T13:00:00Z",
    lastVerified: "2026-09-17",
    seoTitle: "Raul Bautista in GTA 6: The Experienced Bank Robber Raising the Stakes",
    metaDescription:
      "Raul Bautista is GTA 6’s seasoned bank robber. Learn what Rockstar confirms about his personality, crew-building style and appetite for risky scores.",
    intro: [
      "Rockstar describes him as a seasoned bank robber with confidence, charm and cunning-someone constantly looking for talented people willing to take the risks that produce bigger rewards.",
    ],
    sections: [
      {
        heading: "Raul's confirmed profile",
        body: [
          "Raul is experienced rather than impulsively new to crime.",
          "That makes him a useful contrast with Jason and Lucia, whose story premise begins when an “easy score” goes wrong and pushes them into a much larger conspiracy.",
        ],
      },
      {
        heading: "Why Rockstar emphasizes risk",
        body: [
          "The most revealing part of Raul's profile is not that he robs banks. It is that his recklessness keeps increasing the stakes.",
          "Rockstar says his crew may eventually have to double down or walk away.",
          "That language suggests tension around how far professional criminals are willing to follow him.",
        ],
      },
      {
        heading: "Is Raul connected to Jason and Lucia?",
        body: [
          "Official promotional material places all of these characters inside the same GTA 6 world, but Rockstar has not published a complete relationship chart.",
          "Rockstar has not confirmed Raul as Jason's mentor, the final antagonist or a permanent heist leader.",
        ],
      },
      {
        heading: "Could Raul introduce heist missions?",
        body: [
          "His bank-robber identity makes that a reasonable possibility, but it remains an inference.",
          "Put simply, Raul gives the story a clear reason for bank-robbery missions or crews, but the exact mission structure is not known.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "Raul represents the professional, higher-risk end of GTA 6's criminal ecosystem. Where Cal is an eccentric friend and Boobie is rooted in nightlife, Raul is defined by scores, crews and escalating danger.",
          "See [all GTA 6 characters](/gta-6-characters) and our [GTA 6 gameplay hub](/gta-6-gameplay).",
        ],
      },
      {
        heading: "Primary source",
        body: ["Rockstar Games - Raul Bautista official profile."],
      },
      {
        heading: "Raul Bautista’s confirmed role",
        body: [
          "Rockstar describes Raul as a seasoned bank robber defined by confidence, charm and cunning. He looks for people willing to take high risks for high rewards, and Rockstar explicitly warns that his recklessness raises the stakes with every score.",
          "That establishes a professional-heist identity without needing to invent his exact number of missions or relationship to Jason and Lucia.",
        ],
      },
      {
        heading: "What we still don't know about Raul",
        body: [
          "Rockstar has not detailed Raul's crew, named heists, vehicles, weapons or safehouses, or whether he is a recurring planner or a temporary partner.",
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
        label: "Rockstar Games - Only in Leonida: People & Places",
        url: "https://www.rockstargames.com/VI/only-in-leonida",
      },
      {
        label: "PC Gamer - GTA 6 Characters",
        url: "https://www.pcgamer.com/games/action/grand-theft-auto/gta6-characters/",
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
        href: "/wiki/characters/lucia",
        label: "Lucia Caminos",
      },
    ],
  },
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
