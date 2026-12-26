import type { SitePage } from "@/data/pages";

export const activitiesPage: SitePage = {
  path: "/gta-6-activities",
  status: "scheduled",
  publishAt: "2026-09-22T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Activities: Every Minigame, Where to Find It and Rewards",
  seoTitle: "GTA 6 Activities: Every Minigame, Location and Reward",
  metaDescription:
    "Every GTA 6 activity in one place: races, golf, pool, fishing, hunting, diving and more. See where each one is, when it opens, and what counts for 100%.",
  primaryKeyword: "GTA 6 activities",
  quickAnswer:
    "GTA 6 has more than a dozen side activities, including races, golf, pool, basketball, shooting ranges, drone races, fishing, hunting and treasure diving. Most open in Chapters 1 and 2. Hunting is for Jason only, and Vice City street races wait until Chapter 3.",
  showContents: true,
  intro: [
    "Not every activity counts toward 100%, and a few pay nothing. The first table shows which ones are worth your time for each goal.",
  ],
  sections: [
    {
      heading: "All GTA 6 activities at a glance",
      table: {
        head: ["Activity", "How many", "Needed for 100%", "Opens"],
        rows: [
          ["Races", "40", "30", "Varies by venue"],
          ["Shooting range golds", "42", "All 42", "Free roam"],
          ["Drone time trials", "42 at 14 places", "All 42", "Free roam"],
          ["Stunts", "397", "300", "Free roam"],
          ["Basketball hoops", "100", "90", "Free roam"],
          ["Pool opponents", "7", "5", "Free roam"],
          ["Mini golf courses", "3", "2", "Free roam"],
          ["Full golf courses", "2", "None", "Free roam"],
          ["Video games", "4", "All 4", "Home console and arcades"],
          ["Treasure sets", "7", "5", "Chapter 1, after Island Dreams"],
          ["Hunting decks", "15", "All 15", "Chapter 2, Jason only"],
          ["Meditations", "18", "15", "Chapter 1"],
          ["Fishing", "No fixed count", "Only through Cal's challenges", "Chapter 1"],
          ["Gym", "No count", "None", "Chapter 1"],
        ],
      },
      cta: {
        title: "Tracking 100%?",
        text: "Tick these off as you finish them and keep your progress.",
        href: "/gta-6-100-percent",
        label: "Open the checklist",
      },
    },
    {
      heading: "Which activities pay, and which don't",
      table: {
        head: ["Goal", "Do this", "Skip this"],
        rows: [
          [
            "Make money",
            "Demolition derby, treasure dives, hunting for Bret",
            "Fishing. You release the fish instead of selling them",
          ],
          ["Improve Focus", "Pool, golf and shooting ranges", "Gym"],
          [
            "Get a trophy fast",
            "Play one round of mini golf or pool",
            "Full 18-hole golf, unless you enjoy it",
          ],
          ["Unlock cheats", "Shooting range medals and stunt jumps", "Drone races"],
        ],
      },
      tip: "The trophy Master of None asks you to try nine kinds of activity once. See the [trophy guide](/gta-6-trophies). Most take a few minutes each.",
      cta: {
        title: "Want bigger payouts?",
        text: "Compare activities with robberies, cars and bank vaults.",
        href: "/gta-6-money",
        label: "See what pays best",
      },
    },
    {
      heading: "Races and where they start",
      table: {
        head: ["Venue", "Where", "Races"],
        rows: [
          ["Gellhorn International Raceway", "South of Port Gellhorn", "11"],
          ["Vice City street races", "Salton, La Perle, Ocean Beach, Gloriana Key", "9"],
          ["Thrillbilly Mud Club", "Kelly County", "8"],
          ["Animal Crackers off-road", "Four rural spots", "8"],
          ["Boone Speedway", "Hamlet", "2 elimination races"],
          ["Ambrosia Raceway Park", "North of Ambrosia", "2 demolition derbies"],
        ],
      },
      body: [
        "The Mud Club opens through an optional Chapter 2 mission. Street races open through an optional Chapter 3 job, so do it if you want all 40.",
      ],
    },
    {
      heading: "Golf, pool and shooting ranges",
      table: {
        head: ["Activity", "Where to go"],
        rows: [
          [
            "Mini golf",
            "King Gator (Buckskin Swamp), Frontier (Waning Sands), Dino Golf (Frogswater)",
          ],
          ["Full golf", "Leaf Links in Vice City, Mount Hailes at Waning Sands"],
          [
            "Pool",
            "The Rusty Anchor (Key Lento), Skeeter's (Hamlet), Zotico's (Balsero), The Thirsty Wolf (Ambrosia), Jacob's Tavern (Millport), Delights Cabaret (Port Gellhorn), Kowaachobee Cafe (Buckskin Swamp)",
          ],
          [
            "Shooting ranges",
            "Griffin (Balsero, 18 golds) and Rodgers Ranch (near Port Gellhorn, 24 golds)",
          ],
        ],
      },
      cta: {
        title: "Buy the right gun first",
        text: "Some cheap guns have the same damage rating as expensive ones.",
        href: "/gta-6-weapons",
        label: "See gun prices",
      },
    },
    {
      heading: "Fishing, hunting and diving",
      steps: [
        {
          title: "Fishing",
          text: "Use the rod on the dock behind Jason's house. [Cal](/wiki/characters/cal-hampton) sets five challenges, and the last one gives you a car and a garage.",
        },
        {
          title: "Treasure diving",
          text: "Finish Island Dreams in Chapter 1, then talk to Kenton Rees in Key Lento. You need five of his seven sets for 100%.",
        },
        {
          title: "Hunting",
          text: "After Coffee Break in Chapter 2, Bret Vogel texts Jason. His cabin is in the far north. The first job pays $500 and a gold SM-69 sniper rifle.",
        },
      ],
    },
    {
      heading: "How to play the ones with controls worth knowing",
      table: {
        head: ["Activity", "PS5", "Xbox", "Tip"],
        rows: [
          [
            "Pool",
            "Hold L2 to aim, Triangle to adjust the cue",
            "Hold LT to aim, Y to adjust the cue",
            "A win pays about $10, so play for the checklist, not the cash",
          ],
          [
            "Basketball",
            "Hold L2 to aim, hold R2, then let go when the two rings overlap",
            "Hold LT, hold RT, then let go when the rings overlap",
            "Extra baskets at the same hoop don't count again",
          ],
          [
            "Bang For Your Buck",
            "Shoot bucks and leave the does",
            "Same",
            "Time costs money too, so don't wait for a perfect shot",
          ],
        ],
      },
    },
    {
      heading: "Which activities train your character?",
      body: [
        "Jason and Lucia both change with use. If you only have time for one type of training, Focus helps the most in fights and chases.",
      ],
      table: {
        head: ["Stat", "How to train it"],
        rows: [
          ["Focus", "Shooting ranges, pool, putting and fishing"],
          ["Cardio", "Treadmill, exercise bike or punching bag"],
          ["Strength", "Free weights, including the set at Jason's house"],
        ],
      },
      tip: "Shooting ranges do two jobs at once. They raise Focus, and the gold medals count toward 100%.",
    },
    {
      heading: "A good order for each chapter",
      steps: [
        {
          title: "Chapter 1: stay around the Keys",
          text: "Fish from Jason's dock, use the weights, play pool at the Rusty Anchor and start Kenton's dives. Do the balcony meditation before you leave.",
        },
        {
          title: "Chapter 2: add the paid work",
          text: "Run the demolition derbies, race at Gellhorn Raceway and open Bret's hunting jobs as Jason. This is also when Rodgers Ranch is close to your base.",
        },
        {
          title: "Chapter 3: use the city",
          text: "Open the street races, then do Griffin's range and Zotico's pool table. They're both in Balsero.",
        },
        {
          title: "After the story: clear the sets",
          text: "Finish hoops, stunts and drone trials one county at a time. They're spread out, so mixing them saves the most driving.",
        },
      ],
      cta: {
        title: "Know the towns first",
        text: "See which county each place is in before you plan a route.",
        href: "/gta-6-locations",
        label: "Browse the towns",
      },
    },
    {
      heading: "How the numbers add up",
      body: [
        "If you do only what 100% asks for, that's 30 races, 90 hoops, 300 stunts and 42 drone trials. You can leave out 10 races, 10 hoops and 97 stunts, so skip the ones that annoy you.",
        "The sets with no slack are the shooting range golds, the drone trials, the video games and Bret's decks. Start those earlier.",
      ],
    },
    {
      heading: "One activity you can miss",
      body: [
        "The first meditation, on the balcony at Jason's house, is only there in Chapter 1. You can still reach 100% without it, because you need 15 of 18.",
        "If you want the separate meditation trophy, do it before you start the last Chapter 1 missions.",
      ],
      cta: {
        title: "Check the cut-off",
        text: "See the exact mission to stop before in each chapter.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "Mistakes that waste your time",
      list: [
        "Fishing for money. Fish can't be sold.",
        "Playing full golf for 100%. Only mini golf counts.",
        "Shooting the same hoop twice. It only counts once.",
        "Buying a gym membership for each lead. It's shared.",
        "Leaving all 42 drone trials to the end. Do a few in every county.",
      ],
    },
  ],
  faq: [
    {
      q: "Can you gamble in GTA 6?",
      a: "No. There are casino buildings, but guides report that they're closed.",
    },
    {
      q: "Can you go fishing in GTA 6?",
      a: "Yes, from Chapter 1. Fish can't be sold.",
    },
    {
      q: "Where is the gym in GTA 6?",
      a: "Jason has free weights behind his house in Key Lento. Other gyms sell a membership at the front desk.",
    },
    {
      q: "Can Lucia go hunting?",
      a: "Bret's hunting jobs are for Jason only.",
    },
    {
      q: "How many races are in GTA 6?",
      a: "40 unique races. You need to win 30 for 100%.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published an activity list.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Locations, counts and unlocks, from launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "LootMapped - Every activity and reward",
      url: "https://lootmapped.com/gta-6/activities/",
    },
    {
      label: "GTA Zone - Activities and 100% counts",
      url: "https://gta-zone.com/news/gta-6-activities/",
    },
    {
      label: "GTA Playbook - Sports and minigames",
      url: "https://gtaplaybook.com/gta6/guides/sports-and-minigames/",
    },
    {
      label: "SixShore - 100% requirements",
      url: "https://sixshore.com/gta-6/guides/100-percent-completion/",
    },
  ],
  related: [
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
    },
    {
      href: "/gta-6-locations",
      label: "All towns in Leonida",
      desc: "What you'll find in each one",
    },
    {
      href: "/wiki/characters/cal-hampton",
      label: "Cal's fishing challenges",
      desc: "How to win the free car",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "All 53 guns",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Activities",
    },
  ],
};
