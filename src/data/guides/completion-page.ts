import type { SitePage } from "@/data/pages";

export const completionPage: SitePage = {
  path: "/gta-6-100-percent",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 100% Checklist: Track All 35 Requirements",
  seoTitle: "GTA 6 100% Checklist: Track All 35 Requirements",
  metaDescription:
    "A free GTA 6 100% checklist you can tick off as you play. See all 35 requirements, what you can skip, what's missable, and the quickest order.",
  primaryKeyword: "GTA 6 100% completion",
  quickAnswer:
    "GTA 6's 100% checklist has 35 requirements: 12 for story and tasks, 20 for exploration and activities, and 3 for discovery. Nothing on it is missable. It only appears in the game after the story, but earlier progress counts.",
  showContents: true,
  intro: [
    "Tick items below as you finish them. The in-game list is under Progress, then Stats, once you complete the story.",
  ],
  sections: [
    {
      heading: "Your 100% checklist",
      widget: "completion",
    },
    {
      heading: "What you can skip",
      body: [
        "You don't need every collectible. These are the ones with the most room to spare. For locations, see [all activities](/gta-6-activities).",
      ],
      table: {
        head: ["Item", "Needed", "In the game", "You can skip"],
        rows: [
          ["Stunts", "300", "397", "97"],
          ["Base vehicles scanned", "200", "277", "77"],
          ["Stick-ups", "50", "91", "41"],
          ["Cocaine flamingos", "100", "125", "25"],
          ["Standard weapons", "50", "66", "16"],
          ["Races won", "30", "40", "10"],
          ["Challenges", "70", "80", "10"],
          ["Basketball hoops", "90", "100", "10"],
        ],
      },
    },
    {
      heading: "What you can't skip",
      body: ["These need the full set, so don't leave them until the end:"],
      list: [
        "39 gang hideouts",
        "22 bank jobs, 7 payday loan jobs and 8 vaults",
        "42 shooting range gold medals",
        "42 drone time trials",
        "33 underwater discoveries",
        "15 of Bret's Target Decks",
      ],
      cta: {
        title: "Start with the gangs",
        text: "All 39 hideouts count, and they pay while you clear them.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "Find the hideouts",
      },
    },
    {
      heading: "A sensible order",
      body: ["This is our suggestion, based on what overlaps. It isn't an official route."],
      steps: [
        {
          title: "During the story",
          text: "Scan vehicles, sell loot to fences and clear hideouts as you pass them. All of it counts early.",
        },
        {
          title: "After Chapter 3",
          text: "Do jewelry, payday loan and bank jobs. They also build your fencing totals.",
        },
        {
          title: "After the story",
          text: "Finish the vaults, then the shooting range and drone medals.",
        },
        {
          title: "One area at a time",
          text: "Collect flamingos, stunts, hoops and scans together, county by county, so you don't cross the map again.",
        },
        {
          title: "Last",
          text: "Optional tasks and challenges. Many finish by themselves by this point.",
        },
      ],
      cta: {
        title: "Plan it by area",
        text: "See every town in each county before you set off.",
        href: "/gta-6-locations",
        label: "Browse the towns",
      },
    },
    {
      heading: "How long does each part take to finish?",
      body: [
        "We can't give tested times. But these are the ones that need the most travel, so plan them well.",
      ],
      table: {
        head: ["Requirement", "Why it's slow"],
        rows: [
          ["Stunts", "397 spots, all over the map"],
          ["Vehicles to scan", "You have to find 200 different models"],
          ["Drone trials", "There are 42 to finish, and you can't skip any"],
          ["Flamingos", "Small targets in 125 places"],
          ["Hideouts", "39 fights, and one missed item means it doesn't count"],
        ],
      },
    },
    {
      heading: "Requirements that finish themselves",
      body: ["Don't chase these. Normal play covers most of them."],
      list: [
        "Selling $200,000 of vehicles, once you sell to Randy.",
        "Selling $250,000 of marked bills, once you rob banks and vaults.",
        "Finding 50 weapons, if you pick up what enemies drop.",
        "Scanning vehicles, if you use the WAiNK app whenever you see something new.",
      ],
    },
    {
      heading: "If an item won't tick off",
      steps: [
        {
          title: "Hideouts: look for what you missed",
          text: "It only counts when you take every key valuable, including the safe, the special gun and the car.",
        },
        {
          title: "Hoops: move to a new one",
          text: "A second basket at the same hoop doesn't count.",
        },
        {
          title: "Hunting: switch to Jason",
          text: "Bret only works with him.",
        },
        {
          title: "Pool: find a new opponent",
          text: "You need five different people, not five wins.",
        },
        {
          title: "Still stuck? Update the game",
          text: "Install the latest version, then check the list again.",
        },
      ],
      cta: {
        title: "Find every hideout",
        text: "Locations and safe codes for all 39.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "Hideout list",
      },
    },
    {
      heading: "Trophies you can get along the way",
      table: {
        head: ["Trophy", "How"],
        rows: [
          ["Master of None", "Try nine kinds of activity"],
          ["Baited My Tackle", "Finish Cal's first fishing challenge"],
          ["Pest Control", "Rob one hideout from each of the nine groups"],
          ["Little Boxes", "Buy all eight garages"],
          ["A Long Road", "Finish the 100% checklist"],
        ],
      },
      tip: "Pest Control only needs nine hideouts, so you can get it long before you clear all 39.",
    },
    {
      heading: "Is anything missable?",
      body: [
        "Not for 100%. PowerPyx and GTABase both say everything can be finished in free roam after the story.",
        "One thing to watch: the meditation spot at Jason's first house is reported as Chapter 1 only. You need 15 of 18, so missing it is fine for the checklist, but a separate trophy may need all of them.",
      ],
      tip: "Cheats turn off trophies and saving for the session. Don't use them while you're working toward 100%.",
    },
    {
      heading: "Should you go for 100% at all?",
      body: [
        "Do it if you like exploring and don't mind repeating things. The trophy is the only reward we could confirm, so don't do it for a prize.",
        "A good middle way is to do the parts that pay. Hideouts, bank jobs, vaults and selling loot are all on the list, and they make you rich while you tick them off.",
      ],
    },
    {
      heading: "What do you get for 100%?",
      body: [
        "A gold trophy or achievement called A Long Road. See [all 55 trophies](/gta-6-trophies). You need it for the platinum on PS5. No guide we checked describes an in-game reward.",
        "Expect about 100 hours after the story by one estimate, and more if you don't follow a map.",
      ],
      cta: {
        title: "Still in the story?",
        text: "See how much is left and where to save.",
        href: "/gta-6-missions",
        label: "Mission guide",
      },
    },
  ],
  faq: [
    {
      q: "How many requirements are there for 100% in GTA 6?",
      a: "35.",
    },
    {
      q: "Do you need every collectible?",
      a: "No. You need 15 of 18 card sets, 100 of 125 flamingos and 300 of 397 stunts, for example.",
    },
    {
      q: "Where is the 100% checklist in the game?",
      a: "In the pause menu under Progress, Stats, 100% Completion. It's hidden until you finish the story.",
    },
    {
      q: "Does this checklist sync with my game?",
      a: "No. You tick it yourself, and it's saved only in the browser you're using.",
    },
    {
      q: "How long does 100% take?",
      a: "Estimates run from about 100 to more than 200 hours in total.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published the list outside the game.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Requirements and totals, from guides that copy the in-game checklist.",
    },
    {
      kind: "speculation",
      usage: "None used. The suggested order is our own.",
    },
  ],
  sources: [
    {
      label: "SixShore - All 35 requirements",
      url: "https://sixshore.com/gta-6/guides/100-percent-completion/",
    },
    {
      label: "PowerPyx - 100% completion checklist",
      url: "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/",
    },
    {
      label: "GTABase - 100% completion guide",
      url: "https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist",
    },
    {
      label: "Red Bull - 100% checklist",
      url: "https://www.redbull.com/us-en/gta-6-100-percent-checklist",
    },
    {
      label: "Meta Forge - Hideouts and restocks",
      url: "https://metaforge.app/gta-6/gta-6-gang-hideouts-locations",
    },
  ],
  related: [
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "Gangs and hideouts",
      desc: "All 39 are required",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and chapters",
      desc: "What opens when",
    },
    {
      href: "/gta-6-vehicles",
      label: "Vehicles",
      desc: "You need 200 scans",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons",
      desc: "You need 50 of 66",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "Hit the fencing totals faster",
    },
    {
      href: "/gta-6-map",
      label: "GTA 6 map",
      desc: "Plan a route by county",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 100% Checklist",
    },
  ],
};
