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
      heading: "When did GTA 6 unlock in each region?",
      body: [
        "It unlocked at midnight local time on consoles, so there wasn't one worldwide moment. Players in New Zealand could start many hours before players in the US.",
        'That\'s why some players appeared to have the game "a day early" on November 18. They were simply in a different time zone. No edition had early access.',
      ],
    },
    {
      heading: "How long did fans wait?",
      table: {
        head: ["From", "To", "Gap"],
        rows: [
          ["GTA 5 (September 17, 2013)", "GTA 6 (November 19, 2026)", "13 years and 2 months"],
          ["Trailer 1 (December 4, 2023)", "GTA 6", "2 years and 11 months"],
          ["First planned date (May 26, 2026)", "GTA 6", "177 days late"],
          ["Launch Trailer (October 15, 2026)", "GTA 6", "35 days"],
        ],
      },
      after: [
        "GTA 5 came out five years after GTA IV. The wait for GTA 6 was more than twice as long.",
      ],
    },
    {
      heading: "Why was GTA 6 delayed twice?",
      body: [
        "Rockstar gave the same reason both times: it wanted more time to finish the game to the standard players expect.",
      ],
      table: {
        head: ["Delay", "From", "To", "Added time"],
        rows: [
          ["First", "2025", "May 26, 2026", "At least five months"],
          ["Second", "May 26, 2026", "November 19, 2026", "About six months"],
        ],
      },
      after: [
        "Rockstar has form here. GTA 5 and Red Dead Redemption 2 were both moved as well, and both sold very well. The November date also put GTA 6 on sale just before the holidays, the busiest time of the year for games.",
      ],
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
      heading: "Which platforms got GTA 6 on day one?",
      table: {
        head: ["Platform", "Day one", "Today"],
        rows: [
          ["PS5 and PS5 Pro", "Yes", "Yes"],
          ["Xbox Series X and Series S", "Yes", "Yes"],
          ["Xbox One, by streaming", "Yes", "Yes"],
          ["Samsung TVs, by streaming", "No", "Some models, since December 8"],
          ["PC", "No", "No"],
        ],
      },
    },
    {
      heading: "What has happened since launch?",
      table: {
        head: ["Date", "Event"],
        rows: [
          ["November 20, 2026", "Take-Two reports $3.79 billion in day-one sales"],
          ["November 23", "First update with public notes"],
          ["November 30", "The biggest update so far, with 117 fixes"],
          [
            "December 8",
            "Three broken story missions fixed. Xbox app on Samsung TVs adds the game",
          ],
          ["December 10", "Wins Game of the Year at The Game Awards"],
          ["December 11", "Justice's Original Score comes out"],
          ["December 21 to 23", "Take-Two files the SixM trademark"],
        ],
      },
      cta: {
        title: "Follow the latest",
        text: "Every story we've published, newest first.",
        href: "/news",
        label: "GTA 6 news",
      },
    },
    {
      heading: "Which updates should you install first?",
      body: [
        "If you bought the game after launch, you'll get the latest version automatically. If you play offline or from an old install, update before you start. The December 8 version fixes three missions that could stop your story.",
      ],
      table: {
        head: ["Update", "PS5 version", "Main fixes"],
        rows: [
          ["November 23", "1.002.002", "Crashes, phone calls and autosaves"],
          ["November 30", "1.003.000", "117 fixes across every chapter"],
          ["December 8", "1.003.001", "Fully Catered, Power Play and The Cartel Heist"],
        ],
      },
      cta: {
        title: "Read the full notes",
        text: "What was fixed, and what still isn't.",
        href: "/news/gta-6-patch-notes",
        label: "All updates",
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
    {
      heading: "Is it worth buying now or waiting?",
      table: {
        head: ["You are", "Our view"],
        rows: [
          ["Ready to play the story", "Buy now. The worst mission bugs have been fixed"],
          ["Only interested in online", "Wait. It hasn't been announced"],
          ["A PC player", "Wait, unless you're happy to buy a console"],
          ["Hoping for a discount", "No sale has been announced"],
        ],
      },
      cta: {
        title: "Pick the right edition",
        text: "Most people should buy Standard.",
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Compare editions",
      },
    },
    {
      heading: "How to be ready for the next big date",
      body: ["Whether it's online, PC or a story add-on, the pattern will be the same."],
      steps: [
        {
          title: "Rockstar posts the news first",
          text: "On its Newswire and YouTube channel.",
        },
        {
          title: "Stores open pages",
          text: "PlayStation, Xbox, or Steam and Epic for PC.",
        },
        {
          title: "Pre-loading opens",
          text: "For GTA 6 it started in the week or so before launch.",
        },
        {
          title: "It unlocks",
          text: "Usually at midnight or at one fixed time worldwide.",
        },
      ],
    },
    {
      heading: "Dates you can ignore",
      list: [
        'Any "leaked" online date with no link to Rockstar.',
        "PC dates taken from shop listings. Shops fill empty fields with a guess.",
        "Countdown timers for story add-ons. None has been announced.",
        "The March 2027 press release. It's fake.",
      ],
      after: [
        "We check each of these before we list it, and we'll add a date here only when Rockstar or Take-Two gives one.",
      ],
    },
    {
      heading: "GTA release dates, from first to latest",
      table: {
        head: ["Game", "Year"],
        rows: [
          ["Grand Theft Auto", "1997"],
          ["GTA 2", "1999"],
          ["GTA III", "2001"],
          ["GTA: Vice City", "2002"],
          ["GTA: San Andreas", "2004"],
          ["GTA IV", "2008"],
          ["GTA 5", "2013"],
          ["GTA 6", "2026"],
        ],
      },
      after: [
        "The gaps tell the story. Early games came one to three years apart. The last gap was 13 years, longer than the time between GTA III and GTA 5.",
      ],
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
    {
      q: "Is GTA 6 finished, or is more coming?",
      a: "The story is complete. Rockstar hasn't announced any add-ons.",
    },
    {
      q: "How many copies has GTA 6 sold?",
      a: "About 61.4 million by December 14, 2026, by one estimate. See [the sales page](/news/gta-6-sales).",
    },
    {
      q: "Is GTA 6 on Xbox One?",
      a: "Not as a download. You can stream it with Xbox Cloud Gaming.",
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
