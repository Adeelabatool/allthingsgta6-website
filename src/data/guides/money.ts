import type { SitePage } from "@/data/pages";

export const moneyPage: SitePage = {
  path: "/gta-6-money",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  title: "How to Make Money in GTA 6: Best Method for Each Chapter",
  seoTitle: "How to Make Money in GTA 6: Best Way by Chapter",
  metaDescription:
    "The best way to make money in GTA 6 depends on your chapter. Compare payouts and risk for stores, cars, jewelry, ATMs and vaults, and learn how to keep it.",
  primaryKeyword: "how to make money in GTA 6",
  quickAnswer:
    "In Chapter 1, don't grind: most of your cash is wiped. In Chapter 2, sell stolen cars and rob gang hideouts. In Chapter 3, rob jewelry stores and ATMs. From the end of Chapter 4, bank vaults pay up to $205,000 each.",
  showContents: true,
  intro: [
    "Payouts below are the ranges reported by launch guides. Yours will change with the target, damage to the goods and who you sell to.",
  ],
  sections: [
    {
      heading: "Best money method for your chapter",
      table: {
        head: ["Chapter", "Do this", "Typical pay", "Avoid"],
        rows: [
          [
            "1",
            "Put $5,000 in Family Savings, then buy guns",
            "Enough for a loadout",
            "Saving cash any other way",
          ],
          [
            "2",
            "Untracked cars to Moses, gang hideouts, derby wins",
            "$1,000 to $32,000 a job",
            "Keeping cheap cars",
          ],
          [
            "3",
            "Jewelry stores and ATMs after Credit Check",
            "$7,000 to $25,000 a job",
            "Banks without the Dye Pack Jammer",
          ],
          [
            "4 and after",
            "Large bank vaults",
            "$65,000 to $205,000 each",
            "Leaving Family Savings until the finale",
          ],
        ],
      },
      cta: {
        title: "Know your chapter's cut-off",
        text: "One mission in each chapter changes your money for good.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "Don't lose your Chapter 1 money",
      body: [
        "This is an easy mistake to make. Everything outside Family Savings is wiped at the mission Tourist Trap.",
      ],
      steps: [
        {
          title: "Open BuckMe on your phone",
          text: "It's Jason's bank app, and it unlocks during Chapter 1.",
        },
        {
          title: "Send $5,000 to Family Savings",
          text: "Reaching this goal is reported to add $2,000 interest in Chapter 2.",
        },
        {
          title: "Spend what's left",
          text: "Buy guns and gear. They carry over, and cash doesn't. The [best value guns](/gta-6-weapons) cost $3,600 for a full set.",
        },
        {
          title: "Save in a new slot, then start Tourist Trap",
          text: "You can't replay it later.",
        },
      ],
      tip: "Family Savings can't be withdrawn. Put in what the goals need, not everything you own.",
    },
    {
      heading: "All money methods compared",
      table: {
        head: ["Method", "Opens", "Pay", "Risk"],
        rows: [
          ["Store stick-ups", "Start", "A few hundred to $2,000", "Medium"],
          ["Treasure dives", "Chapter 1", "About $2,600 in total", "Low"],
          ["Gang hideouts", "Chapter 1", "$1,400 to $32,000", "High"],
          ["Cars to Moses", "Chapter 2", "$1,000 to $2,000 each", "Low"],
          ["Demolition derby", "Chapter 2", "$3,800 to $6,300 a win", "None"],
          ["Hunting for Bret", "Chapter 2, Jason only", "A few hundred to $2,500", "Low"],
          ["Cars to Pay 'n' Spray", "Chapter 3", "$2,000 to $4,000 each", "Low"],
          ["Randy's supercars", "Chapter 3", "$5,000 to $30,000 or more", "Medium"],
          ["[Jewelry stores](/gta-6-jewelry-stores)", "Chapter 3", "$10,000 to $25,000", "Medium"],
          ["ATMs", "Chapter 3", "$7,000 to $13,000 each", "Medium"],
          ["[Small banks (14)](/gta-6-bank-vaults)", "Chapter 3", "$5,000 to $45,000", "High"],
          [
            "[Bank vaults (8)](/gta-6-bank-vaults)",
            "End of Chapter 4",
            "$65,000 to $205,000",
            "Very high, four stars",
          ],
        ],
      },
      cta: {
        title: "Four stars and a full trunk?",
        text: "Get out with the money. See what police know and how to clear it.",
        href: "/wiki/gangs/police-system",
        label: "How to escape",
      },
    },
    {
      heading: "The safest way to earn",
      body: [
        "If you hate police chases, run the demolition derby. It's legal, you can repeat it, and a figure-eight win is reported at about $6,300. That's more than most store robberies, with no Heat. See [where the races are](/gta-6-activities).",
        "Hunting is the other quiet option. Only Jason can sell to Bret, so switch to him first.",
      ],
    },
    {
      heading: "Who pays the most for stolen goods",
      table: {
        head: ["You have", "Sell to", "Where"],
        rows: [
          ["Drugs", "Tyrone", "La Perle, Chapter 3"],
          ["Jewelry", "Yasmani", "Little Cuba, Chapter 3"],
          ["Marked bills", "Yasmani", "Little Cuba, Chapter 3"],
          ["Ordinary cars", "Moses, then Pay 'n' Spray", "Port Gellhorn, then Vice City"],
          ["Supercars", "Randy", "Chapter 3, in perfect condition"],
          ["Doubloons", "Pawn shops", "$200 each"],
        ],
      },
      cta: {
        title: "Need something to sell?",
        text: "Find all 39 hideouts by gang and town.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "See gang hideouts",
      },
    },
    {
      heading: "Hideouts with a known safe code",
      body: [
        "These are quick, because you don't need to search for the code or make noise opening the safe.",
      ],
      after: [
        "One guide puts Sunrise RV Park at $23,800 or more, which is a lot for a place you can reach in Chapter 1. Expect strong security, and bring armour.",
      ],
      table: {
        head: ["Hideout", "Where", "Code"],
        rows: [
          ["Illegal Sneaker Trade", "La Perle", "4124"],
          ["Sunrise RV Park", "Grassrivers", "6769"],
          ["Watson Bay Safehouse", "Watson Bay", "1819"],
          ["Kingpin Bowling", "Port Gellhorn", "0300"],
        ],
      },
      cta: {
        title: "See all 39 hideouts",
        text: "Every location and code we could find.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "Hideout list",
      },
    },
    {
      heading: "What's worth buying, and when",
      after: [
        "Everything else can wait. Clothes, tattoos and car paint are fun, but they don't earn anything back.",
      ],
      table: {
        head: ["Buy", "Price", "When"],
        rows: [
          ["Four good guns", "$3,600", "Before the end of Chapter 1"],
          ["Body armour", "$250", "Before any hideout or bank"],
          ["Cheapest garage", "$5,000", "Chapter 2, if you've found a car to keep"],
          ["Suppressor", "About $900", "When you start clearing hideouts"],
          ["Scooter Bros Premium", "$12,500", "Only if you lose cars often"],
        ],
      },
    },
    {
      heading: "Seven mistakes that cost you money",
      list: [
        "Carrying cash. Each lead can hold up to $20,000, and you lose it if you die or get arrested. Use an ATM after every job.",
        "Selling to the first buyer. Early fences pay very little.",
        "Robbing a bank without the Dye Pack Jammer. The dye ruins the cash.",
        "Letting the getaway car burn or sink. The bags inside are gone.",
        "Damaging cars before you sell them.",
        "Registering cheap cars. The fee can cost more than the car earns.",
        "Going loud every time. A violent Criminal Profile can affect the ending.",
      ],
    },
    {
      heading: "A simple plan if you're broke",
      after: [
        "Repeat the last two steps, and you'll have enough for a garage before long. Then you can start keeping good cars.",
      ],
      steps: [
        {
          title: "Save the game",
          text: "Use a new slot.",
        },
        {
          title: "Rob two small stores",
          text: "Wear a mask before you go in, and leave when the alarm starts.",
        },
        {
          title: "Bank the cash",
          text: "Use an ATM. You lose what you carry if you're caught.",
        },
        {
          title: "Buy the $700 pistol and $700 shotgun",
          text: "They're the best value guns in the game.",
        },
        {
          title: "Clear one small hideout",
          text: "Start with a front that has only a safe and a few guards.",
        },
        {
          title: "Sell the loot to the right person",
          text: "Drugs to Tyrone and jewels to Yasmani, once you reach Chapter 3.",
        },
      ],
    },
    {
      heading: "Family Savings goals",
      table: {
        head: ["Saved", "Reward reported"],
        rows: [
          ["$5,000", "$2,000 interest in Chapter 2"],
          ["$10,000", "20% off RydeMe"],
          ["$100,000", "20% off garages"],
          ["$500,000", "10% off Vice Vinyl"],
          ["$2,000,000", "Needed for the best ending, plus $200,000 interest after the credits"],
        ],
      },
      body: [
        "These figures come from one guide, so check the goal on your own screen before you pay in.",
      ],
    },
  ],
  faq: [
    {
      q: "What is the fastest way to make money in GTA 6?",
      a: "Large bank vaults, at $65,000 to $205,000 each. They open near the end of Chapter 4.",
    },
    {
      q: "What is the best way to make money early?",
      a: "Sell untracked cars to Moses and rob gang hideouts in Chapter 2. In Chapter 1, save only what you need.",
    },
    {
      q: "Is there a money cheat in GTA 6?",
      a: "Yes. It gives $250,000 after you finish the story, but turns off saving and trophies for that session. See [all cheats](/gta-6-cheats).",
    },
    {
      q: "Can you buy businesses in GTA 6?",
      a: "No. Garages are the only property you can buy.",
    },
    {
      q: "Do you lose money when you die?",
      a: "You lose the cash you're carrying. Banked money only takes a small fee.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. Rockstar hasn't published payouts.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Payout ranges, unlocks and limits, from the guides listed below.",
    },
    {
      kind: "speculation",
      usage: "None used. Glitches are left out because patches can remove them.",
    },
  ],
  sources: [
    {
      label: "Conquest Capped - Money methods and fences",
      url: "https://conquestcapped.com/guides/gta-6/make-money-fast/",
    },
    {
      label: "G2A News - Money by chapter",
      url: "https://www.g2a.com/news/gta-6-news/gta-6-money-making-guide/",
    },
    {
      label: "KeenGamer - Best ways to make money early",
      url: "https://www.keengamer.com/articles/guides/gta-vi-best-ways-to-make-money-fast/",
    },
    {
      label: "GTA Culture - Fastest methods by chapter",
      url: "https://gtaculture.com/guides/how-to-make-money-gta-6",
    },
    {
      label: "GTA Playbook - Chapters and unlocks",
      url: "https://gtaplaybook.com/gta6/chapters/",
    },
    {
      label: "ViceDon - All 39 hideouts and safe codes",
      url: "https://vicedon.com/gta-6-gang-hideouts/",
    },
    {
      label: "Space4Games - Garages and prices",
      url: "https://space4games.com/en/games-en/gta-6-buy-garage-all-garages-prices-guide/",
    },
  ],
  related: [
    {
      href: "/gta-6-missions",
      label: "Points of no return",
      desc: "Where each chapter changes your money",
    },
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "Gangs and hideouts",
      desc: "39 places to rob",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Keep what you stole",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "Spend less, hit just as hard",
    },
    {
      href: "/gta-6-vehicles",
      label: "Cars and bikes",
      desc: "What's worth keeping",
    },
    {
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "Where the best buyers are",
    },
  ],
  breadcrumb: [
    {
      label: "How to Make Money in GTA 6",
    },
  ],
};
