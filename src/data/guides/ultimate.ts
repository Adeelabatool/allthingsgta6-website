import type { SitePage } from "@/data/pages";

export const ultimatePage: SitePage = {
  path: "/gta-6-ultimate-edition",
  status: "scheduled",
  publishAt: "2026-09-02T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Ultimate Edition: What's Included and Is It Worth It?",
  seoTitle: "GTA 6 Ultimate Edition: What's Included, Worth It?",
  metaDescription:
    "The GTA 6 Ultimate Edition costs $99.99 and adds cars, guns, clothes and shops. See every named item, what it doesn't include, and who should skip it.",
  primaryKeyword: "GTA 6 Ultimate Edition",
  quickAnswer:
    "The GTA 6 Ultimate Edition costs $99.99, which is $20 more than Standard. It adds extra vehicles, revolvers, clothes and special shops. The story and map are the same in both, so you don't miss any story missions by buying Standard.",
  showContents: true,
  intro: ["You can add everything here later with the $20 Ultimate Edition Upgrade."],
  sections: [
    {
      heading: "Everything named in the Ultimate Edition",
      table: {
        head: ["Type", "Items"],
        rows: [
          [
            "Cars and bikes",
            "'95 Grotti Cheetah, '67 Vapid Dominator Buggy, Ganado Retro Build and Jason's Safehouse Vehicles",
          ],
          ["Boats", "Shitzu Squalo"],
          ["Weapons", "Hawk & Little Morgan Revolvers and personalised weapon variants"],
          ["Mod shops", "Rideout Customs and One-Eyed Willie's"],
          [
            "Style",
            "Stock 305 Clothing Store, Sara's Unisex Salon, Electric Fang Tattoo Parlor, Goodtime Gear and Vice City styles",
          ],
          ["Other", "A PTT Youngin$ store and a Classic Car Collection"],
        ],
      },
    },
    {
      heading: "Is the Ultimate Edition worth it?",
      table: {
        head: ["You are", "Buy"],
        rows: [
          ["Playing mainly for the story", "Standard"],
          ["A car collector", "Ultimate"],
          ["Someone who spends hours on clothes and custom cars", "Ultimate"],
          ["Not sure yet", "Standard, then upgrade for $20 if you want more"],
        ],
      },
      body: [
        "The one weapon worth a look is the Hawk & Little Morgan. It has 5.7 damage, close to the $1,800 Duke Mustang you can buy in the game, so it saves money early but doesn't make you stronger overall.",
      ],
      cta: {
        title: "Compare guns before you decide",
        text: "See what the shops sell for in-game cash.",
        href: "/gta-6-weapons",
        label: "All guns and prices",
      },
    },
    {
      heading: "What it doesn't include",
      list: [
        "No extra story missions or a different ending.",
        "No early access. Everyone could play from November 19, 2026.",
        "No disc. Ultimate is digital only.",
        "No online mode. GTA 6 doesn't have one yet.",
      ],
      cta: {
        title: "Still deciding?",
        text: "The two editions side by side.",
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Standard vs Ultimate",
      },
    },
    {
      heading: "How to upgrade from Standard",
      steps: [
        {
          title: "Open your console's store",
          text: "Search for the GTA 6 Ultimate Edition Upgrade.",
        },
        {
          title: "Check the price",
          text: "It's listed at $20 on the US Xbox store and £20 in the UK.",
        },
        {
          title: "Have the game on the same account",
          text: "If you bought the box, redeem the code inside it first.",
        },
        {
          title: "Download and restart",
          text: "The extras are added to your existing game.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How much is GTA 6 Ultimate Edition?",
      a: "$99.99 in the US, £89.99 in the UK and €99.99 in the eurozone.",
    },
    {
      q: "Can you upgrade from Standard to Ultimate?",
      a: "Yes. The upgrade is $20 in the US.",
    },
    {
      q: "Does Ultimate include the Vintage Vice City Pack?",
      a: "It was a free bonus for anyone who bought before November 20, 2026. It's now a separate $4.99 add-on.",
    },
    {
      q: "Is there a physical Ultimate Edition?",
      a: "No. Only Standard is sold in a box, and it holds a download code.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The item names and US price, from Rockstar's edition page.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Upgrade and add-on prices, from sites that checked the stores.",
    },
    {
      kind: "speculation",
      usage: "None used. The buying advice is our own view.",
    },
  ],
  sources: [
    {
      label: "Rockstar Games - Grand Theft Auto VI",
      url: "https://www.rockstargames.com/VI",
    },
    {
      label: "Paradrew - Editions and upgrade price",
      url: "https://paradrew.com/en/gta-6/price/",
    },
    {
      label: "Timesaver - Upgrade price by region",
      url: "https://timesaver.gg/blog/gta-6-price-uk-europe-canada-australia",
    },
    {
      label: "GAMES.GG - Weapon damage and prices",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-weapons-list/",
    },
  ],
  related: [
    {
      href: "/analysis/gta-6-standard-vs-ultimate",
      label: "Standard or Ultimate?",
      desc: "A quick way to decide",
    },
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "All 53 guns",
    },
    {
      href: "/gta-6-vehicles",
      label: "Fastest cars and bikes",
      desc: "Compare them with the bonus cars",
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
  ],
  breadcrumb: [
    {
      label: "GTA 6 Ultimate Edition",
    },
  ],
};
