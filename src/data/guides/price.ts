import type { SitePage } from "@/data/pages";

export const pricePage: SitePage = {
  path: "/gta-6-price",
  status: "scheduled",
  publishAt: "2026-09-01T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Price: Standard and Ultimate Cost in 14 Regions",
  seoTitle: "GTA 6 Price: Standard and Ultimate Cost by Country",
  metaDescription:
    "GTA 6 costs $79.99 for Standard and $99.99 for Ultimate in the US. See prices in the UK, Europe, India, Japan, Australia and more, plus upgrade costs.",
  primaryKeyword: "GTA 6 price",
  quickAnswer:
    "GTA 6 costs $79.99 for the Standard Edition and $99.99 for the Ultimate Edition in the US. In the UK it's £69.99 and £89.99, and in the eurozone €79.99 and €99.99. PS5 and Xbox prices are the same in those markets.",
  showContents: true,
  intro: [
    "Regional prices below were listed on the PlayStation Store on December 3, 2026. Check your own store before buying, because prices can change.",
  ],
  sections: [
    {
      heading: "GTA 6 price by country",
      table: {
        head: ["Region", "Standard", "Ultimate"],
        rows: [
          ["United States", "$79.99", "$99.99"],
          ["United Kingdom", "£69.99", "£89.99"],
          ["Eurozone", "€79.99", "€99.99"],
          ["Canada", "C$109.99", "C$139.99"],
          ["Australia", "A$129.95", "A$159.95"],
          ["India", "₹5,999", "₹7,499"],
          ["Japan", "¥9,800", "¥12,280"],
          ["South Korea", "₩89,800", "₩112,800"],
          ["Taiwan", "NT$2,320", "NT$2,900"],
          ["Brazil", "R$449.90", "R$549.90"],
          ["Turkey", "3,999 TL", "4,999 TL"],
          ["Poland", "349 zł", "429 zł"],
          ["Czechia", "2,009 Kč", "2,499 Kč"],
          ["Ukraine", "₴3,499", "₴4,299"],
        ],
      },
      tip: "US prices don't include sales tax. UK and European prices already include VAT, so they aren't as different as they look.",
      cta: {
        title: "Which edition should you get?",
        text: "See if you can skip the extra $20.",
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Help me choose",
      },
    },
    {
      heading: "What each option includes",
      table: {
        head: ["Option", "US price", "What you get"],
        rows: [
          ["Standard Edition", "$79.99", "The full game"],
          ["Ultimate Edition", "$99.99", "The full game plus extra cars, guns, clothes and shops"],
          ["Ultimate Edition Upgrade", "$20", "The extras only. You need the game"],
          ["Vintage Vice City Pack", "$4.99", "A car, clothes and a weapon pattern. Cosmetic only"],
        ],
      },
      body: [
        "Buying Standard now and upgrading later costs the same as buying Ultimate, so there's no rush.",
      ],
    },
    {
      heading: "Is there a disc version?",
      body: [
        "No. The box contains a download code, not a disc. That means you can't resell it or lend it, and you still need to download the whole game.",
        "Only the Standard Edition comes in a box. Ultimate is digital only.",
      ],
      cta: {
        title: "Check your storage first",
        text: "The download can need up to 212 GB.",
        href: "/gta-6-platforms",
        label: "See console details",
      },
    },
    {
      heading: "Is there a Collector's Edition?",
      body: [
        "Not of the game. Rockstar sells a box of merchandise called the Vice City Collection, reported at about $400, and it doesn't include GTA 6.",
        "A $149.99 Collector's Edition and a $69.99 Standard Edition appeared in shop listings in March 2026. Both were wrong.",
      ],
    },
    {
      heading: "How to avoid paying too much",
      list: [
        "Compare the PlayStation, Xbox and Rockstar stores in your own country first.",
        "Be careful with cheap keys from resellers. PS5 codes only work on an account from the same region.",
        'Don\'t pay extra for "early access" or "PC" copies. Neither exists.',
        "If you're unsure, buy Standard. You can upgrade later.",
      ],
      cta: {
        title: "Playing on PC?",
        text: "Don't buy anything yet. See what's official.",
        href: "/system-requirements",
        label: "PC status",
      },
    },
  ],
  faq: [
    {
      q: "Is GTA 6 on Game Pass?",
      a: "No. It wasn't on Game Pass or PlayStation Plus when checked on December 3, 2026.",
    },
    {
      q: "How much is GTA 6 on PS5?",
      a: "$79.99 for Standard and $99.99 for Ultimate in the US.",
    },
    {
      q: "Is GTA 6 cheaper on Xbox?",
      a: "No. The prices match in the markets we checked.",
    },
    {
      q: "How much is the Ultimate Edition Upgrade?",
      a: "$20 on the US Xbox store.",
    },
    {
      q: "Is there still a pre-order bonus?",
      a: "No. The free Vintage Vice City Pack ended on November 20, 2026. It's now sold separately.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The $79.99 and $99.99 US prices, announced by Take-Two.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Regional, upgrade and add-on prices, from sites that checked the stores.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "Paradrew - Store prices by country, December 3",
      url: "https://paradrew.com/en/gta-6/price/",
    },
    {
      label: "Timesaver - 28 stores compared",
      url: "https://timesaver.gg/blog/gta-6-price-uk-europe-canada-australia",
    },
    {
      label: "GTA Companion - Editions and price",
      url: "https://www.gta-companion.com/guides/editions-price-and-pc",
    },
    {
      label: "Metammo - Editions and the Vice City Collection",
      url: "https://metammo.com/guides/gta-6-price-and-editions",
    },
  ],
  related: [
    {
      href: "/analysis/gta-6-standard-vs-ultimate",
      label: "Standard or Ultimate?",
      desc: "A quick way to decide",
    },
    {
      href: "/gta-6-ultimate-edition",
      label: "What's in the Ultimate Edition",
      desc: "Every named item",
    },
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
    },
    {
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
    },
    {
      href: "/system-requirements",
      label: "GTA 6 on PC",
      desc: "What's official and what isn't",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Price",
    },
  ],
};
