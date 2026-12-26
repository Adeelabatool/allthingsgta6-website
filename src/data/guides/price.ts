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
      heading: "Where does Ultimate cost the most extra?",
      body: [
        "We worked out how much more Ultimate costs than Standard in each region. In the US it's 25%. UK buyers pay the biggest jump.",
      ],
      table: {
        head: ["Region", "Ultimate costs this much more"],
        rows: [
          ["United Kingdom", "28.6%"],
          ["Canada", "27.3%"],
          ["South Korea", "25.6%"],
          ["Japan", "25.3%"],
          ["United States", "25%"],
          ["Eurozone", "25%"],
          ["India", "25%"],
          ["Turkey", "25%"],
          ["Taiwan", "25%"],
          ["Czechia", "24.4%"],
          ["Australia", "23.1%"],
          ["Poland", "22.9%"],
          ["Ukraine", "22.9%"],
          ["Brazil", "22.2%"],
        ],
      },
      tip: "If you're in the UK or Canada, the extras are worth slightly less for your money than in most places. In Brazil, Ukraine, Poland and Australia they're worth slightly more.",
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
      heading: "Extra costs to know about",
      body: [
        "You can play the whole story without spending anything after the game itself. These are all optional.",
      ],
      table: {
        head: ["Extra", "Price", "Do you need it?"],
        rows: [
          ["GTA+", "$7.99 a month", "No. It adds a car, a garage and discounts"],
          ["Ultimate Edition Upgrade", "$20", "No. Cosmetic items, cars and shops"],
          ["Vintage Vice City Pack", "$4.99", "No. Looks only"],
          ["Limited-edition controller", "$84.99", "No. Any DualSense works"],
        ],
      },
      after: [
        "Digital copies bought at launch came with a free month of GTA+. It renews by itself at $7.99 unless you cancel, which is the easiest way to pay for something you didn't want.",
      ],
    },
    {
      heading: "Digital or boxed: which is better value?",
      table: {
        head: ["Question", "Digital", "Boxed"],
        rows: [
          ["What you get", "The game on your account", "A code in a box"],
          ["Download needed", "Yes", "Yes"],
          ["Can you resell it?", "No", "Not after the code is used"],
          ["Good for a gift", "A store gift card is safer", "Yes"],
          ["Ultimate available?", "Yes", "No, Standard only"],
        ],
      },
      cta: {
        title: "Which edition suits you?",
        text: "See everything that's different.",
        href: "/gta-6-ultimate-edition",
        label: "What Ultimate adds",
      },
      after: [
        "A boxed copy can still be cheaper if a shop discounts it. Just remember that a used box is worthless once its code has been redeemed, so never buy one second-hand.",
      ],
    },
    {
      heading: "Will GTA 6 get cheaper soon?",
      body: [
        "Nobody can say for certain, and we found no announced discount. The game sold about 61 million copies in its first 25 days by one estimate, so there's little pressure to cut the price.",
        "If you want to save money, wait for a sale at a physical shop first. Shops can discount boxed stock on their own, while the PlayStation and Xbox stores follow the publisher.",
      ],
      cta: {
        title: "See the sales figures",
        text: "Official numbers and estimates, kept apart.",
        href: "/news/gta-6-sales",
        label: "How much it has sold",
      },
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
    {
      heading: "Is GTA 6 more expensive than other games?",
      body: [
        "At $79.99, it costs $10 more than the $69.99 that many big PS5 and Xbox games have charged. It isn't the first game at that price, but it's the biggest.",
        "Cost per hour gives a different picture. The story takes 50 to 65 hours, so Standard works out at about $1.20 to $1.60 an hour. If you go for 100%, it's well under $1.",
      ],
      table: {
        head: ["How you play", "Hours", "Cost per hour, Standard"],
        rows: [
          ["Story only", "50 to 65", "$1.23 to $1.60"],
          ["Story and side content", "70 to 100", "$0.80 to $1.14"],
          ["100%", "100 to 200", "$0.40 to $0.80"],
        ],
      },
    },
    {
      heading: "Can you get a refund?",
      body: [
        "Digital refunds are limited, so choose your edition before you pay. PlayStation usually won't refund a game once you've started downloading or playing it. Xbox looks at each request and may refuse if you've played for long.",
        "For a boxed copy, shops normally won't take it back once the code has been seen or used. Check the rules where you live, because some countries give you more rights.",
      ],
    },
    {
      heading: "What to check before you pay",
      steps: [
        {
          title: "Your console",
          text: "It must be a PS5 or Xbox Series X|S. Xbox One needs streaming.",
        },
        {
          title: "Your free space",
          text: "Up to 212 GB.",
        },
        {
          title: "Your account's region",
          text: "Add-ons and codes must match it.",
        },
        {
          title: "Your edition",
          text: "Choose Standard if you aren't sure.",
        },
      ],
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
    {
      q: "Is the price the same digitally and in a box?",
      a: "The list price is the same in the US. Shops can run their own discounts on boxed copies.",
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
