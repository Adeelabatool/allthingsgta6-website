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
      heading: "What do the extras cost compared with the game?",
      table: {
        head: ["Way to play", "US price", "Extras"],
        rows: [
          ["Standard", "$79.99", "None"],
          ["Standard, then upgrade later", "$99.99", "All Ultimate items"],
          ["Ultimate from the start", "$99.99", "All Ultimate items"],
          [
            "Ultimate plus a year of GTA+",
            "About $196",
            "Ultimate items and the GTA+ car, garage and perks",
          ],
        ],
      },
      after: [
        "Ultimate doesn't include GTA+. The Venturas BLVD Elegy and its Crosstown garage belong to the subscription, so paying $99.99 won't get you those.",
      ],
    },
    {
      heading: "Do the Ultimate cars beat the ones you can steal?",
      body: [
        "Not for speed. The fastest normal car, the Truffade Thrax, is free for anyone who can find and steal one. The same goes for the Progen Emerus, which handles better.",
        "What Ultimate gives you is style and an early start. A '95 Cheetah is a good-looking car to have in the first hours, when you'd usually be driving whatever was parked outside.",
      ],
      table: {
        head: ["Item", "Useful for"],
        rows: [
          ["'95 Grotti Cheetah", "Style and early road driving"],
          ["'67 Vapid Dominator Buggy", "Beaches and rough ground"],
          ["Shitzu Squalo", "Getting around the Keys"],
          ["Hawk & Little Morgan", "An early sidearm with 5.7 damage"],
        ],
      },
      cta: {
        title: "Fastest cars in the game",
        text: "None of the top ten needs Ultimate.",
        href: "/gta-6-vehicles",
        label: "See the ranking",
      },
    },
    {
      heading: "Are the special shops worth it?",
      body: [
        "The extra shops are the part customisers will use most. Rideout Customs and One-Eyed Willie's add looks and parts for vehicles. The clothing shop, salon and tattoo studio add styles you can't get in Standard.",
        "None of this changes your damage, your health or your story. If you play in a mask and one outfit, you won't notice it's missing.",
      ],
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
      heading: "The honest case against buying it now",
      body: [
        "Try the game first. The upgrade costs the same $20 later, and by then you'll know if you care about clothes and custom cars.",
      ],
      list: [
        "You save $20 if you never want the extras.",
        "The most useful items matter less every hour, because you earn better ones.",
        "There's no deadline we could find on the upgrade.",
        "If you plan to sell or give the game away, a boxed Standard copy is the only one you can hand over unopened.",
      ],
      cta: {
        title: "Get good gear without paying",
        text: "How to earn your first $10,000 in the game.",
        href: "/gta-6-money",
        label: "Money guide",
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
    {
      heading: "Where do the items appear in the game?",
      body: [
        "Some vehicles are listed as being at Jason's safehouse, so they're waiting in Key Lento. The shops are places on the map, so the city ones only help once the story takes you to Vice City.",
        "If something is missing, try these in order:",
      ],
      steps: [
        {
          title: "Check the right account",
          text: "The edition belongs to the account that bought it.",
        },
        {
          title: "Restart the game",
          text: "New add-ons load when the game starts.",
        },
        {
          title: "Check your chapter",
          text: "City shops won't help you while the story keeps you in the Keys.",
        },
        {
          title: "Update",
          text: "Install the latest version before you contact support.",
        },
      ],
    },
    {
      heading: "Ultimate, Vintage Pack and GTA+ are three different things",
      table: {
        head: ["Name", "How you pay", "What it is"],
        rows: [
          ["Ultimate Edition", "Once", "Vehicles, weapons, shops and styles"],
          ["Vintage Vice City Pack", "Once, $4.99", "Retro car, clothes and weapon pattern"],
          ["GTA+", "Every month", "Elegy, garage, discounts and travel perks"],
        ],
      },
      tip: "Only GTA+ keeps charging you. Check its renewal setting, even if you got the first month free.",
    },
    {
      heading: "Three quick questions to decide",
      steps: [
        {
          title: "Will you change your outfit more than ten times?",
          text: "If not, the clothing shops, salon and tattoo studio won't matter to you.",
        },
        {
          title: "Do you like driving classic cars more than fast ones?",
          text: "If yes, Ultimate is aimed at you.",
        },
        {
          title: "Would you be annoyed to pay $20 later?",
          text: "The price is the same, so waiting only costs you a few minutes.",
        },
      ],
    },
    {
      heading: "The complaint to know about",
      body: [
        "One common complaint isn't about the items themselves. It's that people who paid $99.99 still don't get the GTA+ car, which needs a monthly payment. That's a fair point to know before you buy.",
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
    {
      q: "Is Ultimate needed for the platinum trophy?",
      a: "Nothing on the 100% checklist asks for an Ultimate item.",
    },
    {
      q: "Does Ultimate include GTA+?",
      a: "No. GTA+ is a separate monthly subscription.",
    },
    {
      q: "Do you get a garage with Ultimate?",
      a: "Yes, by reports. Paradise Garage in Grassrivers is listed as free for Ultimate owners from Chapter 2.",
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
