import type { SitePage } from "@/data/pages";

export const bankVaultsPage: SitePage = {
  path: "/gta-6-bank-vaults",
  status: "scheduled",
  publishAt: "2026-12-26T18:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Bank Vaults: All 8 Locations, Payouts and How to Open Them",
  seoTitle: "GTA 6 Bank Vaults: All 8 Locations and Payouts",
  metaDescription:
    "GTA 6 has 8 bank vaults that pay $65,000 to $205,000 each. See how to unlock them, how to get inside, all 14 small banks, and how to escape.",
  primaryKeyword: "GTA 6 bank vaults",
  quickAnswer:
    "You can't break into a GTA 6 bank vault. You follow a Gruppe 6 security van to one of eight large banks and walk in while the guard has the vault open. Vaults open near the end of Chapter 4, after the optional job That's Where the Money Is. Each one pays $65,000 to $205,000.",
  showContents: true,
  intro: [
    "Vaults are the best-paid robberies you can do in free roam. This guide has mission names but no story details.",
  ],
  sections: [
    {
      heading: "All 8 bank vaults and what they pay",
      after: [
        "Clear all eight and you'll have between $780,000 and $1.23 million in marked bills, before a buyer takes a cut.",
        "There are two Lombank branches in Ocean Beach. Guides disagree on whether the north or the south one pays more, so check the amount on your own map first.",
      ],
      table: {
        head: ["Bank", "Lowest", "Highest"],
        rows: [
          ["Lombank Downtown", "$135,000", "$205,000"],
          ["Lombank Ocean Beach, main branch", "$135,000", "$205,000"],
          ["Fleeca Downtown", "$100,000", "$150,000"],
          ["Fleeca VCIA (airport)", "$100,000", "$150,000"],
          ["Shorefront Ocean Beach", "$95,000", "$140,000"],
          ["Lombank Ocean Beach, second branch", "$75,000", "$135,000"],
          ["Fleeca Ocean Beach", "$75,000", "$135,000"],
          ["Fleeca Tequesta", "$65,000", "$110,000"],
        ],
      },
      tip: "Do the two big Lombanks first. If you only have time for two vaults, they can pay as much as four small ones.",
    },
    {
      heading: "How to unlock the vaults",
      after: [
        "The job teaches you how vaults work, and guides say it pays about $80,000 by itself. It's optional, so it's easy to overlook. We'd do it before the late Chapter 4 mission Sunset.",
      ],
      steps: [
        {
          title: "Finish Credit Check",
          text: "This Chapter 3 mission gives you the Dye Pack Jammer. Without it, you can't sell cash from a bank.",
        },
        {
          title: "Do Yasmani's jobs",
          text: "He's the buyer in Little Cuba. His jewelry jobs come first.",
        },
        {
          title: "Finish VCIA Takedown",
          text: "This is one of the big Chapter 4 missions.",
        },
        {
          title: "Take the job That's Where the Money Is",
          text: "It starts at Café Orquídea in Ocean Beach. It may show on your map as Wait at the Cafe.",
        },
        {
          title: "Look at the map",
          text: "All eight vaults appear under Robberies.",
        },
      ],
      cta: {
        title: "Don't miss it",
        text: "See what to finish before Sunset.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "How to rob a vault, step by step",
      steps: [
        {
          title: "Rob the office first",
          text: "Go through the staff door with the Snap Gun. Find the safe code on a computer in the security room and empty the safe.",
        },
        {
          title: "Find a Gruppe 6 van",
          text: "Look for one driving around Vice City, or buy a tip from Yasmani for $10,000.",
        },
        {
          title: "Follow it from far away",
          text: "If you get too close, the driver notices you.",
        },
        {
          title: "Park near the exit",
          text: "Point the car at the road before you go in.",
        },
        {
          title: "Follow the guard inside",
          text: "Wear a mask. The vault is only open for a short time.",
        },
        {
          title: "Fill the bags and pass them over",
          text: "One person can't carry it all. Hand full bags to your partner.",
        },
        {
          title: "Leave fast",
          text: "You get four stars about eight seconds after you touch the money.",
        },
      ],
      tip: "On your own? One guide suggests a shopping cart to carry more bags.",
    },
    {
      heading: "Can you blow a vault open?",
      body: [
        "No. Explosives, drills and codes don't work on the main vault door. Explosives only open back-room doors and the smaller office safe.",
        "If you've seen a video of someone drilling a vault, it's from a story mission. You can't do it in free roam.",
      ],
    },
    {
      heading: "What to bring",
      table: {
        head: ["Item", "Why"],
        rows: [
          ["Your partner", "To carry half of the bags"],
          ["A car with at least six bag slots", "So nothing is left behind"],
          ["Two masks", "Put them on before you go in"],
          ["Body armour, $250 each", "You leave with four stars"],
          ["Dye Pack Jammer", "So the bills can be sold"],
          ["A second car, parked away", "Police will know the first one"],
          ["Clean clothes in the trunk", "To clear the outfit icon"],
        ],
      },
      cta: {
        title: "Pick the right gun",
        text: "Strong guns that don't cost much.",
        href: "/gta-6-weapons",
        label: "Weapon prices",
      },
    },
    {
      heading: "How to escape four stars",
      steps: [
        {
          title: "Get out of sight first",
          text: "Nothing else works while they can see you.",
        },
        {
          title: "Stay off the highway",
          text: "Guides warn about roadblocks there. Use side streets.",
        },
        {
          title: "Change car",
          text: "Leave the first one where it can't be seen from the road.",
        },
        {
          title: "Change clothes",
          text: "Take off the mask and put on a hat or glasses.",
        },
        {
          title: "Split up",
          text: "Police look for Jason and Lucia as a pair.",
        },
        {
          title: "Wait for Heat to fade",
          text: "Then drive to Little Cuba and sell.",
        },
      ],
      cta: {
        title: "Know every Heat icon",
        text: "The right order to clear them.",
        href: "/wiki/gangs/police-system",
        label: "How to lose the cops",
      },
    },
    {
      heading: "How to sell the money",
      body: [
        "Bank cash is marked, so you can't spend it. Take it to Yasmani in Little Cuba, who pays the best rate. Then put your share in the bank, because you lose what's in your pocket if you're caught.",
        "Selling $250,000 of marked bills gives you a trophy called Dime on the Dollar. It's also on the 100% checklist, and two good vaults can cover it.",
      ],
    },
    {
      heading: "All 14 small banks",
      body: [
        "These open earlier, after Credit Check in Chapter 3. They pay less, but you don't need a van.",
      ],
      after: [
        "Together they pay $110,000 to $355,000. A small bank only counts for 100% if you take both the cash drawer and the safe.",
      ],
      table: {
        head: ["Bank", "Where", "Pay"],
        rows: [
          ["Lombank Bayside", "Bayside", "$15,000 to $45,000"],
          ["Lombank Ocean Beach", "Ocean Beach", "$15,000 to $45,000"],
          ["Druthers State Bank", "Leonard County", "$15,000 to $45,000"],
          ["Gibson Brothers Bank", "Mariana County", "$10,000 to $30,000"],
          ["Fleeca Washington Beach", "Washington Beach", "$10,000 to $30,000"],
          ["Fleeca Key Lento", "Key Lento", "$5,000 to $20,000"],
          ["Shorefront Watson Bay", "Watson Bay", "$5,000 to $20,000"],
          ["Lombank Peacock Bay", "Peacock Bay", "$5,000 to $20,000"],
          ["Fleeca Peacock Bay", "Peacock Bay", "$5,000 to $20,000"],
          ["Shorefront Rockridge", "Rockridge", "$5,000 to $20,000"],
          ["Shorefront Downtown", "Downtown", "$5,000 to $15,000"],
          ["Fleeca Ocean Beach", "Ocean Beach", "$5,000 to $15,000"],
          ["Shorefront Ocean Beach", "Ocean Beach", "$5,000 to $15,000"],
          ["Shorefront Ambrosia", "Ambrosia", "$5,000 to $15,000"],
        ],
      },
      tip: "Start with Lombank Bayside, Lombank Ocean Beach or Druthers State Bank. They pay up to $45,000 each.",
    },
    {
      heading: "What counts toward 100%?",
      after: [
        "The bank's icon turns bright green when it's complete. If it doesn't, you missed something. One guide says large banks should be cleared in a single visit, so empty the safe before the van arrives.",
      ],
      table: {
        head: ["Requirement", "How many", "What you must take"],
        rows: [
          ["Small banks", "All 14", "The cash drawer and the safe"],
          ["Large banks", "All 8", "The vault, the cash drawer and the safe"],
          ["Payday loan stores", "All 7", "Everything marked inside"],
        ],
      },
      cta: {
        title: "Tick them off",
        text: "All 35 requirements in one list.",
        href: "/gta-6-100-percent",
        label: "100% checklist",
      },
    },
    {
      heading: "Mistakes that cost the most",
      list: [
        "Going for the vault before the office safe. Four stars will stop you going back.",
        "Bringing a two-seat sports car. It's quick, but it doesn't hold enough bags.",
        "Opening the cash drawers too early. That can bring three stars before the van arrives.",
        "Leaving camera footage behind. Red cloud icons mean it's stored off site and can't be wiped.",
        "Driving straight to Yasmani with police behind you.",
      ],
    },
  ],
  faq: [
    {
      q: "How do you open vaults in GTA 6?",
      a: "You don't. Follow a security van to a large bank and go in while the guard has the vault open.",
    },
    {
      q: "When do bank vaults unlock?",
      a: "Near the end of Chapter 4, after the optional job That's Where the Money Is.",
    },
    {
      q: "Which vault pays the most?",
      a: "Lombank Downtown and the main Lombank in Ocean Beach, at $135,000 to $205,000 each.",
    },
    {
      q: "Can you rob a vault more than once?",
      a: "We found no clear answer on how long you must wait. Small stores and hideouts do restock.",
    },
    {
      q: "How many vaults do you need for the trophy?",
      a: "Five. The trophy is called Maximum Withdrawal.",
    },
    {
      q: "Can you do it alone?",
      a: "Yes, but you'll carry less. Bring your partner if you can.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published a bank list.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Locations, payouts and steps, compared across several launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "GTA Playbook - How vaults open",
      url: "https://gtaplaybook.com/gta6/answers/bank-vaults/",
    },
    {
      label: "GTA6versity - All 22 banks",
      url: "https://gta6versity.com/en/guides/gta-6-bank-jobs-vaults-thats-where-the-money-is",
    },
    {
      label: "VICE - Bank jobs explained",
      url: "https://www.vice.com/en/article/how-to-open-vaults-in-gta-6/",
    },
    {
      label: "KeenGamer - Bank payouts",
      url: "https://www.keengamer.com/articles/guides/gta-6-best-bank-robbery-guide/",
    },
    {
      label: "GTABase - Bank map",
      url: "https://www.gtabase.com/gta-6/map/?feature=bank",
    },
  ],
  related: [
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
    },
    {
      href: "/gta-6-jewelry-stores",
      label: "Jewelry stores",
      desc: "All 20 stores, payouts and safe codes",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and its fix",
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
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Bank Vaults",
    },
  ],
};
