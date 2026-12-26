import type { AnalysisArticle } from "@/data/analysis";

export const mapVsGta5: AnalysisArticle = {
  slug: "gta-6-map-vs-gta-5",
  title: "GTA 6 Map vs GTA 5 Map: Real Size Difference Explained",
  hook: "GTA 6's map has about 1.6 to 1.8 times the land of GTA 5's.",
  status: "scheduled",
  publishAt: "2026-09-28T13:00:00Z",
  date: "2026-09-26",
  lastVerified: "2026-12-26",
  seoTitle: "GTA 6 Map vs GTA 5: Real Size Difference Explained",
  metaDescription:
    "Is the GTA 6 map really twice as big as GTA 5? Compare land area, length, width, towns and terrain, with the measurements behind each claim.",
  quickAnswer:
    "The GTA 6 map has about 1.6 to 1.8 times as much land as GTA 5. Rockstar says about twice as big, which fits if you count the sea. The bigger change is that GTA 6 spreads several towns across five counties instead of one big city.",
  showContents: true,
  sections: [
    {
      heading: "GTA 6 vs GTA 5 map size",
      image: {
        url: "/images/guides/gta-6-map-size-chart.svg",
        alt: "Bar chart of land area: GTA 5 about 49.7 square kilometres, GTA 6 between 81 and 90 square kilometres in three separate measurements",
        width: 1200,
        height: 800,
        credit: "Chart by AllThingsGTA6 from published measurements. Land only.",
      },
      table: {
        head: ["Measure", "GTA 5", "GTA 6", "Difference"],
        rows: [
          [
            "Land area",
            "About 50 km² (19 sq mi)",
            "81 to 90 km² (31 to 35 sq mi)",
            "1.6 to 1.8 times",
          ],
          ["North to south", "10.8 km", "17.6 km", "1.6 times"],
          ["East to west", "7.3 km", "12.3 km", "1.7 times"],
          ["Rockstar's own claim", "-", "-", "About 2 times"],
        ],
      },
      tip: "Rockstar has never published an area. Every figure in square miles or kilometres is a measurement by a site or a fan.",
      cta: {
        title: "Want the full map breakdown?",
        text: "All five counties, every town and the real Florida places behind them.",
        href: "/gta-6-map",
        label: "Open the map guide",
      },
    },
    {
      heading: "Is GTA 6 really twice as big?",
      body: [
        "It depends on what you count. On land alone, no: the measurements give 1.6 to 1.8 times. Count the coast and sea, and it comes out at about two times or slightly more.",
        'So the "twice as big" headline and the "only 1.6 times" headline can both be true.',
      ],
    },
    {
      heading: "What fills the space",
      body: [
        "Size is only half the story. GTA 5 has one city, then desert and mountains. GTA 6 breaks up its space more.",
      ],
      table: {
        head: ["Feature", "GTA 5", "GTA 6"],
        rows: [
          ["State", "San Andreas", "Leonida"],
          ["Main city", "Los Santos", "Vice City"],
          [
            "Other areas",
            "Blaine County",
            "Five counties, with swamp, islands, coast, farmland and forest",
          ],
          [
            "Smaller towns",
            "Sandy Shores, Paleto Bay, Grapeseed",
            "Hamlet, Port Gellhorn, Key Lento, Ambrosia, Watson Bay and more",
          ],
          ["Water", "Ocean around the edge", "Ocean, bays, lakes and rivers through the middle"],
          ["High ground", "Mount Chiliad", "Mount Kalaga, with red canyon and cliffs"],
          ["Based on", "Los Angeles and Southern California", "Miami and Florida"],
        ],
      },
    },
    {
      heading: "City size: Vice City vs Los Santos",
      body: [
        "Rockstar North's Rob Nelson has said Vice City alone is about twice the size of Los Santos. That's a developer comparison, and we found no independent measurement of the city by itself.",
        "Our [Vice City guide](/wiki/map/vice-city) lists the districts.",
      ],
    },
    {
      heading: "Which size figure should you trust?",
      body: [
        "Use the land figures if you care about driving. They come from Rockstar's own printed map, which shows a scale of one inch to half a mile. Hub of GTA measured 81 km² that way, and a separate community database got 82.7 km², about 2% apart.",
        "Be careful with 175 km². That number is the map's full rectangle, 16 km by 10.9 km, with all the sea inside it. Comparing it with GTA 5's land alone makes GTA 6 look 3.5 times bigger, which is wrong.",
      ],
      table: {
        head: ["If a site says", "It's probably measuring"],
        rows: [
          ["31 to 32 square miles", "Land only"],
          ["35 square miles", "Land with the islands"],
          ["60 to 70 square miles", "The whole map, sea included"],
          ["Twice GTA 5", "Rockstar's own comparison"],
        ],
      },
    },
    {
      heading: "What the difference means when you play",
      list: [
        "Longer trips. Bonanza in the north to Key Lento in the south is about 9 miles in a straight line, so plan jobs by area.",
        "Boats matter more. Water cuts through the middle of the map, so a boat can be shorter than the road.",
        "More places to hide. Swamp and woodland give you cover that Blaine County's desert didn't.",
        "Your home area changes. The story moves you from the Keys to Port Gellhorn, then to Vice City.",
      ],
      cta: {
        title: "New to Leonida?",
        text: "See what's in each town before you drive across the state.",
        href: "/gta-6-locations",
        label: "Browse all towns",
      },
    },
  ],
  faq: [
    { q: "Is GTA 6's map bigger than GTA 5's?", a: "Yes, by about 1.6 to 1.8 times on land." },
    {
      q: "Is GTA 6's map bigger than Red Dead Redemption 2's?",
      a: "Yes. Rockstar describes it as about three times that map.",
    },
    {
      q: "Does GTA 6 have more cities than GTA 5?",
      a: "Both have one large city. GTA 6 has more small towns, spread over five counties.",
    },
    { q: "Can you visit Los Santos in GTA 6?", a: "No. The game takes place in Leonida." },
  ],
  related: [
    {
      type: "pillar",
      href: "/gta-6-map",
      label: "GTA 6 map guide",
      desc: "Counties, towns and real places",
    },
    {
      type: "pillar",
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "Everything else that changed",
    },
    {
      type: "wiki",
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "Every named area and its Miami match",
    },
    {
      type: "pillar",
      href: "/gta-6-locations",
      label: "All towns in Leonida",
      desc: "What you'll find in each one",
    },
    {
      type: "pillar",
      href: "/gta-6-vehicles",
      label: "Fastest cars and bikes",
      desc: "Cross the map quicker",
    },
    {
      type: "pillar",
      href: "/gta-6-missions",
      label: "Missions and chapters",
      desc: "Which area each chapter uses",
    },
  ],
  sources: [
    {
      label: "Hub of GTA - Measuring the official map",
      url: "https://hubofgta.com/news/gta-6-map-size",
    },
    {
      label: "Daily Game - Map size, counties and developer quotes",
      url: "https://www.dailygame.net/gta-6-map/",
    },
    { label: "Beebom - GTA 6 map and GTA 5 comparison", url: "https://beebom.com/gta-6-map/" },
    {
      label: "OpenLeonida - Real-life locations",
      url: "https://openleonida.com/guides/gta-vi-locations-real-life/",
    },
  ],
};
