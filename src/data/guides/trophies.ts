import type { SitePage } from "@/data/pages";

export const trophiesPage: SitePage = {
  path: "/gta-6-trophies",
  status: "scheduled",
  publishAt: "2026-12-26T18:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Trophy Guide: All 55 Trophies and How to Get the Platinum",
  seoTitle: "GTA 6 Trophy Guide: All 55 Trophies and Platinum",
  metaDescription:
    "GTA 6 has 55 trophies, or 55 achievements worth 1,000G. See how to get each one, which one you could miss, and a simple plan for the platinum.",
  primaryKeyword: "GTA 6 trophies",
  quickAnswer:
    "GTA 6 has 55 trophies: 1 platinum, 2 gold, 6 silver and 46 bronze. On Xbox it's 55 achievements worth 1,000G. None needs online play. Expect about 200 hours for the platinum, mostly for the 100% checklist. Only one trophy, Positive Mental Attitude, might be missable.",
  showContents: true,
  intro: [
    "The first lists have no story spoilers. Hidden trophies are at the end, in a marked section.",
  ],
  sections: [
    {
      heading: "GTA 6 trophies at a glance",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["How many?", "55"],
          ["Platinum name", "Vice Got a Price!"],
          ["Time for the platinum", "About 200 hours"],
          ["Online trophies?", "None"],
          ["Difficulty trophies?", "None"],
          ["Do cheats matter?", "Yes. They turn off trophies for that session"],
          ["Hardest part", "Patience. It's long, not difficult"],
        ],
      },
    },
    {
      heading: "The one trophy you could miss",
      body: [
        "Positive Mental Attitude asks you to meditate at every spot in Leonida. One meditation only happens in Chapter 1.",
      ],
      after: [
        "Guides aren't sure the trophy needs this one, because it isn't marked as one of the 18 spots. It takes a few minutes, so do it anyway.",
      ],
      steps: [
        {
          title: "Stay at Jason's house in Chapter 1",
          text: "Don't rush the last missions.",
        },
        {
          title: "Wait for Lucia to mention meditating",
          text: "One morning, she says she's going to the balcony.",
        },
        {
          title: "Follow her and accept",
          text: "She shows you how it works.",
        },
        {
          title: "Keep a Chapter 1 save",
          text: "Hold on to it until the trophy unlocks.",
        },
      ],
      cta: {
        title: "When does Chapter 1 end?",
        text: "The mission to stop before, and what else you lose.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "Gold and silver trophies",
      table: {
        head: ["Trophy", "Grade", "How to get it"],
        rows: [
          ["Vice Got a Price!", "Platinum", "Get every other trophy"],
          ["A Long Road", "Gold", "Finish the [100% checklist](/gta-6-100-percent)"],
          ["You Gotta Know When to Get Off", "Gold", "Finish the story"],
          ["Cunning Stunts", "Silver", "Do 250 different stunts"],
          ["The Shootist", "Silver", "Gold medals in every shooting range challenge"],
          ["Maximum Withdrawal", "Silver", "Rob five [bank vaults](/gta-6-bank-vaults) and escape"],
          ["Strangers & Freaks", "Silver", "Finish eight strangers' storylines"],
          ["Don't Touch My Deck", "Silver", "Complete three card sets"],
          ["You WAiNKer!", "Silver", "Scan 100 WAiNK locations"],
        ],
      },
      tip: "Stop at 250 stunts and you'll get the trophy, but the checklist needs 300. Keep going while you're in the area.",
    },
    {
      heading: "Robbery and money trophies",
      after: [
        "You can get several at once. One vault job can count for Maximum Withdrawal, Hot Together and A Classic Blitz Play, according to one guide.",
      ],
      table: {
        head: ["Trophy", "How to get it"],
        rows: [
          ["Sneakthief", "Rob a [jewelry store](/gta-6-jewelry-stores) without being detected"],
          [
            "Retail Therapy",
            "Rob three shops in a row with your partner, without losing your Wanted Level",
          ],
          [
            "Pest Control",
            "Rob one [hideout](/wiki/gangs/main-gangs-overview) from each of the nine groups",
          ],
          ["Dime on the Dollar", "Sell $250,000 of marked bills"],
          ["A Classic Blitz Play", "Rob an armoured truck and escape"],
          ["Hot Together", "Lose a four-star Wanted Level with your partner"],
          ["Treat Yo Self", "Spend $100,000 in shops"],
          ["Little Boxes", "Buy all eight garages. That's $160,000 with the discount"],
        ],
      },
      cta: {
        title: "Need the cash first?",
        text: "The best paid job in each chapter.",
        href: "/gta-6-money",
        label: "Money guide",
      },
    },
    {
      heading: "Activity and collecting trophies",
      table: {
        head: ["Trophy", "How to get it"],
        rows: [
          ["Master of None", "Try each kind of [activity](/gta-6-activities) once"],
          ["Earn Cash, Not Kudos", "Win 20 different races"],
          ["Top Fun", "Win a drone race at all 14 places"],
          ["Baited My Tackle", "Beat [Cal's](/wiki/characters/cal-hampton) fishing challenge"],
          ["Stick Fiddler", "Beat an arcade game"],
          ["Whip It Good", "Scan 100 vehicles"],
          ["On the Spot", "Register 10 vehicles"],
          ["The Goodtime State", "Explore all of Leonida"],
          ["Gunslinger", "Take down five enemies in one use of Focus"],
          ["One Last Thing", "Finish 50 challenges"],
          ["Positive Mental Attitude", "Meditate at every spot"],
        ],
      },
    },
    {
      heading: "A simple plan for the platinum",
      steps: [
        {
          title: "Chapter 1: start the habits",
          text: "Do the balcony meditation, one fishing challenge and scan every new car.",
        },
        {
          title: "Chapter 2: practise robbing",
          text: "Try Retail Therapy on three small shops. Clear Kingpin Bowling in Port Gellhorn.",
        },
        {
          title: "Chapter 3: go quiet",
          text: "Use the Snap Gun on a jewelry store for Sneakthief. If Race Against Yago appears, do it quickly, because guides say it can disappear.",
        },
        {
          title: "Chapter 4: go big",
          text: "Unlock the vaults and do five of them.",
        },
        {
          title: "After the story: finish the list",
          text: "Work through 100% one county at a time.",
        },
        {
          title: "Last: strangers and leftovers",
          text: "About ten more hours, by one estimate.",
        },
      ],
      tip: "Make a manual save at the start of every chapter. There's no mission replay and no New Game Plus.",
    },
    {
      heading: "Which trophies are the hardest?",
      body: ["None of them needs great skill. These are the ones where people fail most often:"],
      table: {
        head: ["Trophy", "Why", "What helps"],
        rows: [
          ["Sneakthief", "One mistake starts the alarm", "Turn off the panel within ten seconds"],
          [
            "Retail Therapy",
            "You must keep your stars between shops",
            "Pick three shops on the same street",
          ],
          ["Hot Together", "Four stars is a long chase", "Have a second car and clothes ready"],
          ["The Shootist", "42 gold medals", "Raise your Focus first"],
          ["Top Fun", "Drones take practice", "Learn one course at a time"],
        ],
      },
    },
    {
      heading: "Easy trophies for your first evening",
      list: [
        "Baited My Tackle: catch a fish over 2 lb for Cal. You already have the lure.",
        "Stick Fiddler: beat one arcade game.",
        "Master of None: play pool, golf, basketball and a few others once.",
        "Let's Go Bowling: rob the bowling alley hideout, as soon as you reach Port Gellhorn.",
      ],
      cta: {
        title: "Find the activities",
        text: "Where each one is and when it opens.",
        href: "/gta-6-activities",
        label: "All activities",
      },
    },
    {
      heading: "Story and hidden trophies (mission names)",
      body: ["These have mission names in them. Stop here if you want no hints."],
      after: [
        "A few small hidden trophies still have no agreed method. They may unlock during normal play, so leave them until last.",
      ],
      table: {
        head: ["Trophy", "How to get it"],
        rows: [
          ["Just Like Paradise", "Finish Gone Fishing"],
          ["Paradise Lost", "Finish Chapter 1"],
          ["The Chapter 2 trophy", "Finish Chapter 2"],
          ["Vice City, Baby!", "Finish Chapter 3"],
          ["Top Of The World, Ma", "Finish Chapter 4"],
          ["Trust", "Finish Breakfast Run"],
          ["Break the Bank", "Finish The Cartel Heist"],
          ["Family Matters", "Finish Child's Play"],
          ["DWNFALL", "Finish Headliners"],
          ["Hi-Jacked", "Finish VCIA Takedown"],
          ["Snow Storm", "Finish Operation Savage Glory"],
          [
            "Last missions for side characters",
            "One trophy each for Kenton, Billy, Andy, Randy and Tyrone",
          ],
          ["Fair Game", "Hunt a unique animal for Bret"],
          ["Catch Me If You Can", "Fly an airliner away from the airport"],
          ["Challenging Tank", "Get into a military tank"],
          ["Let's Go Bowling", "Rob Kingpin Bowling"],
          ["Actions Speak Louder", "Do 500 things that affect your Criminal Profile"],
        ],
      },
    },
  ],
  faq: [
    {
      q: "How many trophies are in GTA 6?",
      a: "55, including the platinum.",
    },
    {
      q: "How long does the GTA 6 platinum take?",
      a: "About 200 hours by most estimates.",
    },
    {
      q: "Are any GTA 6 trophies missable?",
      a: "Possibly one, Positive Mental Attitude. PowerPyx and Push Square say nothing else is.",
    },
    {
      q: "Do cheats disable trophies?",
      a: "Yes, for that session. They also stop the game from saving.",
    },
    {
      q: "Do you need GTA 6 Online for the platinum?",
      a: "No. Every trophy is in the story mode.",
    },
    {
      q: "Does 100% give you the platinum?",
      a: "No, but it gives you A Long Road, which is the biggest part of it.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The trophy names and descriptions, which are shown on PlayStation and Xbox.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Methods, times and missable warnings, from trophy guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "Output Lag - All 55 trophies",
      url: "https://outputlag.com/guides/gta-6-trophy-list/",
    },
    {
      label: "SixShore - Trophies and roadmap",
      url: "https://sixshore.com/gta-6/guides/trophies-and-achievements/",
    },
    {
      label: "Push Square - Trophy guide",
      url: "https://www.pushsquare.com/guides/gta-6-trophy-guide-and-roadmap",
    },
    {
      label: "GTA Playbook - Trophy list",
      url: "https://gtaplaybook.com/gta6/trophies/",
    },
  ],
  related: [
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
    {
      href: "/gta-6-bank-vaults",
      label: "Bank vaults",
      desc: "All 8 vaults, 14 small banks and what they pay",
    },
    {
      href: "/gta-6-jewelry-stores",
      label: "Jewelry stores",
      desc: "All 20 stores, payouts and safe codes",
    },
    {
      href: "/gta-6-activities",
      label: "All activities",
      desc: "Races, golf, fishing and more",
    },
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "Gang hideouts",
      desc: "All 39 locations and safe codes",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Trophies",
    },
  ],
};
