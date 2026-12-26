import type { SitePage } from "@/data/pages";

export const releaseDatePage: SitePage = {
  path: "/gta-6-release-date",
  status: "scheduled",
  publishAt: "2026-08-31T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Release Date: When It Came Out and What's Next",
  seoTitle: "GTA 6 Release Date: Out Now, Delays and What's Next",
  metaDescription:
    "GTA 6 came out on November 19, 2026 on PS5 and Xbox Series X|S. See how the date moved, how the launch went, and the status of PC and online.",
  primaryKeyword: "GTA 6 release date",
  quickAnswer:
    "GTA 6 came out on Thursday, November 19, 2026, on PS5 and Xbox Series X|S. It unlocked at midnight local time. There's no release date for a PC version or an online mode.",
  showContents: true,
  intro: ["It was delayed twice before that. This page keeps the full timeline in one place."],
  sections: [
    {
      heading: "GTA 6 release details",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Release date", "November 19, 2026"],
          ["Consoles", "PS5, PS5 Pro, Xbox Series X and Series S"],
          ["PC", "Not announced"],
          ["Online mode", "Not announced"],
          ["US price", "$79.99 Standard, $99.99 Ultimate"],
          ["Download size", "Up to 212 GB"],
          ["Disc", "No. The box has a code"],
        ],
      },
      cta: {
        title: "Just bought it?",
        text: "Read the 10 things to know before you start.",
        href: "/gta-6-gameplay",
        label: "Beginner's guide",
      },
    },
    {
      heading: "How the release date changed",
      table: {
        head: ["When", "What happened"],
        rows: [
          ["December 2023", "Trailer 1 gives a 2025 window"],
          ["May 2025", "Rockstar delays it to May 26, 2026"],
          ["November 6, 2025", "Rockstar delays it again, to November 19, 2026"],
          ["June 25, 2026", "Pre-orders open"],
          ["October 15, 2026", "The Launch Trailer shows the final date"],
          ["November 10, 2026", "Digital pre-loading opens"],
          ["November 19, 2026", "GTA 6 launches on time"],
        ],
      },
      body: ["Rockstar said the extra time was for polish."],
    },
    {
      heading: "How big was the launch?",
      body: [
        "Take-Two reported $3.79 billion in first-day retail sales and called it the biggest launch in entertainment history. It also said 32.5 million copies were sold before release.",
      ],
      cta: {
        title: "See what everyone's playing",
        text: "All five chapters and where to save.",
        href: "/gta-6-missions",
        label: "Mission guide",
      },
    },
    {
      heading: "What's next for GTA 6?",
      table: {
        head: ["Release", "Status"],
        rows: [
          ["PC version", "Not announced. One report says early 2027"],
          ["Online mode", "Not announced. Kotaku reports summer 2027 at the earliest"],
          ["Switch 2 version", "Not announced"],
          ["Story add-ons", "Not announced"],
        ],
      },
      tip: "Follow the Rockstar Newswire for real dates. Shop listings and countdown sites are guesses.",
      cta: {
        title: "Waiting for online?",
        text: "Every rumour checked, including the fake press release.",
        href: "/gta-6-online",
        label: "GTA 6 Online status",
      },
    },
  ],
  faq: [
    {
      q: "Is GTA 6 out?",
      a: "Yes, since November 19, 2026, on PS5 and Xbox Series X|S.",
    },
    {
      q: "Why was GTA 6 delayed?",
      a: "Rockstar said it needed more time to reach the quality it wanted.",
    },
    {
      q: "When is GTA 6 coming to PC?",
      a: "There's no date. See [the PC page](/system-requirements).",
    },
    {
      q: "What time did GTA 6 release?",
      a: "Midnight local time in each region.",
    },
    {
      q: "When did GTA 5 come out?",
      a: "In September 2013, more than 13 years before GTA 6.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The November 19, 2026 release and its platforms, from Rockstar and Take-Two.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Launch time, sales figures and the reports about PC and online.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "Save Game Vault - Dates, delays and launch time",
      url: "https://savegamevault.com/games/grand-theft-auto-vi/",
    },
    {
      label: "GTA 6 Magazine - Timeline",
      url: "https://gta6-magazine.com/trailers/",
    },
    {
      label: "LibertyCity.net - Launch sales and PC",
      url: "https://libertycity.net/guides/gta-6/10789-gta-6-pc-release-date-system-requirements-ports-and-mods-everything-we-know.html",
    },
    {
      label: "Red Bull - Release guide",
      url: "https://www.redbull.com/us-en/gta-6-release-guide",
    },
    {
      label: "Techdaily - Launch copies and PC status",
      url: "https://techdaily.ai/blog/gta-6-pc/",
    },
  ],
  related: [
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
    },
    {
      href: "/system-requirements",
      label: "GTA 6 on PC",
      desc: "What's official and what isn't",
    },
    {
      href: "/gta-6-online",
      label: "GTA 6 Online",
      desc: "What Rockstar has and hasn't said",
    },
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
    },
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
    },
    {
      href: "/gta-6-trailers",
      label: "All GTA 6 trailers",
      desc: "Dates, lengths and songs",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Release Date",
    },
  ],
};
