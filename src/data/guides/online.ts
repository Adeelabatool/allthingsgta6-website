import type { SitePage } from "@/data/pages";

export const onlinePage: SitePage = {
  path: "/gta-6-online",
  status: "scheduled",
  publishAt: "2026-09-30T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Online: Is It Out, and When Could It Launch?",
  seoTitle: "GTA 6 Online: Is It Out, and When Could It Launch?",
  metaDescription:
    "GTA 6 Online isn't out and has no release date. See what Rockstar has said, where the December and 2027 rumours came from, and what you can play now.",
  primaryKeyword: "GTA 6 Online",
  quickAnswer:
    "GTA 6 Online isn't out, and Rockstar hasn't announced a name, date or price for one. GTA 6 is single-player only for now. Kotaku reported on December 9, 2026 that an online mode is unlikely before summer 2027.",
  showContents: true,
  intro: [
    "We checked this page on December 26, 2026. Dates you see elsewhere are predictions or rumours unless Rockstar has posted them.",
  ],
  sections: [
    {
      heading: "What we know right now",
      table: {
        head: ["Question", "Answer", "Status"],
        rows: [
          ["Is GTA 6 Online out?", "No", "Confirmed"],
          ["Is there a release date?", "No", "Confirmed"],
          ["Does GTA 6 have co-op?", "No", "Confirmed"],
          ["Is an online mode being made?", "Reported by several outlets", "Reported"],
          ["Could it come in 2027?", "Kotaku says summer at the earliest", "Reported"],
          ["Will it cost extra?", "Unknown", "Not announced"],
          ["Will GTA Online progress carry over?", "Unknown", "Not announced"],
        ],
      },
    },
    {
      heading: "Online rumours, checked",
      table: {
        head: ["Claim", "What happened"],
        rows: [
          [
            "It launches December 3, 2026",
            "Wrong. Fans copied the 14-day gap between GTA 5 and GTA Online. The day passed with no launch",
          ],
          ["A press release says March 2027", "Fake. It wasn't issued by Rockstar"],
          [
            "It launches in late December 2026",
            "No sign of it, and reporters called it inaccurate",
          ],
          [
            "It comes in 2027",
            "Possible. Bloomberg and Kotaku both point to 2027, but Rockstar hasn't confirmed it",
          ],
        ],
      },
      tip: "Real news will appear on the Rockstar Newswire first. If a date isn't there, treat it as a guess.",
      cta: {
        title: "Plenty to do while you wait",
        text: "91 story missions, 40 races and a long 100% list.",
        href: "/gta-6-100-percent",
        label: "Start the 100% checklist",
      },
    },
    {
      heading: "How long did older games take?",
      table: {
        head: ["Game", "Online mode arrived"],
        rows: [
          ["GTA 5", "About two weeks after launch"],
          ["Red Dead Redemption 2", "About a month later, as a beta"],
          ["GTA 6", "Not announced, more than five weeks after launch"],
        ],
      },
      body: [
        "GTA 6 has already passed both gaps, so the old pattern can't be used to predict a date.",
      ],
    },
    {
      heading: "What can you play online today?",
      list: [
        "GTA Online, inside GTA 5. Take-Two has said it plans to keep supporting it.",
        "A free month of GTA+, if you bought GTA 6 digitally before November 20, 2026. It can be claimed until March 31, 2027.",
        "GTA+ works with the current GTA Online. It isn't an early pass for GTA 6 Online.",
      ],
      cta: {
        title: "Not sure which game to play?",
        text: "GTA 5 still wins for online and PC. GTA 6 wins for story.",
        href: "/analysis/gta-6-vs-gta-5-comparison",
        label: "Compare them",
      },
    },
    {
      heading: "How to get ready",
      body: [
        "Nothing you do in the story is known to carry over, so don't grind for it. Finishing the story and learning the map will help whatever Rockstar releases.",
      ],
      cta: {
        title: "Learn the police system now",
        text: "It's the biggest change from GTA Online.",
        href: "/wiki/gangs/police-system",
        label: "How to lose the cops",
      },
    },
  ],
  faq: [
    {
      q: "Is GTA 6 multiplayer?",
      a: "Not at the moment. It has no online mode, co-op or split screen.",
    },
    {
      q: "Can two players play Jason and Lucia together?",
      a: "No. One player controls both and switches between them.",
    },
    {
      q: "Will GTA 5's GTA Online shut down?",
      a: "There's no announcement of that. Take-Two says it will keep supporting it.",
    },
    {
      q: "Does GTA+ give access to GTA 6 Online?",
      a: "No. There's no GTA 6 Online to access yet.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "GTA 6 is a single-player release with no announced online mode.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "The 2027 window, from Kotaku and Bloomberg as quoted by the listed sites.",
    },
    {
      kind: "speculation",
      usage: "None used. Rumours are listed as rumours.",
    },
  ],
  sources: [
    {
      label: "GAMES.GG - Every online date claim checked",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-online-release-date/",
    },
    {
      label: "Saffarazzi - Kotaku's summer 2027 report",
      url: "https://www.saffarazzi.com/games/gta-6-online-release-date/",
    },
    {
      label: "GTA VI Master - Bloomberg's 2027 report",
      url: "https://gtavimaster.io/guides/gta-6-online-release-date/",
    },
    {
      label: "Space4Games - Status on December 21",
      url: "https://space4games.com/en/games-en/gta-6-online-release-date-multiplayer-guide/",
    },
  ],
  related: [
    {
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
    },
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
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
    },
    {
      href: "/system-requirements",
      label: "GTA 6 on PC",
      desc: "What's official and what isn't",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Online",
    },
  ],
};
