import type { SitePage } from "@/data/pages";

export const jewelryStoresPage: SitePage = {
  path: "/gta-6-jewelry-stores",
  status: "scheduled",
  publishAt: "2026-12-28T17:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Jewelry Stores: All 20 Locations, Payouts and Safe Codes",
  seoTitle: "GTA 6 Jewelry Stores: All 20 Locations and Codes",
  metaDescription:
    "GTA 6 has 20 jewelry stores that pay up to $25,000 each. See every location, when they open, the three fixed safe codes, and how to rob one quietly.",
  primaryKeyword: "GTA 6 jewelry stores",
  quickAnswer:
    "GTA 6 has 20 jewelry stores you can rob, and the best ten pay $14,000 to $25,000 each. They open in Chapter 3 after Yasmani's Jewelry Jobs. Go in the back door with the Snap Gun, turn off the alarm, open the safe, then sell everything to Yasmani in Little Cuba.",
  showContents: true,
  intro: [
    "The game calls these robberies Smash 'n' Grabs. The same list includes 15 pawn shops, which open earlier, so they're covered here too.",
  ],
  sections: [
    {
      heading: "All 20 jewelry stores, best paid first",
      after: [
        "Rob all 20 and guides put the total at about $201,000 to $412,000. That's similar to two or three bank vaults, and you can do it a chapter earlier.",
      ],
      table: {
        head: ["Store", "Where", "Pay"],
        rows: [
          ["Blanc & Giroux", "Decor District", "$14,000 to $25,000"],
          ["Roval Jewelry", "Decor District", "$14,000 to $25,000"],
          ["Covgari", "Decor District", "$14,000 to $25,000"],
          ["Icegem Diamonds & Watches", "Downtown", "$14,000 to $25,000"],
          ["Akoya Jewelers", "Ocean Beach", "$14,000 to $25,000"],
          ["Rococo Rich", "Ocean Beach", "$14,000 to $25,000"],
          ["Legendary Custom Jewelry", "Ocean Beach", "$14,000 to $25,000"],
          ["Donovan Banks & Co.", "Peacock Bay", "$14,000 to $25,000"],
          ["Skala", "Leonard County", "$14,000 to $25,000"],
          ["Kowalski", "Leonard County", "$14,000 to $25,000"],
          ["All That Glitters", "Downtown", "$9,000 to $20,000"],
          ["Peacock", "Downtown", "$9,000 to $20,000"],
          ["Plush", "Tequesta", "$9,000 to $20,000"],
          ["Marshal's", "Washington Beach", "$9,000 to $20,000"],
          ["Victoria Lee Jeweler", "Capri", "$9,000 to $20,000"],
          ["Brilliant Cuts", "Leonard County", "$9,000 to $20,000"],
          ["Richardson Jewelry & Diamonds", "Downtown", "$4,500 to $12,000"],
          ["The Jewelry Place", "Balsero", "$1,000 to $10,000"],
          ["Crown Jewels", "Balsero", "$1,000 to $10,000"],
          ["The Siren's Chest", "Key Lento", "$1,000 to $10,000"],
        ],
      },
      tip: "The Decor District has three of the best ten in one small area. Make it your first trip.",
    },
    {
      heading: "When do jewelry stores unlock?",
      steps: [
        {
          title: "Reach Chapter 3",
          text: "You arrive in Vice City.",
        },
        {
          title: "Finish Boobie Time",
          text: "This job for [Boobie Ike](/wiki/characters/boobie-ike) introduces Yasmani.",
        },
        {
          title: "Finish Yasmani's Jewelry Jobs",
          text: "You rob three stores for him, and then all 20 open.",
        },
        {
          title: "Keep the Snap Gun",
          text: "You get it during these jobs. It opens back doors without setting off the alarm.",
        },
      ],
      cta: {
        title: "Who is Boobie Ike?",
        text: "His missions, plus the laptop code for a free car.",
        href: "/wiki/characters/boobie-ike",
        label: "See his missions",
      },
    },
    {
      heading: "The three fixed safe codes",
      body: [
        "Only the three stores in Yasmani's mission have a code that's the same for everyone.",
      ],
      after: [
        "Do Casa de Empeño first. Its item gets you the Snap Gun, which makes the other two easier. Yasmani pays $20,000 for the three pieces.",
      ],
      table: {
        head: ["Store", "Code", "Where the safe is"],
        rows: [
          ["Casa de Empeño", "1680", "Back office. There's no back door"],
          ["Richardson Jewelry & Diamonds", "6815", "Corner of the central back room"],
          ["Donovan Banks & Co.", "0104", "Middle of the long back hallway"],
        ],
      },
      tip: "Every other store has a random code. If a site lists a fixed code for one of those, don't rely on it.",
    },
    {
      heading: "How to rob a jewelry store quietly",
      steps: [
        {
          title: "Put on a mask, a hat and glasses",
          text: "A witness can't describe someone they can't see. Go at night if you can.",
        },
        {
          title: "Go round the back",
          text: "Use the Snap Gun on the rear door.",
        },
        {
          title: "Find the white alarm panel",
          text: "You have about ten seconds. Turn on Focus to spot it faster.",
        },
        {
          title: "Deal with the guard",
          text: "Big stores can have two. Knock them out without firing.",
        },
        {
          title: "Wipe the cameras",
          text: "Look for the room with the monitors.",
        },
        {
          title: "Find the safe code",
          text: "It's usually on a note in the back room. A guard may give it to you if you threaten him.",
        },
        {
          title: "Empty the safe, then smash the cases",
          text: "Do the noisy part last.",
        },
        {
          title: "Leave by the back door",
          text: "Walk to the car. Running draws attention.",
        },
      ],
    },
    {
      heading: "Quiet or loud: which is better?",
      after: [
        "Go quiet in the stores that pay $14,000 or more, because the safe holds a big part of the money. Loud is fine for small shops.",
      ],
      table: {
        head: ["Question", "Quiet", "Loud"],
        rows: [
          ["Time", "Longer", "Shorter"],
          ["Police", "Maybe none", "Almost certain"],
          ["You need", "The Snap Gun", "A car waiting outside"],
          ["You get the safe?", "Yes", "Only if you're quick"],
          ["Trophy", "Sneakthief", "Retail Therapy, if you rob three in a row"],
        ],
      },
      cta: {
        title: "Police outside already?",
        text: "Clear the right icon first.",
        href: "/wiki/gangs/police-system",
        label: "How to lose the cops",
      },
    },
    {
      heading: "A good route for one evening",
      after: [
        "Those nine stores pay between $116,000 and $215,000 by the ranges above. Change clothes and cars between districts, so one bad robbery doesn't follow you to the next.",
      ],
      steps: [
        {
          title: "Start in the Decor District",
          text: "Blanc & Giroux, Roval Jewelry and Covgari.",
        },
        {
          title: "Move to Downtown",
          text: "Icegem, Peacock and All That Glitters.",
        },
        {
          title: "Sell in Little Cuba",
          text: "Empty your bags at Yasmani's before you carry too much.",
        },
        {
          title: "Cross to Ocean Beach",
          text: "Akoya Jewelers, Rococo Rich and Legendary Custom Jewelry.",
        },
        {
          title: "Finish with Yasmani again",
          text: "Then put the cash in the bank.",
        },
      ],
    },
    {
      heading: "Where to sell the jewelry",
      body: [
        "Always Yasmani. He pays the highest rate for jewelry, and his shop is in Little Cuba. The two early buyers in Key Lento pay very little, so don't sell there after Chapter 3.",
        "Some buyers pay you at once. Others ask you to leave the goods in a box and pay later.",
      ],
      cta: {
        title: "Compare every buyer",
        text: "Who to use for drugs, jewels and marked bills.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "See the fences",
      },
    },
    {
      heading: "All 15 pawn shops",
      body: [
        "Pawn shops open in Chapter 2, after the mission Coffee Break. They're good practice for the bigger stores.",
      ],
      table: {
        head: ["Shop", "Where", "Pay"],
        rows: [
          ["Timeless Peculiars", "Watson Bay", "$4,500 to $12,000"],
          ["Hamlet Pawn", "Hamlet", "$4,500 to $12,000"],
          ["Joyeria Empeños", "Southside", "$4,500 to $12,000"],
          ["Ernesto's Pawn", "Southside", "$4,500 to $12,000"],
          ["Dorado Pawn Shop", "Rockridge", "$4,500 to $12,000"],
          ["White Sands Jewelry Pawn", "Rockridge", "$4,500 to $12,000"],
          ["Vice City Pawn", "Crosstown", "$4,500 to $12,000"],
          ["Pawn Stash", "La Perle", "$4,500 to $12,000"],
          ["Casa de Empeño", "Ocean Beach", "$4,500 to $12,000"],
          ["Florence & Co.", "Kelly County", "$4,500 to $12,000"],
          ["Down Town Pawn", "Crosstown", "$1,000 to $10,000"],
          ["Pawn City", "Salton", "$1,000 to $10,000"],
          ["Fast Cash", "Little Cuba", "$1,000 to $10,000"],
          ["Buck's Jewelry & Pawn", "Port Gellhorn", "$1,000 to $10,000"],
          ["Avery Pawn", "Port Gellhorn", "$1,000 to $10,000"],
        ],
      },
    },
    {
      heading: "What you need for 100%",
      body: [
        "You need 34 of the 35 Smash 'n' Grabs, so you can skip one. That's 20 jewelry stores and 15 pawn shops.",
        "A store may not count if you leave the safe. If its icon is still dark green on the map, go back and check what you missed. Bright green means it's done.",
      ],
      cta: {
        title: "Track your progress",
        text: "Tick off all 35 requirements.",
        href: "/gta-6-100-percent",
        label: "Open the checklist",
      },
    },
    {
      heading: "Mistakes that ruin the job",
      list: [
        "Breaking the back door. That starts the alarm. Use the Snap Gun.",
        "Smashing the cases first. Everyone hears it, and you still have the safe to open.",
        "Forgetting the cameras. Police get your description from them.",
        "Going alone to a big store. Your partner carries more bags and watches the staff.",
        "Carrying three stores' worth of jewelry. If you're caught, it's all gone.",
      ],
    },
  ],
  faq: [
    {
      q: "How many jewelry stores are in GTA 6?",
      a: "20, plus 15 pawn shops.",
    },
    {
      q: "Which jewelry store pays the most?",
      a: "Ten stores share the top range of $14,000 to $25,000, including all three in the Decor District.",
    },
    {
      q: "What is the safe code for Richardson Jewelry?",
      a: "6815.",
    },
    {
      q: "Do jewelry store safe codes change?",
      a: "Yes, except in the three stores from Yasmani's mission.",
    },
    {
      q: "Can you buy jewelry in GTA 6?",
      a: "Not in these stores. Clothing shops such as Bargain World sell pieces you can wear.",
    },
    {
      q: "How do you get the Sneakthief trophy?",
      a: "Rob a jewelry store without being detected.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published a store list.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Locations, payouts, codes and steps, compared across several launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "GTA 6 Community Wiki - All 35 stores and payouts",
      url: "https://gta6communitywiki.com/tips/jewelry-stores",
    },
    {
      label: "Alcast HQ - Jewelry stores and safe codes",
      url: "https://alcasthq.com/gta-6-jewelry-store-robbery/",
    },
    {
      label: "Get Full Clear - The quiet method",
      url: "https://www.getfullclear.com/guides/jewelry-store-robberies",
    },
    {
      label: "Beebom - Robbery tips",
      url: "https://beebom.com/gta-6-jewelry-stores-robberies-guide/",
    },
    {
      label: "Leonida Notes - When stores unlock",
      url: "https://leonidanotes.com/guides/gta-6-jewelry-store-smash-and-grab",
    },
  ],
  related: [
    {
      href: "/gta-6-bank-vaults",
      label: "Bank vaults",
      desc: "All 8 vaults, 14 small banks and what they pay",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
    },
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "Gang hideouts",
      desc: "All 39 locations and safe codes",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and its fix",
    },
    {
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "What's in each part of the city",
    },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Jewelry Stores",
    },
  ],
};
