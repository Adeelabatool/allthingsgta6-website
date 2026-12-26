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
  soundtrack,
  dualsense,
  {
    slug: "gta-6-extended-look-breakdown",
    title: "GTA 6 Extended Look Breakdown: 20+ Things Rockstar Just Revealed",
    summary:
      "Rockstar’s GTA 6 Extended Look is here. We break down the gameplay, characters, activities, combat, world details and confirmed launch information.",
    category: "trailer-news",
    date: "2026-08-29",
    status: "scheduled",
    publishAt: "2026-08-29T17:00:00Z",
    lastVerified: "2026-08-29",
    seoTitle: "GTA 6 Extended Look Breakdown: 20+ Things Rockstar Just Revealed",
    metaDescription:
      "Rockstar’s GTA 6 Extended Look is here. We break down the gameplay, characters, activities, combat, world details and confirmed launch information.",
    schemaType: "NewsArticle",
    intro: [
      "Rockstar Games has finally given players a much longer look at Grand Theft Auto VI. The August 27 Extended Look runs for just under 27 minutes and uses footage captured from the PlayStation 5 version of the game. More importantly, it moves GTA 6 discussion beyond trailer-frame speculation and gives us direct evidence of how Jason, Lucia, Vice City and the wider state of Leonida will actually feel in motion.",
      "The biggest takeaway is not one isolated feature. It is the density of the world. Rockstar shows story scenes, driving, police chases, combat, quiet apartment moments, sports, water activities and multiple slices of everyday life without presenting the game as a checklist of disconnected systems.",
    ],
    sections: [
      {
        heading: "The most important confirmed details",
        table: {
          head: ["Detail", "What we know"],
          rows: [
            ["Release date", "November 19, 2026"],
            ["Launch platforms", "PlayStation 5 and Xbox Series X|S"],
            ["Showcase runtime", "About 27 minutes"],
            ["Footage source", "Captured from the PS5 version"],
            ["Main protagonists", "Jason Duval and Lucia Caminos"],
            ["Setting", "Vice City and the wider state of Leonida"],
            ["Pre-load", "November 12 for digital pre-orders"],
          ],
        },
      },
      {
        heading: "1. Jason and Lucia remain the center of the story",
        body: [
          "The Extended Look spends substantial time on Jason and Lucia together rather than presenting them as two unrelated playable leads. Their relationship appears to shape both story scenes and criminal jobs. Rockstar's own character material describes Jason as a former Army serviceman who later worked for drug runners in the Leonida Keys, while Lucia is fresh out of the Leonida Penitentiary and determined to change her circumstances.",
          "That matters because GTA 6 appears to be built around a partnership rather than simply alternating between protagonists.",
        ],
      },
      {
        heading: "2. Character switching is visibly part of the game",
        body: [
          "The presentation shows the player moving between Jason and Lucia. The mechanic recalls GTA V, but the context is different: these two characters frequently operate in the same story thread. That could make switching feel more tactical during jobs, and the finished game works this way. See [how switching works](/gta-6-gameplay).",
        ],
      },
      {
        heading: "3. Combat looks heavier and more deliberate",
        body: [
          "Shootouts shown in the footage feature cover, close-range encounters and weapon handling that looks more grounded than GTA V. We can say the footage shows an updated combat presentation; we should not yet claim every rumored inventory or weapon-carry limitation as confirmed.",
        ],
      },
      {
        heading: "4. Police pursuits are more prominent",
        body: [
          "Multiple police sequences appear in the showcase, including road chases and armed confrontations. The footage supports the idea that wanted-level encounters remain central to the GTA formula. A six-star display has also been reported from the showcase, but until Rockstar documents the full wanted system, details about escalation rules should remain labeled as observed rather than fully explained.",
        ],
      },
      {
        heading: "5. Vice City is only part of the world",
        body: [
          "Rockstar continues to frame GTA 6 as a game set across Leonida, not just Vice City. Official location material has already identified areas including the Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park.",
          "The Extended Look reinforces that wider-state approach with highways, waterways, neighborhoods and rural-looking spaces.",
        ],
      },
      {
        heading: "6. Activities extend beyond missions",
        body: [
          "The footage includes sequences involving basketball, kayaking, exercise, racing and other leisure activities. Some are clearly presented as player-controlled moments, while others are visible as world interactions. We are keeping those categories separate until Rockstar publishes a complete activity list.",
        ],
      },
      {
        heading: "7. Water may matter more than it did in GTA V",
        body: [
          "Boats, coastal spaces and underwater activity appear repeatedly across GTA 6's official media. The Extended Look includes scuba-diving imagery, strengthening the case that Leonida's coastline and waterways are a meaningful part of exploration rather than scenery.",
        ],
      },
      {
        heading: "8. Interiors appear to be a major part of world density",
        body: [
          "Apartments, stores, nightlife spaces and criminal locations appear throughout the presentation. It would be premature to claim that “most buildings are enterable,” a popular rumor with no official confirmation, but Rockstar is clearly showing more interior variety than a simple city backdrop.",
        ],
      },
      {
        heading: "9. The world is designed around social behavior",
        body: [
          "From nightlife and street activity to phones, parties and public spaces, GTA 6 continues the social-media-heavy satire introduced in Trailer 1. The Extended Look makes that feel less like a trailer gimmick and more like part of Leonida's everyday atmosphere.",
        ],
      },
      {
        heading: "What Rockstar still has not fully explained",
        body: [
          "Several major questions remain open: the exact map boundaries, PC release timing, PC system requirements, [the final GTA Online plan for GTA 6](/gta-6-online), detailed performance modes, full mission structure and the complete vehicle and weapon rosters.",
          "That distinction matters. The Extended Look gives us much more evidence, but it does not turn every pre-release rumor into fact.",
        ],
      },
      {
        heading: "Bottom line",
        body: [
          "The Extended Look is the most useful GTA 6 source released so far because it shows the game functioning as a world rather than as a montage of cinematic reveals. GTA 6 still looks unmistakably like Grand Theft Auto, but the new footage suggests Rockstar is pushing hardest on environmental density, character interaction and the number of believable things happening between major missions.",
          "For continuously updated information, see our [GTA 6 release date](/gta-6-release-date), [GTA 6 map](/gta-6-map), [characters](/gta-6-characters), [vehicles](/gta-6-vehicles) and [weapons](/gta-6-weapons) hubs.",
        ],
      },
      {
        heading: "What the Extended Look actually is",
        body: [
          "Rockstar describes the August 27 presentation as an “Extended Look” and says it was captured entirely from in-game footage on PlayStation 5. That wording matters. It lets us treat the environments, interfaces and playable-looking sequences as first-party evidence, while still avoiding the assumption that every cinematic cut is direct player control. The presentation runs roughly 26 minutes and 48 seconds on Rockstar’s page, making it far more substantial than Trailer 1 or Trailer 2.",
          "A useful breakdown should therefore classify each observation. “Confirmed” means Rockstar names or states it. “Observed” means the footage clearly shows it. “Reported” means an outlet or invited preview provides additional context. “Speculation” means an interpretation that is plausible but not established. This hierarchy is more useful than a single list of “20 things confirmed,” because readers can see how strong the evidence really is.",
        ],
      },
      {
        heading: "Scene structure and why it matters",
        body: [
          "The strongest competing scene-by-scene database currently divides the showcase into 14 scenes and 183 individual shots. Rather than reproduce that catalog, the better editorial approach is to use scene structure to answer user questions: what does the opening raid tell us about combat, what does apartment life tell us about downtime, what do robbery sequences show about planning, and what does the police chase reveal about pursuit systems?",
          "The video repeatedly alternates between high-intensity crime and low-intensity everyday moments. That contrast is an important design signal. GTA VI is not being marketed only as a larger action sandbox. Rockstar is emphasizing domestic space, nightlife, leisure, travel and social behavior alongside robberies and gunfights. That broadens the search opportunities for dedicated pages on activities, properties, businesses, customization and world simulation.",
        ],
      },
      {
        heading: "Character switching and partnership gameplay",
        body: [
          "The Extended Look visibly reinforces Jason and Lucia as a two-protagonist system. Scenes show them operating together and separately, and contemporary breakdowns report switching behavior reminiscent of GTA V. The key editorial distinction is that the existence of two playable leads is established, while the exact rules for free-roam switching, mission restrictions and cooldowns are not fully documented by Rockstar.",
          "Put plainly: GTA VI has two central playable protagonists, Jason Duval and Lucia Caminos. The Extended Look shows both participating in robberies, driving and combat. It does not yet provide a complete official rulebook for when the player can switch between them.",
        ],
      },
      {
        heading: "Combat, weapons and tactical behavior",
        body: [
          "The presentation shows more than generic shooting. PC Gamer’s breakdown notes a visible reticle, body-part targeting in some sequences, contextual crime choices and a separate item-management feel that recalls Red Dead Redemption 2. TechRadar also highlights a visible weapon wheel and in-car combat during the major police pursuit. These are strong observations, but they should be described as mechanics shown in the footage rather than a final exhaustive combat system.",
          "This is where our weapons hub goes further than a list of gun names: each weapon carries its source, where it appeared, and a confidence label. The Extended Look is cited there as a new evidence source without turning a visual identification into an official name.",
        ],
      },
      {
        heading: "Police, descriptions and escape systems",
        body: [
          "One of the most useful gameplay observations is that police response appears to track more than a simple star count. PC Gamer reports that authorities can receive descriptions of the protagonists, their clothing, vehicle and whether they are together. The footage also shows a large pursuit with road chaos and in-car shooting. TechRadar observed a six-star wanted display during the presentation.",
          "This should not be inflated into a claim that every disguise, witness and recognition rule is fully known. The stronger page explains the layers we can see: wanted escalation, descriptive information, vehicle identification, pursuit pressure and the apparent return of six stars. A later Rockstar manual or gameplay page could confirm the exact rules.",
        ],
      },
      {
        heading: "Activities and the open world",
        body: [
          "The Extended Look shows or strongly suggests a broader activity layer than the first two trailers alone. Contemporary coverage identifies basketball, scuba diving, boating, kayaking and other leisure sequences, while the footage itself presents nightlife, driving, domestic scenes and outdoor exploration. The right editorial move is to tag each activity as “shown as playable,” “shown in a gameplay montage,” or “present in the world but interaction not yet confirmed.”",
          "That distinction prevents a common GTA coverage problem: a background object appears in a trailer and immediately becomes “confirmed gameplay.” AllThingsGTA6 can earn trust by being the site that says exactly what the evidence supports.",
        ],
      },
      {
        heading: "The most important unanswered questions after the reveal",
        body: [
          "The showcase answers many high-level questions but leaves major systems open: the complete economy, property ownership rules, the exact weapon inventory model, full wanted-system logic, the final map boundary, mission structure flexibility, online plans and PC timing. Those unknowns are not weaknesses in the article. They are update hooks.",
          "A strong evergreen version should end with a dated “still not confirmed” block. When Rockstar answers one of those questions, update the canonical hub and link the change from the monthly news page. That turns freshness into a site architecture feature rather than a scramble to publish another thin post.",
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
        label: "Rockstar Games - Grand Theft Auto VI",
        url: "https://www.rockstargames.com/VI",
      },
      {
        label: "PC Gamer - GTA 6 Gameplay Reveal Breakdown",
        url: "https://www.pcgamer.com/games/grand-theft-auto/gta-6-gameplay-reveal-details-breakdown/",
      },
      {
        label: "GTA 6 Database / Tracker - Extended Look Scene-by-Scene Breakdown",
        url: "https://tracker.gg/gta6/trailers/netflix-extended-look/",
      },
      {
        label: "TechRadar - GTA 6 Extended Look Live Breakdown",
        url: "https://www.techradar.com/news/live/grand-theft-auto-6-extended-look-on-netflix-live",
      },
      {
        label: "WIRED - Takeaways From the GTA VI Extended Look",
        needsReview: true,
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
        href: "/gta-6-vehicles",
        label: "GTA 6 Vehicles",
      },
      {
        type: "pillar",
        href: "/gta-6-weapons",
        label: "GTA 6 Weapons",
      },
      {
        type: "pillar",
        href: "/wiki/gangs/police-system",
        label: "Police and Wanted System",
      },
    ],
  },
  {
    slug: "gta-6-news-august-2026",
    title: "GTA 6 News: Everything That Changed in August 2026",
    summary:
      "Catch up on every major GTA 6 development from August 2026, including the Extended Look, PS5 footage, pre-order updates and new gameplay details.",
    category: "rockstar-updates",
    date: "2026-08-30",
    status: "scheduled",
    publishAt: "2026-08-30T13:00:00Z",
    lastVerified: "2026-08-30",
    seoTitle: "GTA 6 News: Everything That Changed in August 2026",
    metaDescription:
      "Catch up on every major GTA 6 development from August 2026, including the Extended Look, PS5 footage, pre-order updates and new gameplay details.",
    schemaType: "NewsArticle",
    intro: [
      "Published: August 29, 2026",
      "Coverage window: August 1-29, 2026",
      "August became the most important GTA 6 month since pre-orders opened. Rockstar announced and then released Grand Theft Auto VI: An Extended Look, giving players almost 27 minutes of new footage and a much clearer view of how Jason and Lucia move through Vice City and Leonida.",
      "If you have not followed every update, these are the developments that materially changed what we know.",
    ],
    sections: [
      {
        heading: "August 6: Rockstar announces an Extended Look",
        body: [
          "Rockstar confirmed that a longer GTA 6 presentation would premiere on Netflix on August 27 before becoming available more widely. That was notable on its own: GTA reveals are normally distributed directly through Rockstar and YouTube, while this one was positioned as a limited streaming event.",
          "The announcement also reinforced the November 19, 2026 release date.",
        ],
      },
      {
        heading: "August 17: PS5 promotion puts GTA 6 back in the spotlight",
        body: [
          "Sony's PS5 marketing campaign included GTA 6 footage, reinforcing the close promotional relationship around the PlayStation version. The official PlayStation Store lists GTA 6 as PS5 Pro Enhanced and confirms DualSense vibration and trigger-effect support.",
          "That does not mean GTA 6 is a PlayStation exclusive. The game is also confirmed for Xbox Series X|S.",
        ],
      },
      {
        heading: "August 27: the Extended Look premieres",
        body: [
          "This was the month's defining event. The showcase ran for roughly 27 minutes and was captured from the PS5 version.",
          "It included:",
          "extended scenes with Jason and Lucia;",
          "driving and police pursuits;",
          "gunfights and close-range combat;",
          "character switching;",
          "nightlife and apartment scenes;",
          "water activities;",
          "racing and sports imagery;",
          "a broader look at Vice City and Leonida.",
          "Unlike Trailer 1, which was primarily a tone-setter, the Extended Look provides enough uninterrupted game footage to begin separating actual mechanics from years of rumor.",
        ],
      },
      {
        heading: "August 28-29: analysis shifts from “what is GTA 6?” to “how will it play?”",
        body: [
          "The gaming press immediately focused on world density, character movement, combat and console performance. PC Gamer, TechRadar, The Verge and other outlets published detailed breakdowns within hours.",
          "One especially important technical point is that the footage was captured on a base PS5. That gives players a real reference for the visual quality Rockstar is targeting on existing console hardware.",
          "Performance-mode discussion is still developing, so we are not treating every frame-rate claim circulating online as a permanent launch specification.",
        ],
      },
      {
        heading: "Release information did not change",
        body: [
          "Despite another wave of online discussion, Rockstar's official release date remains November 19, 2026 for PlayStation 5 and Xbox Series X|S.",
          "Pre-orders are already live. The Standard Edition is $79.99 in the US and the Ultimate Edition is $99.99. Digital pre-orders can begin pre-loading on November 12.",
          "A PC version still has not been announced.",
        ],
      },
      {
        heading: "The most important content updates for fans",
        body: [
          "If you only read five pages after the August reveal, make them these:",
          "[GTA 6 Extended Look breakdown](/news/gta-6-extended-look-breakdown)",
          "GTA 6 release date",
          "GTA 6 map",
          "GTA 6 characters",
          "[GTA 6 gameplay](/gta-6-gameplay)",
          "Those pages will be updated as Rockstar publishes more official material.",
        ],
      },
      {
        heading: "What to watch next",
        body: [
          "The remaining pre-release questions are now narrower and more useful: final performance modes, exact map detail, a complete mission/gameplay explanation, [GTA Online's relationship to GTA 6](/gta-6-online) and whether Rockstar will announce a PC version before or after the console launch.",
          "The site will treat those as open questions until Rockstar or Take-Two provides verifiable information.",
        ],
      },
      {
        heading: "The August 2026 timeline",
        body: [
          "August became the most important GTA VI information month since pre-orders opened. Rockstar promoted the Extended Look, released the long-form in-game presentation on August 27, and the gaming press rapidly published mechanic-by-mechanic analysis. The official release date remained November 19, 2026, and Take-Two continued to reaffirm the schedule in investor-facing communication.",
          "Events below are ordered by date rather than by how much attention they attracted. That makes it easy to tell an official Rockstar release from a Take-Two corporate statement, a media preview, a leak, or a community interpretation.",
        ],
      },
      {
        heading: "What changed on the site because of the Extended Look",
        body: [
          "The reveal materially affects at least six evergreen hubs: gameplay, police/wanted system, activities, weapons, vehicles and trailers. It also adds context to character and map pages because we now have longer in-game sequences showing Jason, Lucia and Leonida in motion.",
          "The monthly roundup should therefore link to updated evergreen pages rather than trying to duplicate every detail. News captures the event; evergreen hubs capture durable knowledge.",
        ],
      },
      {
        heading: "Leaks versus official information",
        body: [
          "August also produced widely circulated unofficial footage and map claims. Even when leaked material looks authentic, it can represent an unfinished build and can be altered or removed. We note that such reporting exists when it is genuinely newsworthy, do not host unauthorised media, and keep leaked claims out of the confirmed tables entirely.",
          "This separation is particularly important now that official footage is abundant. There is less reason to use uncertain leaks to answer questions that Rockstar has already addressed directly.",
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
        label: "Rockstar Games Newswire - Pre-Order Grand Theft Auto VI on June 25",
        url: "https://www.rockstargames.com/newswire/article/5171972o3ak5oa/pre-order-grand-theft-auto-vi-on-june-25",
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
        type: "pillar",
        href: "/gta-6-release-date",
        label: "GTA 6 Release Date",
      },
      {
        type: "pillar",
        href: "/gta-6-trailers",
        label: "GTA 6 Trailers",
      },
      {
        type: "pillar",
        href: "/gta-6-gameplay",
        label: "GTA 6 Gameplay",
      },
    ],
  },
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
