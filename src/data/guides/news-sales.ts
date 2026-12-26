import type { NewsItem } from "@/data/news";

export const newsSales: NewsItem = {
  slug: "gta-6-sales",
  title: "GTA 6 Sales: How Many Copies It Has Sold and How Much It Has Made",
  summary: "Official figures, estimates and sales by country, with a clear line between them.",
  category: "release-updates",
  date: "2026-12-26",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  schemaType: "NewsArticle",
  seoTitle: "GTA 6 Sales: Copies Sold and Money Made So Far",
  metaDescription:
    "GTA 6 has sold an estimated 61.4 million copies and made about $5.4 billion. See Take-Two's official numbers, the estimates and sales by country.",
  quickAnswer:
    "GTA 6 had sold about 61.4 million copies and made $5.4 billion by December 14, 2026, according to Alinea Analytics. That's an estimate. The last official figures are from November 20, when Take-Two reported $3.79 billion in day-one sales and 32.5 million copies sold before release.",
  showContents: true,
  intro: [
    "Many sites mix official numbers with estimates. We keep them apart, so you can see which ones the company itself has stood behind.",
  ],
  sections: [
    {
      heading: "Official GTA 6 sales figures",
      body: ["These come from Take-Two, which owns Rockstar."],
      table: {
        head: ["Figure", "Number", "Published"],
        rows: [
          ["Day-one retail sales", "$3.79 billion", "November 20, 2026"],
          ["Copies sold before release", "32.5 million", "November 20, 2026"],
          ["GTA series total, with GTA 6", "About 480 million", "November 20, 2026"],
        ],
      },
      tip: "The 32.5 million doesn't include launch day. So it isn't a \"first-day sales\" figure, even though it's often called that.",
    },
    {
      heading: "GTA 6 sales estimates over time",
      table: {
        head: ["Date", "Copies", "Money", "Source"],
        rows: [
          ["November 22", "44.9 million", "Over $4 billion", "Alinea Analytics"],
          ["First week", "53 million", "About $4.7 billion", "Alinea Analytics"],
          ["End of November", "58.5 million", "$5 billion", "GameDiscoverCo"],
          ["December 10", "60 million", "Not given", "Alinea Analytics"],
          ["December 14", "61.4 million", "$5.4 billion", "Alinea Analytics"],
        ],
      },
      after: [
        "The firms don't agree exactly, because each uses its own method. For the launch weekend, Sensor Tower said 47 million where Alinea said 44.9 million. Treat them all as good guesses.",
      ],
    },
    {
      heading: "What the numbers tell us",
      body: ["We did some simple maths on Alinea's estimates."],
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["How much of the total came in the first four days?", "About 73%"],
          ["Average spend per copy", "About $88"],
          ["Copies sold per day, December 10 to 14", "About 350,000"],
        ],
      },
      cta: {
        title: "Which edition did you need?",
        text: "Most players should buy Standard. Here's why.",
        href: "/analysis/gta-6-standard-vs-ultimate",
        label: "Compare editions",
      },
      after: [
        "The average of $88 sits between the $79.99 Standard price and the $99.99 Ultimate price. That suggests a good share of buyers paid for Ultimate, although regional prices and taxes blur the picture.",
        "Sales slowed after launch, as they always do. But 350,000 copies a day in week four would still be a strong launch week for many games.",
      ],
    },
    {
      heading: "PS5 or Xbox: where did it sell best?",
      body: [
        "PS5, by a long way. Estimates put it at 76% to 77% of sales. After one week, that meant about 40 million copies on PS5 and 13 million on Xbox.",
        "Sony also said more than 39 million different PS5 players started the game in its first four days. That's players and not copies, because one copy can be used by several people in a home.",
      ],
      cta: {
        title: "How does it run on each?",
        text: "Resolution, frame rate and storage side by side.",
        href: "/gta-6-platforms",
        label: "Compare consoles",
      },
    },
    {
      heading: "GTA 6 sales by country",
      body: [
        "These figures only count boxed copies, and most people bought it digitally. They show how each market compares with its own history.",
      ],
      table: {
        head: ["Country", "Boxed sales", "What it means"],
        rows: [
          ["France", "1,046,000 in week one", "Second-biggest launch there, after GTA 5"],
          ["Spain", "322,650 at launch", "A record for the country's chart"],
          ["Japan", "248,883 in two weeks", "Four in five of those sold in the first four days"],
          [
            "United Kingdom",
            "£32 million in three days",
            "Biggest boxed launch since FIFA 20 in 2019",
          ],
          [
            "United States",
            "No number given",
            "Biggest boxed launch since Zelda: Tears of the Kingdom in 2023",
          ],
        ],
      },
    },
    {
      heading: "GTA 6 vs GTA 5 and Red Dead Redemption 2",
      table: {
        head: ["Game", "Early sales", "Total so far"],
        rows: [
          ["GTA 6", "32.5 million before release", "About 61.4 million (estimate)"],
          ["GTA 5", "11.2 million in 24 hours", "About 235 million"],
          ["Red Dead Redemption 2", "17 million in 8 days", "Over 89 million"],
        ],
      },
      cta: {
        title: "How do the games compare?",
        text: "Map, story, police and online.",
        href: "/analysis/gta-6-vs-gta-5-comparison",
        label: "GTA 6 vs GTA 5",
      },
      after: [
        "Be careful with the early figures. They don't measure the same thing. GTA 5's number is one day of sales, and Red Dead's counts copies sent to shops.",
        "GTA 6 still has a long way to go to pass GTA 5. That total took 13 years, three console generations, a PC version and GTA Online.",
      ],
    },
    {
      heading: "Is GTA 6 the biggest launch ever?",
      body: [
        "Take-Two calls it the biggest entertainment launch in history. By day-one retail sales, $3.79 billion is far above anything we've seen reported for a game.",
        "Two things are worth remembering. Money totals aren't adjusted for inflation, so older films and games look smaller than they were. And day-one sales here include months of pre-orders, because those all count when the game comes out.",
      ],
    },
    {
      heading: "When will we get new official numbers?",
      body: [
        "The next likely time is Take-Two's next quarterly results, which will cover the holiday period. Companies can also announce a milestone at any time.",
        "When a new official figure appears, it will replace the estimates here. Until then, don't trust a page that says GTA 6 has \"officially\" sold 60 million. Take-Two hasn't said that.",
      ],
    },
    {
      heading: "What the experts expected before launch",
      table: {
        head: ["Forecast", "Prediction", "How it turned out"],
        rows: [
          ["Newzoo", "37 to 51 million copies in week one", "Estimates say about 53 million"],
          ["Wells Fargo", "65 million by March 2027", "About 61 million by mid-December"],
        ],
      },
      after: [
        "Both forecasts looked bold before launch, and both turned out too low or nearly beaten early. If the estimates are right, GTA 6 did in four weeks almost what one bank expected in four months.",
      ],
    },
    {
      heading: "How fast is it selling now?",
      table: {
        head: ["Period", "Copies added", "Per day"],
        rows: [
          ["First four days", "44.9 million", "11.2 million"],
          ["Rest of week one", "8.1 million", "2 to 3 million"],
          ["December 10 to 14", "1.4 million", "About 350,000"],
        ],
      },
      after: [
        "The first figure includes months of pre-orders, so it isn't a normal daily rate. The drop after that is the usual shape for a big game.",
        "What matters for the long run is how slowly it falls from here. GTA 5 kept selling for more than ten years, helped by GTA Online.",
      ],
    },
    {
      heading: "Common mistakes in sales stories",
      list: [
        "Mixing up copies sold with players. One copy can have several players.",
        "Adding pre-orders on top of launch sales. They're already included.",
        'Calling estimates "confirmed" because a big website repeated them.',
        "Comparing boxed sales with older games, when most people now buy digitally.",
      ],
    },
    {
      heading: "How are estimates made?",
      list: [
        "Digital stores: firms watch rankings, reviews and player samples, then scale them up.",
        "Shops: companies such as Circana and NielsenIQ collect data from stores.",
        "Player counts: Sony and Microsoft can see who starts the game, but they rarely publish it.",
        "Company reports: only Take-Two knows the true total.",
      ],
      after: ["That's why two honest firms can be several million copies apart."],
    },
  ],
  faq: [
    {
      q: "How many copies has GTA 6 sold?",
      a: "About 61.4 million by December 14, 2026, by Alinea's estimate. The last official number was 32.5 million before release.",
    },
    {
      q: "How much money has GTA 6 made?",
      a: "About $5.4 billion by the same estimate. Take-Two confirmed $3.79 billion for day one.",
    },
    {
      q: "Has GTA 6 outsold GTA 5?",
      a: "No. GTA 5 has sold about 235 million copies since 2013.",
    },
    {
      q: "Did GTA 6 sell better on PS5 or Xbox?",
      a: "PS5, with about three-quarters of sales by every estimate we found.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "Day-one sales, copies sold before release and series totals, from Take-Two.",
    },
    {
      kind: "reported",
      usage:
        "Everything after November 20, from Alinea Analytics, GameDiscoverCo, Sensor Tower and national charts.",
    },
    {
      kind: "speculation",
      usage: "The averages and percentages are our own maths, based on those estimates.",
    },
  ],
  sources: [
    {
      label: "GTA 6 Player Count - Sales tracker with sources",
      url: "https://gta6playercount.com/sales/",
    },
    {
      label: "VICE - December sales update",
      url: "https://www.vice.com/en/article/gta-6-sales-so-far-december-2026/",
    },
    {
      label: "TheClick - Revenue and sales",
      url: "https://www.theclick.gg/gta-6-revenue-and-sales/",
    },
    {
      label: "GTA BOOM - The 60 million estimate",
      url: "https://www.gtaboom.com/gta-6-is-estimated-to-have-sold-60-million-copies-in-three-weeks-fe1a",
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
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
      type: "pillar",
    },
    {
      href: "/news/gta-6-game-awards-2026",
      label: "Eight Game Awards",
      desc: "What it won, and the one it lost",
      type: "pillar",
    },
    {
      href: "/gta-6-release-date",
      label: "GTA 6 release date",
      desc: "How the date moved",
      type: "pillar",
    },
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
      type: "pillar",
    },
    {
      href: "/news/gta-6-patch-notes",
      label: "All GTA 6 updates",
      desc: "What each one fixed",
      type: "pillar",
    },
  ],
};
