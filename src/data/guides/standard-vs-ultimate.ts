import type { AnalysisArticle } from "@/data/analysis";

export const standardVsUltimate: AnalysisArticle = {
  slug: "gta-6-standard-vs-ultimate",
  title: "GTA 6 Standard vs Ultimate Edition: Which Should You Buy?",
  hook: "Most players should buy Standard. You can add the extras later for $20.",
  status: "scheduled",
  publishAt: "2026-09-03T13:00:00Z",
  date: "2026-09-03",
  lastVerified: "2026-12-26",
  seoTitle: "GTA 6 Standard vs Ultimate: Which Should You Buy?",
  metaDescription:
    "GTA 6 Standard is $79.99 and Ultimate is $99.99. The story is the same in both. See the differences side by side and decide in under a minute.",
  quickAnswer:
    "Buy Standard for $79.99 unless you love collecting cars and clothes. Both editions have the same story, map and ending. Ultimate costs $99.99, and you can upgrade later for $20, so choosing Standard first costs you nothing.",
  showContents: true,
  sections: [
    {
      heading: "GTA 6 Standard vs Ultimate side by side",
      table: {
        head: ["Feature", "Standard", "Ultimate"],
        rows: [
          ["US price", "$79.99", "$99.99"],
          ["Full story and map", "Yes", "Yes"],
          ["Same story missions and ending", "Yes", "Yes"],
          ["Extra cars, bikes and boats", "No", "Yes"],
          ["Extra revolvers and weapon looks", "No", "Yes"],
          ["Extra mod shops, clothes and tattoos", "No", "Yes"],
          ["Sold in a box", "Yes, with a code", "No, digital only"],
          ["Early access", "No", "No"],
        ],
      },
    },
    {
      heading: "Decide in one minute",
      steps: [
        {
          title: "Do you mainly want the story?",
          text: "Buy Standard. Nothing in the story is held back.",
        },
        {
          title: "Do you want a boxed gift?",
          text: "Buy Standard. It's the only one sold in a box.",
        },
        {
          title: "Do you spend hours customising cars and outfits?",
          text: "Buy Ultimate. The extra shops and vehicles are made for you.",
        },
        {
          title: "Still not sure?",
          text: "Buy Standard and play Chapter 1. Upgrade later if you miss the extras.",
        },
      ],
      cta: {
        title: "Check the price where you live",
        text: "14 regions, both editions.",
        href: "/gta-6-price",
        label: "See local prices",
      },
    },
    {
      heading: "Does Ultimate make the game easier?",
      body: [
        "A little, at the start. Free cars and a strong revolver save some early cash. But cars can be stolen for nothing, and good guns are cheap: four of the best value ones cost $3,600 in the game.",
        "By Chapter 3, one jewelry store robbery can pay more than all of that.",
      ],
      cta: {
        title: "Get rich without paying extra",
        text: "The best in-game money method for each chapter.",
        href: "/gta-6-money",
        label: "Money guide",
      },
    },
    {
      heading: "What you can still add later",
      table: {
        head: ["Add-on", "US price"],
        rows: [
          ["Ultimate Edition Upgrade", "$20"],
          ["Vintage Vice City Pack", "$4.99"],
        ],
      },
      body: [
        "The Vintage Vice City Pack used to be a free bonus with both editions. That ended on November 20, 2026, so it shouldn't affect your choice now.",
      ],
      cta: {
        title: "See every Ultimate item",
        text: "Cars, boats, guns and shops by name.",
        href: "/gta-6-ultimate-edition",
        label: "Full item list",
      },
    },
  ],
  faq: [
    {
      q: "Is GTA 6 Ultimate Edition worth it?",
      a: "For collectors and customisers, yes. For story players, no.",
    },
    {
      q: "Do you miss missions with Standard?",
      a: "No story missions. Ultimate adds some special shops and jobs around them.",
    },
    {
      q: "Can you upgrade later?",
      a: "Yes, for $20 in the US.",
    },
    {
      q: "Which edition is better for a gift?",
      a: "Standard, because it comes in a box. Make sure the person has a PS5 or Xbox Series console.",
    },
  ],
  related: [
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
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
      type: "pillar",
    },
    {
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
      type: "pillar",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
      type: "pillar",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
      type: "pillar",
    },
  ],
  sources: [
    {
      label: "Paradrew - Editions, upgrade and add-on prices",
      url: "https://paradrew.com/en/gta-6/price/",
    },
    {
      label: "GTA Companion - What the extra $20 buys",
      url: "https://www.gta-companion.com/guides/editions-price-and-pc",
    },
    {
      label: "Rockstar Games - Grand Theft Auto VI",
      url: "https://www.rockstargames.com/VI",
    },
  ],
};
