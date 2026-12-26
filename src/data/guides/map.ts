import type { SitePage } from "@/data/pages";

export const mapPage: SitePage = {
  path: "/gta-6-map",
  status: "scheduled",
  publishAt: "2026-09-07T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Map: Size, Counties, Cities and Real-Life Locations",
  seoTitle: "GTA 6 Map: Size, Counties, Cities, Real Locations",
  metaDescription:
    "The GTA 6 map has five counties and about 31 square miles of land. See every county and town, why size figures differ, and the real Florida places behind them.",
  primaryKeyword: "GTA 6 map",
  quickAnswer:
    "The GTA 6 map is the state of Leonida, split into five counties: Vice-Dale, Mariana, Kelly, Leonard and Lummox. It has about 31 square miles (81 km²) of land, roughly 1.6 times GTA 5. Rockstar says it is about twice as big overall.",
  showContents: true,
  intro: [
    "You will see sizes from 31 to 70 square miles online. Most of them aren't wrong. They measure different things, and we explain which is which below.",
  ],
  sections: [
    {
      heading: "GTA 6 map facts",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Where is it set?", "Leonida, a fictional Florida"],
          ["Counties", "5"],
          ["Main regions", "6"],
          ["Main city", "[Vice City](/wiki/map/vice-city), based on Miami"],
          ["Land area", "About 31 sq mi (81 km²), measured from the official map"],
          ["Whole map with sea", "About 67 sq mi (175 km²)"],
          ["Official size figure", "None published. Rockstar only gives comparisons"],
        ],
      },
    },
    {
      heading: "All five counties and their towns",
      cta: {
        title: "What's in each town?",
        text: "Gangs, shops, landmarks and the chapter that takes you there.",
        href: "/gta-6-locations",
        label: "Browse the towns",
      },
      table: {
        head: ["County", "Where", "Towns and places in it"],
        rows: [
          [
            "Vice-Dale County",
            "Southeast",
            "Vice City, Vice Beach, Tequesta, Port Vice City, Starfish Island",
          ],
          [
            "Mariana County",
            "Southwest and the Keys",
            "Hamlet, Watson Bay, Key Lento, Southwind, Grassrivers",
          ],
          ["Kelly County", "West", "Port Gellhorn, Buckskin Swamp, Emerald Springs, Draper Island"],
          ["Leonard County", "Centre and east", "Ambrosia, Belville, Waning Sands, Lake Leonida"],
          ["Lummox County", "North", "Mount Kalaga, Grayson, Bonanza, Moreau, Millport"],
        ],
      },
      body: [
        "Older pages mix up counties and regions, because Rockstar showed the six regions first. The county lines come from the official map. Our [locations guide](/gta-6-locations) covers shops and landmarks.",
      ],
    },
    {
      heading: "The six regions and what each is for",
      table: {
        head: ["Region", "What it's like", "Real place"],
        rows: [
          ["Vice City", "Beaches, towers, clubs and most of the shops", "Miami and Miami Beach"],
          ["Leonida Keys", "Islands and bridges. Jason lives here", "Florida Keys"],
          ["Grassrivers", "Swamp, airboats and alligators", "The Everglades"],
          ["Port Gellhorn", "Faded beach town with motels and a race track", "Panama City area"],
          ["Ambrosia", "Farm and factory town by Lake Leonida", "Clewiston"],
          ["Mount Kalaga National Park", "Forest, hills and red canyon", "Disputed, see below"],
        ],
      },
    },
    {
      heading: "How big is the GTA 6 map?",
      image: {
        url: "/images/guides/gta-6-map-size-chart.svg",
        alt: "Bar chart of land area: GTA 5 about 49.7 square kilometres, GTA 6 between 81 and 90 square kilometres in three separate measurements",
        width: 1200,
        height: 800,
        credit: "Chart by AllThingsGTA6 from published measurements. Land only.",
      },
      body: [
        "Rockstar's map prints its own scale: one inch is half a mile. Hub of GTA used that scale to count the land and got 81 km². A separate community database got 82.7 km², which is only about 2% away.",
      ],
      table: {
        head: ["Source", "Figure", "What it measures"],
        rows: [
          ["Hub of GTA", "81 km² (31 sq mi)", "Land only"],
          ["GTADB", "82.7 km² (32 sq mi)", "Land only"],
          ["Xboxygen", "90 km² (35 sq mi)", "Land including islands"],
          ["PowerPyx", "175 km² (67.5 sq mi)", "The whole map area, sea included"],
          ["Rockstar", "About 2 times GTA 5", "A comparison, with no area given"],
        ],
      },
    },
    {
      heading: "Why sites say 31, 35 or 67 square miles",
      body: [
        'The biggest number describes a rectangle. PowerPyx gives the map as 16 km tall and 10.9 km wide. Multiply those and you get 174.4 km², so "175 km²" is the full box, with all the sea in it. Some sites print it as land area, which is a mistake.',
        "GTA 5's whole-map figure below is Beebom's 31 square miles. We read it as including the sea, because GTA 5's land alone is only about 19 square miles. This also explains \"twice as big\". The answer depends on what you compare:",
      ],
      table: {
        head: ["Comparison", "GTA 5", "GTA 6", "Difference"],
        rows: [
          ["Land only, lowest figure", "49.7 km²", "81 km²", "1.6 times"],
          ["Land only, highest figure", "49.7 km²", "90 km²", "1.8 times"],
          ["Whole map with sea", "31 sq mi", "67.5 sq mi", "2.2 times"],
        ],
      },
    },
    {
      heading: "How long does it take to cross the map?",
      cta: {
        title: "Get there faster",
        text: "The quickest cars and bikes by the game's own ratings.",
        href: "/gta-6-vehicles",
        label: "See the fastest cars",
      },
      body: [
        "We worked these out from straight-line distances on the official map. Roads bend, so real drives take longer.",
      ],
      table: {
        head: ["Trip", "Straight line", "At a steady 60 mph", "At a steady 100 mph"],
        rows: [
          ["Bonanza (far north) to Key Lento (Keys)", "9.1 miles", "9 min 6 s", "5 min 28 s"],
          ["Port Gellhorn (west) to Vice Beach (east)", "5.6 miles", "5 min 36 s", "3 min 22 s"],
        ],
      },
    },
    {
      heading: "GTA 6 places and their real-life locations",
      table: {
        head: ["In GTA 6", "In real life", "How sure?"],
        rows: [
          ["Vice-Dale County", "Miami-Dade County", "Clear match"],
          ["Vice Beach", "Miami Beach and South Beach", "Clear match"],
          ["Downtown Vice City", "Downtown Miami and Brickell", "Clear match"],
          ["Port Vice City", "PortMiami", "Clear match"],
          ["Leonida Keys", "Key Largo and Islamorada", "Clear match"],
          ["Grassrivers", "Everglades", "Clear match"],
          ["Lake Leonida", "Lake Okeechobee", "Clear match"],
          ["Ambrosia", "Clewiston and its sugar industry", "Strong"],
          ["Port Gellhorn", "Panama City", "Most sources agree, some say the wider Panhandle"],
          [
            "Mount Kalaga",
            "Providence Canyon, Georgia, or north Florida forest",
            "Sources disagree",
          ],
          ["Starfish Island", "Star Island", "Likely"],
        ],
      },
      body: [
        "Real distances are squeezed. Panama City is hundreds of miles from Miami, but Port Gellhorn is under six miles from Vice Beach.",
      ],
    },
    {
      heading: "How to cross the map without driving",
      body: [
        "You can't fast travel from the map screen. Take a taxi or a RydeMe, and pay $100 on top of the fare to skip the ride. Once switching opens in Chapter 2, changing to the other lead is free and can save you a long trip.",
        "If you do drive, watch your fuel. The game warns you when the tank is half empty and marks the nearest station.",
      ],
    },
    {
      heading: "What the map doesn't show at first",
      body: [
        "Shops and hideouts appear as you explore. A hideout you haven't visited shows as a Robbery Opportunity, and its name appears once you've been there.",
        "You can filter the shop list by type. For gun shops, hover over the icon to see how good the stock is.",
      ],
    },
    {
      heading: "Where to get the official GTA 6 map",
      body: [
        "Rockstar gives it away free. Open the media page on the GTA VI site, find the Leonida map and cover art poster under Artwork, and choose the printable version. It's a zip file of about 45 MB, and you don't need to own the game.",
        "Each full grid square is one mile across, so you can measure any route yourself. The map shows roads, towns and counties, but not collectibles.",
      ],
    },
  ],
  faq: [
    {
      q: "How many cities are in GTA 6?",
      a: "One large city, Vice City. Port Gellhorn, Vice Beach and Hamlet are the next most prominent places, and the rest are small towns.",
    },
    {
      q: "Is the GTA 6 map bigger than GTA 5?",
      a: "Yes: about 1.6 to 1.8 times the land, or a little over twice the size if you count the sea. See our [GTA 6 map vs GTA 5 comparison](/analysis/gta-6-map-vs-gta-5).",
    },
    {
      q: "Is it bigger than Red Dead Redemption 2?",
      a: "Yes. Rockstar describes it as about three times that map.",
    },
    {
      q: "What is Mariana County in GTA 6?",
      a: "The southwest county. It includes Grassrivers, Hamlet, Watson Bay and the Keys, where [Jason](/wiki/characters/jason) lives.",
    },
    {
      q: "Do police behave differently in the countryside?",
      a: "The same [wanted and Heat rules](/wiki/gangs/police-system) apply. Woodland and bushes give you more places to hide on foot.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage:
        "Counties, regions and the map scale, from Rockstar's official map as described by the sites listed above.",
    },
    {
      kind: "observed",
      usage: "Real-life matches, made by comparing the game with real places.",
    },
    {
      kind: "reported",
      usage: "Area measurements, each credited to the site that made it.",
    },
    {
      kind: "speculation",
      usage: "Disputed matches such as Mount Kalaga are marked as disputed.",
    },
  ],
  sources: [
    {
      label: "Rockstar Games - Only in Leonida: People & Places",
      url: "https://www.rockstargames.com/VI/only-in-leonida",
    },
    {
      label: "Hub of GTA - Measuring the official map",
      url: "https://hubofgta.com/news/gta-6-map-size",
    },
    {
      label: "Daily Game - GTA 6 map, counties and size",
      url: "https://www.dailygame.net/gta-6-map/",
    },
    {
      label: "GTA 6 Basecamp - County list and PowerPyx measurement",
      url: "https://gta6basecamp.com/gta-6-map/",
    },
    {
      label: "Beebom - GTA 6 map and GTA 5 comparison",
      url: "https://beebom.com/gta-6-map/",
    },
    {
      label: "TheGTA6Map - Real-life locations",
      url: "https://thegta6map.com/articles/gta-6-real-life-locations",
    },
    {
      label: "Gaming Dojo - 40 places compared, with confidence levels",
      url: "https://gamingdojo.net/guides/real-life-locations-miami-florida/",
    },
    {
      label: "SixShore - Travel, saving and settings",
      url: "https://sixshore.com/gta-6/guides/beginner-tips/",
    },
  ],
  related: [
    {
      href: "/gta-6-locations",
      label: "GTA 6 locations",
      desc: "Shops, landmarks and named places",
    },
    {
      href: "/wiki/map/vice-city",
      label: "Vice City",
      desc: "The main city in detail",
    },
    {
      href: "/analysis/gta-6-map-vs-gta-5",
      label: "GTA 6 map vs GTA 5",
      desc: "How the two maps compare",
    },
    {
      href: "/gta-6-characters",
      label: "GTA 6 characters",
      desc: "Who you meet in each region",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "GTA 6 police system",
      desc: "How search areas and Heat work",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Map",
    },
  ],
};
