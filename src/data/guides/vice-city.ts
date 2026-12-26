import type { WikiEntry } from "@/data/wiki";

export const viceCity: WikiEntry = {
  slug: "vice-city",
  type: "map",
  status: "published",
  publishAt: "2026-09-09T13:00:00Z",
  lastVerified: "2026-12-26",
  name: "Vice City",
  title: "GTA 6 Vice City: Every District, Island and Miami Match",
  seoTitle: "GTA 6 Vice City: Districts, Islands and Miami Match",
  metaDescription:
    "Every named Vice City district and island in GTA 6, what each is known for, which gang runs it, and the real Miami neighbourhood it is based on.",
  overview: "Every district and island in GTA 6's Vice City, with its gang and real Miami match.",
  quickAnswer:
    "Vice City is GTA 6's main city and its version of Miami. It has at least 14 mainland and beach districts and several islands. Little Cuba is Little Havana, Stockyard is Wynwood, and Ocean Beach is South Beach.",
  showContents: true,
  intro: [
    "The story brings you here at the start of Chapter 3, and most of the best-paid jobs are in the city. This guide shows what's worth knowing in each area.",
  ],
  sections: [
    {
      heading: "Vice City districts and the real Miami",
      table: {
        head: ["District", "Real Miami", "Known for", "Gang"],
        rows: [
          ["Downtown", "Downtown Miami", "Towers and several jewelry stores", "None listed"],
          ["Tequesta", "Brickell", "The business area, south of Downtown", "None listed"],
          [
            "Little Cuba",
            "Little Havana",
            "Yasmani, the best buyer for jewelry",
            "Guardia Brothers",
          ],
          ["La Perle", "Little Haiti", "Tyrone, the best buyer for drugs", "San4San"],
          [
            "Stockyard",
            "Wynwood",
            "Street art, plus the Speedshop for upgrades",
            "San4San has a site here",
          ],
          ["Decor District", "Design District", "Designer jewelry stores", "None listed"],
          ["Peacock Bay", "Coconut Grove", "Calm, green waterfront", "None listed"],
          ["Ocean Beach", "South Beach", "Pastel hotels on Shore Drive", "None listed"],
          ["Washington Beach", "Mid-Beach", "North of Ocean Beach", "None listed"],
          ["Southside", "A mix of areas", "Pawn and jewelry shops", "PTT Youngin$"],
          ["Rockridge", "A mix of areas", "Fleeca Field stadium", "San4San has a site here"],
          ["Crosstown", "A mix of areas", "Boobie Ike's Jack of Hearts club", "None listed"],
          ["Bayside", "A mix of areas", "Lucia's safehouse", "None listed"],
          ["Salton", "A mix of areas", "Pawn shop", "None listed"],
        ],
      },
      tip: "Ocean Beach and Washington Beach are both part of Vice Beach, which is Miami Beach. It's across the water from Downtown.",
      cta: {
        title: "Ready to rob your first jewelry store?",
        text: "See when they open, what they pay and what to disable first.",
        href: "/gta-6-money",
        label: "See the payouts",
      },
    },
    {
      heading: "Vice City's islands",
      table: {
        head: ["Island", "Real place", "What's there"],
        rows: [
          [
            "Starfish Island",
            "Star Island",
            "Mansions, including the garage with the fastest special Thrax",
          ],
          ["Rialto Islands", "Venetian Islands", "Homes along a causeway"],
          ["Waxman Island", "Watson Island", "Between Downtown and Ocean Beach"],
          ["Dalton Island", "Fisher Island", "The real one is reached by ferry"],
          ["Leaf Links", "No single match", "Golf"],
        ],
      },
      body: [
        "Starfish Island, Leaf Links and Washington Beach also appeared in GTA: Vice City in 2002.",
      ],
    },
    {
      heading: "What to do first in Vice City",
      steps: [
        {
          title: "Reach Credit Check",
          text: "This Chapter 3 mission opens small banks, payday loan stores and ATM jobs. It also gives you the Dye Pack Jammer, which stops dye packs ruining stolen cash.",
        },
        {
          title: "Meet Yasmani in Little Cuba",
          text: "His jobs open jewelry stores, and he pays best for jewelry and marked bills.",
        },
        {
          title: "Meet Tyrone in La Perle",
          text: "Sell drugs from gang hideouts to him instead of to earlier buyers.",
        },
        {
          title: "Learn one escape route",
          text: "Know a quiet street, a spare car and a place to change clothes near your target.",
        },
      ],
      cta: {
        title: "Cops waiting outside?",
        text: "City chases are won by changing what police recognise, not by driving faster.",
        href: "/wiki/gangs/police-system",
        label: "Plan your escape",
      },
    },
    {
      heading: "Every gang hideout in Vice City",
      body: [
        "There are more hideouts here than anywhere else. Use this list to plan a route by district.",
      ],
      table: {
        head: ["District", "Hideouts"],
        rows: [
          ["La Perle", "Illegal Sneaker Trade, La Perle Trap House, Cigar Import Front"],
          ["Rockridge", "Parlor Apartments, and JanJak's Garage on the border"],
          ["Stockyard", "Sound4Sound Studio"],
          ["Southside", "Kamar Devon Community Center, Southside Trap House"],
          [
            "Little Cuba and Balsero",
            "Casa Guardia, Saber Shipping Yard, Saber Shipping Facility, Leonida Carrier Warehouse",
          ],
          ["Tequesta", "Slator Towing"],
          ["Islands", "Chatfield Storage on Waxman Island, Vespucci Mansion"],
          ["Ocean Beach", "Ocean Beach Lab"],
        ],
      },
      cta: {
        title: "Get the safe codes",
        text: "All 39 hideouts in one table.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "See the codes",
      },
    },
    {
      heading: "How to get around the city",
      body: [
        "Vice City is split by water, so a place that looks close can be a long drive over a bridge.",
      ],
      table: {
        head: ["Way to travel", "Best for"],
        rows: [
          ["Metro and bus", "Cheap trips when you aren't in a hurry"],
          ["Taxi or RydeMe", "Crossing the city fast. Pay $100 extra to skip the ride"],
          ["Motorbike", "Traffic and narrow streets"],
          ["Boat", "Starfish Island, Waxman Island and the beach side"],
        ],
      },
      tip: "Leave a second car near the bridge before a robbery on Vice Beach. You may need to change vehicle on the way out.",
    },
    {
      heading: "Garages in Vice City",
      table: {
        head: ["Garage", "District", "How to get it"],
        rows: [
          ["7th Avenue", "Salton", "$15,000"],
          ["Bonita Court", "Washington Beach", "$42,500"],
          ["Atlantic Court", "Ocean Beach", "$50,000"],
          ["Thompson Court", "Ocean Beach", "Free, after Company Cars in Chapter 4"],
          ["NE 15th Street", "Stockyard", "Free, from a later story mission"],
          ["GTA+ garage", "Crosstown", "GTA+ members only"],
        ],
      },
      tip: "Don't buy in Ocean Beach early. You get a free two-car garage there in Chapter 4.",
    },
    {
      heading: "Fun things to do in the city",
      list: [
        "Shooting range: Griffin in Balsero, with 18 gold medals.",
        "Golf: Leaf Links, nine holes.",
        "Pool: Zotico's in Balsero.",
        "Street races: nine, starting in Salton, La Perle, Ocean Beach and Gloriana Key.",
        "A secret station: scan the poster in The Vault nightclub to unlock The Vault Radio.",
      ],
      cta: {
        title: "See every activity",
        text: "What each one needs for 100%.",
        href: "/gta-6-activities",
        label: "All activities",
      },
    },
    {
      heading: "Vice City in 2002 vs GTA 6",
      table: {
        head: ["", "GTA: Vice City (2002)", "GTA 6"],
        rows: [
          ["Year it's set in", "1986", "Modern day"],
          ["Size", "Two main islands", "A full city with suburbs, inside a state"],
          [
            "Names that return",
            "Ocean Beach, Starfish Island, Washington Beach, Leaf Links",
            "All four are here",
          ],
          ["Names that changed", "Little Havana, Little Haiti", "Little Cuba, La Perle"],
          ["Lead character", "Tommy Vercetti", "Jason and Lucia"],
        ],
      },
    },
    {
      heading: "Best areas for each job",
      table: {
        head: ["You want to", "Go to", "Why"],
        rows: [
          ["Rob jewelry stores", "Downtown and Decor District", "Several stores close together"],
          ["Sell drugs", "La Perle", "Tyrone pays the most"],
          ["Sell jewelry or marked bills", "Little Cuba", "Yasmani pays the most"],
          ["Upgrade a car", "Stockyard", "Stockyard Speedshop has the hot rod kits"],
          [
            "Clear gang hideouts",
            "La Perle, Southside, Little Cuba",
            "Three gangs are based in the city",
          ],
          ["See the sights", "Ocean Beach", "Shore Drive, the game's Ocean Drive"],
        ],
      },
      tip: "La Perle and Little Cuba hold your two best buyers. Do robberies in one part of the city, then sell everything in a single trip.",
    },
    {
      heading: "How big is Vice City?",
      body: [
        "Rockstar North's Rob Nelson has said Vice City is about twice the size of Los Santos from GTA 5. We found no independent measurement of the city on its own.",
        "For the size of the whole state, see the [GTA 6 map guide](/gta-6-map).",
      ],
    },
  ],
  faq: [
    {
      q: "What city is Vice City based on?",
      a: "Miami and Miami Beach, in Florida.",
    },
    {
      q: "How many districts are in Vice City?",
      a: "We could confirm 14 by name, plus five islands. Some community maps list more small areas, such as Balsero.",
    },
    {
      q: "Is Tommy Vercetti in GTA 6?",
      a: "He isn't on the published list of main cast roles. See the [full cast](/gta-6-characters).",
    },
    {
      q: "When do you get to Vice City in the story?",
      a: "Chapter 3 is based there, starting with the mission Welcome to Vice City.",
    },
    {
      q: "Where does Lucia live in Vice City?",
      a: "One map lists her safehouse in Bayside.",
    },
  ],
  related: [
    {
      type: "pillar",
      href: "/gta-6-map",
      label: "GTA 6 map",
      desc: "The rest of Leonida, with distances",
    },
    {
      type: "gangs",
      href: "/wiki/gangs/main-gangs-overview",
      label: "Gangs and hideouts",
      desc: "Who runs La Perle, Southside and Little Cuba",
    },
    {
      type: "pillar",
      href: "/gta-6-money",
      label: "How to make money",
      desc: "Jewelry stores, banks and vaults",
    },
    {
      type: "gangs",
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Clear every Heat icon",
    },
    {
      type: "characters",
      href: "/wiki/characters/boobie-ike",
      label: "Boobie Ike",
      desc: "The businessman behind Jack of Hearts",
    },
    {
      type: "pillar",
      href: "/gta-6-locations",
      label: "Every other town",
      desc: "Outside the city limits",
    },
  ],
  sources: [
    {
      label: "OpenLeonida - Vice City vs Miami",
      url: "https://openleonida.com/guides/gta-vi-locations-real-life/",
    },
    {
      label: "GTAMap - Vice City districts and venues",
      url: "https://gtamap.io/gta-6-map/vice-city/",
    },
    {
      label: "LibertyCity.net - Interactive map with shops by area",
      url: "https://libertycity.net/map/gta6/",
    },
    {
      label: "Mobsters Daily - Gangs by district",
      url: "https://mobstersdaily.com/blogs/articles/gta-6-gangs-by-district",
    },
    {
      label: "Conquest Capped - Fences and Chapter 3 jobs",
      url: "https://conquestcapped.com/guides/gta-6/make-money-fast/",
    },
    {
      label: "ViceDon - All 39 hideouts and safe codes",
      url: "https://vicedon.com/gta-6-gang-hideouts/",
    },
    {
      label: "Space4Games - Garages and prices",
      url: "https://space4games.com/en/games-en/gta-6-buy-garage-all-garages-prices-guide/",
    },
    {
      label: "VICE - Every garage location",
      url: "https://www.vice.com/en/article/gta-6-how-many-cars-can-you-own-garage-locations/",
    },
  ],
};
