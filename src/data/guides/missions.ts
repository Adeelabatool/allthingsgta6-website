import type { SitePage } from "@/data/pages";

export const missionsPage: SitePage = {
  path: "/gta-6-missions",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Missions: Chapters, Length and Points of No Return",
  seoTitle: "GTA 6 Missions, Chapters and Points of No Return",
  metaDescription:
    "GTA 6 has five chapters and 91 story missions. See what each chapter unlocks, how long it takes, and the exact mission to stop before so you lose nothing.",
  primaryKeyword: "GTA 6 missions",
  quickAnswer:
    "GTA 6 has five chapters and 91 required story missions, and takes most people 50 to 65 hours. Every chapter has a point of no return. The first is Tourist Trap in Chapter 1, which wipes most of your cash.",
  showContents: true,
  intro: [
    "This page names missions but doesn't explain the plot. Missions can't be replayed, so the warnings here matter more than in older GTA games.",
  ],
  sections: [
    {
      heading: "Points of no return in every chapter",
      body: ["Make a separate manual save before each of these missions."],
      table: {
        head: ["Chapter", "Stop before", "What happens", "Do this first"],
        rows: [
          [
            "1",
            "Tourist Trap",
            "You leave the Keys and lose most of your cash",
            "Move cash into Family Savings, then spend the rest on guns",
          ],
          [
            "2",
            "Checking Out",
            "You leave your Port Gellhorn base",
            "Finish optional jobs such as Thrillbillies",
          ],
          [
            "3",
            "The Cartel Heist",
            "The chapter ends",
            "Choose Hang Out if you still have things to do",
          ],
          [
            "4",
            "Sunset",
            "Your bank accounts are frozen right after",
            "Spend or move money you'll need",
          ],
          [
            "5",
            "Protective Custody",
            "The final missions begin",
            "Only choose Proceed when you're ready to finish",
          ],
        ],
      },
      tip: "Nothing you need for 100% is lost for good. After the story, you can go back to free roam and finish it.",
      cta: {
        title: "About to finish Chapter 1?",
        text: "Move your money the right way first, or you lose most of it.",
        href: "/gta-6-money",
        label: "Protect your cash",
      },
    },
    {
      heading: "All five chapters at a glance",
      table: {
        head: ["Chapter", "Name", "Missions", "Area", "What it unlocks"],
        rows: [
          ["1", "Just Like Paradise", "22", "Leonida Keys", "Bank account and Family Savings"],
          [
            "2",
            "Paradise Lost",
            "11",
            "Port Gellhorn",
            "Switching leads, selling cars, garages, hunting",
          ],
          ["3", "TADM", "26", "Vice City", "Jewelry stores, small banks, ATM jobs"],
          ["4", "Vice City, Baby", "25", "Vice City", "Bank vaults, through an optional job"],
          ["5", "Top of the World, Ma", "7", "Vice City and Leonida", "The ending"],
        ],
      },
      cta: {
        title: "Not sure where each area is?",
        text: "See the five counties and what's in each town.",
        href: "/gta-6-locations",
        label: "Browse the towns",
      },
    },
    {
      heading: "First and last mission of each chapter",
      body: ["Mission names only. Skip this table if you want no hints at all."],
      table: {
        head: ["Chapter", "First mission", "Last mission"],
        rows: [
          ["1", "Prologue", "Discharge Time"],
          ["2", "What's in the Bag?", "Checking Out"],
          ["3", "Welcome to Vice City", "The Cartel Heist"],
          ["4", "Ocean Beach", "Starting from Zero"],
          ["5", "Bird in the Hand", "The End of the Road"],
        ],
      },
    },
    {
      heading: "Chapter 1 mission list, in order",
      body: ["These are names only, with no plot details."],
      table: {
        head: ["Missions 1 to 11", "Missions 12 to 22"],
        rows: [
          ["Prologue", "Buck Me"],
          ["Gone Fishing", "Clean Up After Donnie"],
          ["Gear Up", "Down to Earth"],
          ["Just a Scratch", "Clear Skies"],
          ["Lab Fees", "Day Release"],
          ["Unwanted Attention", "Swamped"],
          ["Pipework", "Don Gone"],
          ["Hey Arnold!", "Recalibration"],
          ["Island Dreams", "Tourist Trap"],
          ["Feng Shui", "Home Sweet Home"],
          ["Coming Home", "Discharge Time"],
        ],
      },
      tip: "A few early missions can come in a different order, such as Pipework before Unwanted Attention. That's normal.",
    },
    {
      heading: "Three missions that unlock the most",
      after: [
        "If you feel poor or stuck, check whether you've done these. Most of the game's money and freedom sits behind them.",
      ],
      table: {
        head: ["Mission", "Chapter", "What you get"],
        rows: [
          ["Buck Me", "1", "A bank account, ATMs and Family Savings"],
          ["Daily Driver", "2", "A free garage, and the app to buy more"],
          ["Coffee Break", "2", "Switching between Jason and Lucia"],
          ["Credit Check", "3", "Small banks, payday loan stores and the Dye Pack Jammer"],
        ],
      },
      cta: {
        title: "Turn unlocks into cash",
        text: "The best job to do after each one.",
        href: "/gta-6-money",
        label: "Money guide",
      },
    },
    {
      heading: "How long is GTA 6?",
      table: {
        head: ["How you play", "Time reported"],
        rows: [
          ["Story only", "50 to 65 hours"],
          ["Story and side content", "70 to 100 hours"],
          ["100% checklist", "100 to 200 hours or more"],
        ],
      },
      body: [
        "These are ranges from several guides, and they disagree most about 100%. Your pace, and whether you follow a collectibles map, will change it a lot.",
      ],
    },
    {
      heading: "Why mission counts differ: 91, 95 or 109",
      table: {
        head: ["Number", "What it includes"],
        rows: [
          ["91", "Required story missions. The most common answer"],
          ["92", "One guide counts 26 missions in Chapter 4 instead of 25"],
          ["93 to 96", "Adds optional missions tied to the main characters"],
          ["108 or 109", "Another way of splitting the story, used by GTABase"],
        ],
      },
      tip: "If your count is higher than a friend's, you've probably both played the same story.",
    },
    {
      heading: "What to finish before you leave each chapter",
      body: [
        "Free roam comes back after the story, but these are easier or more useful while the chapter is open.",
      ],
      list: [
        "Chapter 1: reach $5,000 in Family Savings, buy guns, and start the treasure dives.",
        "Chapter 2: sell cars to Moses, buy a garage if you want to keep one, and do the optional Thrillbillies job.",
        "Chapter 3: finish Credit Check and Yasmani's jewelry jobs, so you have the Dye Pack Jammer and a good buyer.",
        "Chapter 4: do the optional vault job, then build up Family Savings before Sunset.",
      ],
    },
    {
      heading: "How to save safely around missions",
      after: [
        "Chapter 5 is different. Its first missions run one after another with no free time between them. Finish the things you care about before the end of Chapter 4.",
      ],
      steps: [
        {
          title: "Finish one mission fully",
          text: "Autosave is reported to run at the end of a mission, not in the middle.",
        },
        {
          title: "Make a manual save",
          text: "Use Pause, Game, Save Game. You have 15 slots.",
        },
        {
          title: "Keep one save per chapter",
          text: "Don't overwrite the one from the start of each chapter.",
        },
        {
          title: "Never quit halfway",
          text: "You'd have to play the whole mission again.",
        },
      ],
    },
    {
      heading: "What if a mission is stuck?",
      body: [
        "Update the game first. Rockstar fixed blocked missions in every chapter on November 30, and three more on December 8.",
        "Then load a save from before the mission. A fix often can't repair a mission that's already broken in your save.",
      ],
      cta: {
        title: "Check the fixed missions",
        text: "Every update, and what it repaired.",
        href: "/news/gta-6-patch-notes",
        label: "Update history",
      },
    },
    {
      heading: "Optional missions you shouldn't skip",
      steps: [
        {
          title: "Thrillbillies (Chapter 2)",
          text: "Extra job around the mud club. Do it before Checking Out.",
        },
        {
          title: "That's Where the Money Is... (end of Chapter 4)",
          text: "Yasmani's job opens [bank vaults](/gta-6-bank-vaults), the best-paid robberies in the game.",
        },
        {
          title: "Island Dreams (Chapter 1)",
          text: "Starts Kenton's [treasure dives](/gta-6-activities). You need five of his seven sets for 100%.",
        },
      ],
      cta: {
        title: "Going for 100%?",
        text: "Tick off all 35 requirements as you go.",
        href: "/gta-6-100-percent",
        label: "Open the checklist",
      },
    },
  ],
  faq: [
    {
      q: "How many missions are in GTA 6?",
      a: "91 required story missions. Lists that add optional missions reach 95 or more.",
    },
    {
      q: "How many chapters are in GTA 6?",
      a: "Five.",
    },
    {
      q: "Can you replay missions in GTA 6?",
      a: "No. Keep manual saves in separate slots if you want to see something again.",
    },
    {
      q: "Can you keep playing after the ending?",
      a: "Yes. Free roam opens after the story, and the 100% checklist appears then.",
    },
    {
      q: "Which chapter is the longest?",
      a: "Chapter 3 has the most required missions, with 26. One guide says Chapter 4 takes the most hours.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published a mission list or a story length.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Mission counts, chapter names, unlocks and times, from launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Where guides disagree, we show each number.",
    },
  ],
  sources: [
    {
      label: "GTA Playbook - Chapters and points of no return",
      url: "https://gtaplaybook.com/gta6/chapters/",
    },
    {
      label: "Red Bull - Complete mission list",
      url: "https://www.redbull.com/us-en/gta-6-complete-mission-list",
    },
    {
      label: "GTAMI - Missions by chapter and length",
      url: "https://gtami.com/en/guides/missions/",
    },
    {
      label: "Ninth Sky Games - How long is GTA 6?",
      url: "https://ninthskygames.com/en/gta6/guides/how-long-to-beat",
    },
    {
      label: "SixShore - 100% requirements",
      url: "https://sixshore.com/gta-6/guides/100-percent-completion/",
    },
    {
      label: "Leonida Hub - Save slots and first hours",
      url: "https://leonidahub.org/en/news/gta-6-beginner-s-guide-10-things-to-do-in-your-first-hour-how-not-to-lose-money-and-what-each-chapter-unlocks",
    },
  ],
  related: [
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "Including how to save it before Chapter 2",
    },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "All 35 requirements to tick off",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know first",
    },
    {
      href: "/gta-6-characters",
      label: "Characters and cast",
      desc: "Who everyone is, without spoilers",
    },
    {
      href: "/gta-6-locations",
      label: "All towns in Leonida",
      desc: "Where each chapter takes you",
    },
    {
      href: "/gta-6-cheats",
      label: "All 61 cheats",
      desc: "Three unlock when you finish the story",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Missions",
    },
  ],
};
