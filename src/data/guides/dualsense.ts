import type { NewsItem } from "@/data/news";

export const dualsense: NewsItem = {
  slug: "gta-6-limited-edition-dualsense-controller",
  title: "GTA 6 DualSense Controller: Price, Stock and Black vs White",
  summary:
    "Sony's two GTA 6 controllers cost $84.99 and are mostly sold out. Here's how they differ, where stock appears, and whether you need one.",
  category: "release-updates",
  date: "2026-09-10",
  lastVerified: "2026-12-26",
  schemaType: "Article",
  seoTitle: "GTA 6 DualSense Controller: Price, Stock and Restocks",
  metaDescription:
    "The GTA 6 DualSense controllers cost $84.99, £74.99 or €84.99. See black vs white, where restocks appear, and how to avoid paying a reseller.",
  heroImage: {
    url: "https://blog.playstation.com/uploads/2026/09/d839f6d8bdb082ff7b1abe44ca635ee2648003fd.jpg",
    alt: "GTA VI Black Limited Edition DualSense wireless controller",
    credit: "Image: Sony Interactive Entertainment / PlayStation Blog",
  },
  quickAnswer:
    "Sony sells two GTA 6 DualSense controllers for PS5, one black and one white, at $84.99, £74.99 or €84.99. Both are limited and often sold out. You don't need one to play, because every DualSense supports the same features in the game.",
  showContents: true,
  intro: ["Stock changes by the hour. This was checked in the week before December 26, 2026."],
  sections: [
    {
      heading: "GTA 6 controller price and stock",
      table: {
        head: ["Detail", "White", "Black"],
        rows: [
          ["US price", "$84.99", "$84.99"],
          ["UK price", "£74.99", "£74.99"],
          ["Europe price", "€84.99", "€84.99"],
          ["Japan price", "¥12,480", "¥12,480"],
          ["Sold at", "PlayStation Direct and other shops", "PlayStation Direct only, in the US"],
          [
            "Recent stock",
            "Short restocks at Target and Amazon",
            "Out of stock at PlayStation Direct",
          ],
        ],
      },
      tip: "White is much easier to find, because more shops sell it. If you only want a GTA 6 controller, look for that one.",
    },
    {
      heading: "Black or white: what's the difference?",
      body: [
        "The price and features are the same. White is based on Vice City's beaches in daylight, and black on its nightlife. Both have a colour-shifting finish and palm trees moulded into the shell.",
      ],
      image: {
        url: "https://blog.playstation.com/uploads/2026/09/8a2e0b5c957338fb0f63660e15390af3d52fadd0.jpg",
        alt: "GTA VI White Limited Edition DualSense wireless controller",
        credit: "Image: Sony Interactive Entertainment / PlayStation Blog",
      },
    },
    {
      heading: "How to catch a restock",
      steps: [
        {
          title: "Know the real price",
          text: "It's $84.99. If a listing is far higher, it's a reseller.",
        },
        {
          title: "Check shops near you",
          text: "Target's website and its local stores can differ. One can have stock when the other is sold out.",
        },
        {
          title: "Move quickly",
          text: "One tracker found that half of the last 25 Target restocks sold out within two hours.",
        },
        {
          title: "Try Amazon and PlayStation Direct",
          text: "White has come back to Amazon in December. Black is mainly a PlayStation Direct item.",
        },
      ],
    },
    {
      heading: "Do you need this controller for GTA 6?",
      body: [
        "No. The game supports vibration and adaptive triggers on any PS5 DualSense controller. The limited edition only changes the look.",
        "It works with your other PS5 games too, because it's a normal DualSense inside.",
      ],
      cta: {
        title: "Spend the money on the game instead?",
        text: "See what the $20 Ultimate upgrade adds.",
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Compare editions",
      },
    },
    {
      heading: "Is there an Xbox version?",
      body: ["These two are Sony controllers for PS5. We haven't confirmed an official Xbox one."],
      cta: {
        title: "Playing on Xbox?",
        text: "Compare how GTA 6 looks and runs on each console.",
        href: "/gta-6-platforms",
        label: "Compare consoles",
      },
    },
  ],
  faq: [
    {
      q: "How much is the GTA 6 controller?",
      a: "$84.99 in the US, £74.99 in the UK and €84.99 in Europe.",
    },
    {
      q: "Is the GTA 6 controller sold out?",
      a: "Usually, but white has had short restocks through December 2026.",
    },
    {
      q: "Does the controller include the game?",
      a: "No. The game is sold separately.",
    },
    {
      q: "Will Sony make more?",
      a: "Sony describes them as limited and hasn't said how many were made.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "Prices, design and where each colour is sold, from Sony's announcement.",
    },
    {
      kind: "reported",
      usage: "Stock and restock patterns, from stock trackers. These change quickly.",
    },
  ],
  sources: [
    {
      label: "PlayStation Blog - GTA VI Limited-Edition controllers",
      url: "https://blog.playstation.com/2026/09/03/first-look-at-the-grand-theft-auto-vi-limited-edition-dualsense-wireless-controllers/",
    },
    {
      label: "TrackaLacker - Price and stock",
      url: "https://www.trackalacker.com/articles/news/gta-6-dualsense-controller-preorder-where-to-buy",
    },
    {
      label: "BackInStockNow - Restock history",
      url: "https://backinstocknow.com/gta-vi-dualsense",
    },
    {
      label: "GTA.media - Prices by region",
      url: "https://gta.media/gta-6-controller/",
    },
  ],
  related: [
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
      type: "pillar",
    },
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
      type: "pillar",
    },
    {
      href: "/gta-6-ultimate-edition",
      label: "What's in the Ultimate Edition",
      desc: "Every named item",
      type: "pillar",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
      type: "pillar",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
      type: "pillar",
    },
    {
      href: "/gta-6-cheats",
      label: "All 61 cheats",
      desc: "Search any code",
      type: "pillar",
    },
  ],
};
