import type { SitePage } from "@/data/pages";

export const weaponsPage: SitePage = {
  path: "/gta-6-weapons",
  status: "scheduled",
  publishAt: "2026-09-19T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Weapons: All 53 Guns, Prices and What to Buy",
  seoTitle: "GTA 6 Weapons: All 53 Guns, Prices and What to Buy",
  metaDescription:
    "All 53 GTA 6 guns with price, damage and where to buy them, plus melee and explosives. See which expensive guns do no more damage than cheap ones.",
  primaryKeyword: "GTA 6 weapons",
  quickAnswer:
    "GTA 6 has 53 guns, nine melee weapons and four throwables. The cheapest gun is the Scorpio Nipper .38 at $550. Price often doesn't buy damage: every submachine gun has the same damage rating, from $825 to $3,350.",
  showContents: true,
  intro: [
    "You can carry two sidearms, two long guns, one melee weapon and some explosives. Everything else goes in your car's trunk or a weapon locker, so choosing well matters more than owning everything.",
  ],
  sections: [
    {
      heading: "Best value guns to buy first",
      body: [
        "We compared price with the damage rating in each class. These give the most for the least money.",
      ],
      table: {
        head: ["Job", "Buy this", "Price", "Why"],
        rows: [
          ["Sidearm", "Girardi ES9", "$700", "Same 4.2 damage as the $1,550 ES18"],
          [
            "Close range",
            "Fortune & Son Moreland 850",
            "$700",
            "7.5 damage. The $3,825 Comshot has 7.7",
          ],
          ["All-round rifle", "Kozlov KZ-59", "$1,250", "5.4 damage. The $3,700 VF-G1 has 5.0"],
          [
            "Long range",
            "Fortune & Son Laird 350",
            "$950",
            "6.5 damage for about half the next sniper's price",
          ],
        ],
      },
      tip: "All four together cost $3,600, less than one VF-G1 rifle. Expensive guns can still be better for fire rate, magazine size or accuracy, which the damage number doesn't show.",
      cta: {
        title: "Short of cash?",
        text: "See how to pay for a full loadout in your first two chapters.",
        href: "/gta-6-money",
        label: "Make money fast",
      },
    },
    {
      heading: "Pistols and revolvers",
      table: {
        head: ["Gun", "Damage", "Price", "Where"],
        rows: [
          ["Scorpio Nipper .38", "2.8", "$550", "Chuck's"],
          ["Wortham WCR1", "2.2", "$600", "Ammu-Nation"],
          ["Girardi ES9", "4.2", "$700", "Chuck's"],
          ["Klose K17", "4.0", "$975", "Chuck's"],
          ["Duke 1922", "5.5", "$1,050", "Chuck's"],
          ["Hawk & Little .38", "2.5", "$1,075", "Ammu-Nation"],
          ["Girardi ES18 (burst)", "4.2", "$1,550", "Expanded"],
          ["Klose K17 MCD (full auto)", "4.0", "$1,700", "Expanded"],
          ["Duke Mustang .357", "5.7", "$1,800", "Ammu-Nation"],
          ["Schlamm DRX", "4.0", "$2,100", "Ammu-Nation"],
          ["Scorpio Akulus", "7.0", "$3,000", "Expanded"],
          ["Fairview Kalinga .50", "7.0", "$3,100", "Expanded"],
          ["Hawk & Little Morgan", "5.7", "Not sold", "Ultimate Edition"],
        ],
      },
      body: [
        '"Expanded" means a larger Ammu-Nation with more stock. "Chuck\'s" is Chuck\'s Tackle & Shot, which opens in Chapter 1.',
      ],
    },
    {
      heading: "Submachine guns and machine guns",
      body: [
        "All eight submachine guns have 4.2 damage. Pick by size, fire mode and magazine, not price.",
      ],
      table: {
        head: ["Gun", "Damage", "Price", "Where"],
        rows: [
          ["Wortham W-10", "4.2", "$825", "Ammu-Nation"],
          ["Zhang Wu Type 9", "4.2", "$1,100", "Ammu-Nation"],
          ["BZI Vatra", "4.2", "$1,200", "Ammu-Nation"],
          ["Deever Tech DSG (burst)", "4.2", "$1,350", "Ammu-Nation"],
          ["Schlamm DW-9", "4.2", "$1,750", "Ammu-Nation"],
          ["Vom Feuer VF5", "4.2", "$2,325", "Ammu-Nation"],
          ["Vom Feuer VF5C", "4.2", "$2,600", "Expanded"],
          ["ADB PD-90", "4.2", "$3,350", "Expanded"],
          ["ADB M350 machine gun", "6.5", "$10,000", "Expanded"],
          ["Goodwin LMG 6 machine gun", "6.8", "$15,250", "Expanded"],
        ],
      },
    },
    {
      heading: "Shotguns",
      table: {
        head: ["Gun", "Damage", "Price", "Where"],
        rows: [
          ["Fortune & Son Moreland 850", "7.5", "$700", "Chuck's"],
          ["Fortune & Son Gorse 425", "7.5", "$850", "Chuck's"],
          ["Shrewsbury Drifter", "8.0", "$1,150", "Chuck's"],
          ["Shrewsbury Hobo (sawn-off)", "8.0", "$1,325", "Chuck's"],
          ["Mason & Keen Longshot", "8.0", "$1,425", "Ammu-Nation"],
          ["Mason & Keen Shortstraw", "8.0", "$1,625", "Ammu-Nation"],
          ["Girardi AZ1200 (semi-auto)", "7.4", "$2,300", "Ammu-Nation"],
          ["Girardi Verro (semi-auto)", "7.4", "$2,700", "Ammu-Nation"],
          ["Girardi Super400 (semi-auto)", "7.4", "$2,825", "Ammu-Nation"],
          ["Kozlov KVGA-12 (full auto)", "7.2", "$3,650", "Expanded"],
          ["Goodwin Comshot 12 (semi-auto)", "7.7", "$3,825", "Expanded"],
        ],
      },
    },
    {
      heading: "Assault, tactical and hunting rifles",
      table: {
        head: ["Gun", "Damage", "Price", "Where"],
        rows: [
          ["Hawk & Little Mediator", "4.8", "$900", "Chuck's"],
          ["Kozlov KZ-59", "5.4", "$1,250", "Ammu-Nation"],
          ["Wortham W-14", "5.8", "$1,400", "Chuck's"],
          ["Duke 556", "5.0", "$1,450", "Chuck's"],
          ["Kozlov Hind", "5.4", "$1,700", "Ammu-Nation"],
          ["Hillinger M306", "6.2", "$2,375", "Expanded or hunting store"],
          ["Hillinger Heathen (burst)", "5.0", "$2,450", "Expanded"],
          ["Hillinger M306 TMR", "6.2", "$2,550", "Ammu-Nation, later"],
          ["ADB FRA", "5.8", "$2,900", "Ammu-Nation"],
          ["Vom Feuer VF-G1", "5.0", "$3,700", "Expanded"],
          ["Wortham W-22", "1.5", "Not listed", "Hunting stores"],
        ],
      },
    },
    {
      heading: "Snipers and launchers",
      table: {
        head: ["Weapon", "Damage", "Price", "Where"],
        rows: [
          ["Fortune & Son Laird 350", "6.5", "$950", "Chuck's"],
          ["Shrewsbury SM-69", "6.8", "$1,850", "Ammu-Nation"],
          ["Shrewsbury SMS-01", "6.8", "$2,150", "Ammu-Nation, later"],
          ["Fairview FF-SR", "8.0", "$2,950", "Expanded"],
          ["Fairview FF-50", "8.5", "$3,975", "Expanded"],
          ["Hillinger Boomer (grenades)", "9.2", "$12,000", "Expanded"],
          ["Deever Tech GLR40 (grenades)", "9.2", "$15,500", "Expanded"],
          ["Hauners H-AT (rockets)", "9.6", "$16,000", "Expanded"],
        ],
      },
      tip: "Don't rush to buy the H-AT. A free one is reported at Brooks Boatworks, a [Kolt & Associates hideout](/wiki/gangs/main-gangs-overview).",
    },
    {
      heading: "Melee weapons and explosives",
      body: ["Bats, golf clubs, hammers and wrenches aren't sold. You find them around the world."],
      table: {
        head: ["Item", "Price"],
        rows: [
          ["Brass Knuckles", "$95"],
          ["Hunting Knife", "$125"],
          ["Baton", "$160"],
          ["Bushcraft Knife", "$230"],
          ["EDC Knife", "$275"],
          ["Combat Knife", "$285"],
          ["Switchblade", "$290"],
          ["Diving Knife", "$300"],
          ["Survival Knife", "$315"],
          ["Frag Grenade", "$140 each"],
          ["Sticky Bomb", "$185 each, after the Chapter 3 mission Credit Check"],
        ],
      },
      cta: {
        title: "Finished the story?",
        text: "There are cheats for infinite ammo, no reload and a free rocket launcher.",
        href: "/gta-6-cheats",
        label: "Find weapon cheats",
      },
    },
    {
      heading: "Ammo, armour and attachments: what they cost",
      after: [
        "Ammo is cheap, so spend on armour and a suppressor first. A suppressor lets you clear a hideout without the whole street calling the police.",
      ],
      table: {
        head: ["Item", "Reported price"],
        rows: [
          ["Pistol ammo, 50 rounds", "$24"],
          ["Shotgun ammo, 10 shells", "$15"],
          ["Assault rifle ammo, 30 rounds", "$22"],
          ["Sniper ammo, 20 rounds", "$45"],
          ["Ammo Pack, refills everything", "$950"],
          ["Body armour", "$250"],
          ["Small sight for the Duke 556", "$150"],
          ["Larger magazine for the Duke 556", "$235 to $260"],
          ["Suppressor for the Duke 556", "$900"],
        ],
      },
    },
    {
      heading: "Owned, picked up or unique: why it matters",
      after: [
        "When one lead buys a gun, both can use it. Each one sets up their own copy, and they don't share ammo.",
        "Small sales come out of your pocket. Anything over about $1,000 is paid from your bank account, so put money in BuckMe before you go shopping.",
      ],
      table: {
        head: ["Type", "Can you change it?", "If you die or get arrested"],
        rows: [
          ["Bought at Ammu-Nation", "Yes", "Get it back from your trunk or a locker"],
          ["Picked up from an enemy", "No", "Gone"],
          ["Unique variant", "No", "Kept once you've found it"],
        ],
      },
      tip: "Long guns can't be hidden under clothes. Keep them in the trunk until you need them.",
    },
    {
      heading: "Why weapon totals differ: 53, 59 or 196",
      table: {
        head: ["Number", "What it counts"],
        rows: [
          ["53", "Guns only"],
          ["59", "One guide's count of everything you can buy"],
          ["66", "Standard weapons in the 100% checklist. You need to find 50"],
          ["196", "Guns, melee, explosives and 130 unique variants"],
        ],
      },
      body: ["None of these is wrong. They count different things."],
    },
    {
      heading: "How much does every gun cost?",
      body: [
        "Buying the 51 guns with a listed price would cost $156,375. Nearly half of that, $68,750, goes on the two machine guns and three launchers.",
        "You don't need to. The 100% checklist asks you to find 50 of 66 standard weapons, not to buy every gun.",
      ],
    },
  ],
  faq: [
    {
      q: "What is the strongest gun in GTA 6?",
      a: "By damage rating, the Hauners H-AT rocket launcher at 9.6. Among normal guns it's the Fairview FF-50 sniper at 8.5.",
    },
    {
      q: "What is the cheapest gun?",
      a: "The Scorpio Nipper .38 at $550. The $700 Girardi ES9 is a much better buy.",
    },
    {
      q: "How many weapons can you carry?",
      a: "Two sidearms, two long guns, one melee weapon and explosives. Spare guns go in your trunk or a locker.",
    },
    {
      q: "Do you lose weapons when you die?",
      a: "You lose guns you don't own. Guns you own can be recovered from your trunk or an Ammu-Nation locker.",
    },
    {
      q: "Is there a stun gun?",
      a: "Yes, the Coil Shocker. It isn't sold, so you have to take one.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The Hawk & Little Morgan as an Ultimate Edition item, from Rockstar's edition page.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested these weapons in the game.",
    },
    {
      kind: "reported",
      usage: "Prices, damage ratings and stores, from guides that list the in-game shop figures.",
    },
    {
      kind: "speculation",
      usage: "None used. Value picks are our own comparison of price and damage.",
    },
  ],
  sources: [
    {
      label: "GAMES.GG - Weapons list with prices and damage",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-weapons-list/",
    },
    {
      label: "KeenGamer - All weapons and how to get them",
      url: "https://www.keengamer.com/articles/guides/gta-6-all-weapons-list-and-how-to-get-them/",
    },
    {
      label: "AlcastHQ - All 196 weapons and variants",
      url: "https://alcasthq.com/gta-6-weapons-list/",
    },
    {
      label: "Mobalytics - Purchasable weapons",
      url: "https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-weapons-list",
    },
    {
      label: "GTABase - Weapon loadouts",
      url: "https://www.gtabase.com/gta-6/articles/gta-6-weapons-loadout-guide",
    },
    {
      label: "Grand Theft Auto Wiki - Ammo and attachment prices",
      url: "https://grandtheftautowiki.com/articles/gta-6-ammu-nation-gun-shop-guide",
    },
  ],
  related: [
    {
      href: "/gta-6-money",
      label: "How to make money in GTA 6",
      desc: "Pay for your loadout early",
    },
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "All gangs and hideouts",
      desc: "Where to find rare guns and loot",
    },
    {
      href: "/gta-6-cheats",
      label: "All 61 cheats",
      desc: "Infinite ammo, no reload and more",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Why a visible gun gets you spotted",
    },
    {
      href: "/gta-6-vehicles",
      label: "Fastest cars in GTA 6",
      desc: "Get away quicker",
    },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Including the 50 weapons you need",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Weapons",
    },
  ],
};
