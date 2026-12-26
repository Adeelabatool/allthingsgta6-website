import type { SitePage } from "@/data/pages";

export const locationsPage: SitePage = {
  path: "/gta-6-locations",
  status: "scheduled",
  publishAt: "2026-09-08T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Locations: Every Town and What You'll Find There",
  seoTitle: "GTA 6 Locations: Every Town and What's in It",
  metaDescription:
    "Every named town and place in GTA 6 by county, with the gang, jobs and landmarks in each, the real Florida place behind it, and when the story takes you there.",
  primaryKeyword: "GTA 6 locations",
  quickAnswer:
    "GTA 6 has one big city, Vice City, and more than a dozen smaller towns across five counties. The ones you'll use most are Key Lento, Hamlet, Port Gellhorn, Ambrosia and Watson Bay. The table below shows what's in each.",
  showContents: true,
  intro: [
    'This page answers "what\'s there?" For size and distances, use the [map guide](/gta-6-map). For streets inside the city, use the [Vice City guide](/wiki/map/vice-city).',
  ],
  sections: [
    {
      heading: "Main towns and what each is good for",
      table: {
        head: ["Town", "County", "What you'll find", "Gang", "Real place"],
        rows: [
          [
            "Vice City",
            "Vice-Dale",
            "Most shops, jewelry stores and banks",
            "San4San, PTT Youngin$, Guardia Brothers",
            "Miami",
          ],
          [
            "Key Lento",
            "Mariana",
            "Jason's first home, the Rusty Anchor bar",
            "None listed",
            "Key Largo",
          ],
          [
            "Hamlet",
            "Mariana",
            "The prison, Boone Speedway, Big Shots gun shop",
            "M7",
            "Homestead",
          ],
          [
            "Port Gellhorn",
            "Kelly",
            "Moses' car shop, a race track, motels",
            "Kolt & Associates",
            "Panama City",
          ],
          [
            "Ambrosia",
            "Leonard",
            "Allied Crystal sugar refinery, Hog Stars biker garage",
            "Final Chapter",
            "Clewiston",
          ],
          [
            "Watson Bay",
            "Mariana",
            "Palmer Fishing Warehouse, near the swamp",
            "La Polilla Negra",
            "Everglades City and Cedar Key",
          ],
          [
            "Southwind",
            "Mariana",
            "The end of the road, near an air station",
            "None listed",
            "Key West",
          ],
        ],
      },
      cta: {
        title: "Planning a robbery trip?",
        text: "Every gang, its territory and its hideouts, with the best buyer for the loot.",
        href: "/wiki/gangs/main-gangs-overview",
        label: "See all hideouts",
      },
    },
    {
      heading: "Which town does each chapter use?",
      body: ["The story moves you around Leonida, so you don't need to explore it all at once."],
      table: {
        head: ["Chapter", "Home area", "New things nearby"],
        rows: [
          ["1", "Leonida Keys", "Boats, treasure dives, Kingfishers hideouts"],
          ["2", "Port Gellhorn", "Selling cars, garages, hunting, racing"],
          ["3 and 4", "Vice City", "Jewelry stores, small banks, then bank vaults"],
          ["5", "Vice City and all of Leonida", "The ending"],
        ],
      },
      cta: {
        title: "Don't lose your money between chapters",
        text: "Each chapter has a point of no return. Know it before you start the last mission.",
        href: "/gta-6-missions",
        label: "Check the warnings",
      },
    },
    {
      heading: "Smaller towns and places",
      table: {
        head: ["Place", "County", "Based on"],
        rows: [
          ["Belville", "Leonard", "No single real match"],
          ["Waning Sands", "Leonard", "No single real match"],
          ["Emerald Springs", "Kelly", "Not matched yet"],
          ["Buckskin Swamp", "Kelly", "Not matched yet"],
          ["Draper Island", "Kelly", "No single real match"],
          ["Grayson", "Lummox", "No single real match"],
          ["Bonanza", "Lummox", "No single real match"],
          ["Moreau", "Lummox", "No single real match"],
          ["Millport", "Lummox", "No single real match"],
        ],
      },
    },
    {
      heading: "The six regions, in one line each",
      list: [
        "Vice City: beaches, towers and nearly all the high-paid robberies.",
        "Leonida Keys: islands joined by bridges. Best explored by boat.",
        "Grassrivers: swamp with airboats and alligators. Good for hiding, bad for sports cars.",
        "Port Gellhorn: a faded beach town with motels, a race track and your first car buyer.",
        "Ambrosia: farm and factory country beside Lake Leonida.",
        "Mount Kalaga: forest, cliffs and a red canyon in the far north. Take a dirt bike.",
      ],
      body: [
        "Rockstar uses six region names in its marketing, while the map itself shows five counties. That's why some lists don't match.",
      ],
    },
    {
      heading: "How to get between towns",
      body: ["There's no fast travel from the map, so distance matters."],
      table: {
        head: ["Way to travel", "Good for"],
        rows: [
          ["Taxi or RydeMe", "Long trips. Pay $100 extra to skip the ride"],
          ["Bus and metro", "Cheap trips in and near the city"],
          ["Boat", "The Keys, Watson Bay and Grassrivers"],
          ["Dirt bike", "Mount Kalaga and the swamp trails"],
          ["Switching leads", "Getting back to the safehouse for free"],
        ],
      },
      cta: {
        title: "Pick the right bike or car",
        text: "Speed and off-road ratings side by side.",
        href: "/gta-6-vehicles",
        label: "See vehicles",
      },
    },
    {
      heading: "What to do in each town before you leave it",
      table: {
        head: ["Town", "Do this"],
        rows: [
          ["Key Lento", "Cal's fishing challenges, pool at the Rusty Anchor, Exotic Animals Front"],
          ["Hamlet", "Boone Speedway, pool at Skeeter's, the M7 Compound"],
          ["Port Gellhorn", "Sell and register cars, Gellhorn Raceway, five Kolt hideouts"],
          ["Ambrosia", "Demolition derby, pool at the Thirsty Wolf, four Final Chapter hideouts"],
          ["Watson Bay", "Two La Polilla Negra hideouts. Bring a boat"],
          ["Bonanza", "Carter Mining Boathouse, far in the north"],
        ],
      },
    },
    {
      heading: "Landmarks worth visiting",
      table: {
        head: ["Landmark", "Where", "Real-life match"],
        rows: [
          ["Hamlet Correctional", "Hamlet", "Homestead Correctional Institution"],
          ["Boone Speedway", "Hamlet", "Homestead-Miami Speedway"],
          ["The Rusty Anchor", "Key Lento", "Caribbean Club, Key Largo"],
          ["Mile Zero Air Station", "Southwind", "Key West"],
          ["Gellhorn International Raceway", "Port Gellhorn", "Sebring International Raceway"],
          ["Bocamar Bridge", "West coast", "Sunshine Skyway, Tampa Bay"],
          ["Allied Crystal refinery", "Ambrosia", "U.S. Sugar plant, Clewiston"],
          ["Thrillbilly Mud Club", "Outside the city", "Redneck Mud Park, Charlotte County"],
          ["Mount Kalaga canyon", "Lummox County", "Providence Canyon, Georgia"],
          ["Mount Kalaga cliffs", "Lummox County", "Table Rock, North Carolina"],
        ],
      },
      tip: "Mount Kalaga explains why sites disagree about its real location. It mixes a Georgia canyon, North Carolina cliffs and a Florida river.",
    },
    {
      heading: "Where you can store a car in each area",
      table: {
        head: ["Area", "Garage", "Full price"],
        rows: [
          ["Port Gellhorn", "Mitchell Auto Center", "$5,000"],
          ["Belville", "Persistence Road Garage", "$9,500"],
          ["Ambrosia", "Store n' Bolt", "$21,000"],
          ["Ambrosia", "Wyatt Motors", "$27,000"],
          ["Capri", "Vela Rota Drive Garage", "$30,000"],
          ["Vice City", "Three garages", "$15,000 to $50,000"],
        ],
      },
      tip: "The cheap garages are outside Vice City. Keep the car you use daily in the city, and your collection in Belville or Port Gellhorn.",
    },
    {
      heading: "Which town should you explore first?",
      body: [
        "Follow the story. Each chapter puts you beside the towns that suit your level, so you don't need to drive north on day one.",
      ],
      steps: [
        {
          title: "Chapter 1",
          text: "Stay between Key Lento and Hamlet. Try the Grassrivers hideouts by boat.",
        },
        {
          title: "Chapter 2",
          text: "Work Port Gellhorn, then visit Bret's cabin in the far north.",
        },
        {
          title: "Chapter 3",
          text: "Move into Vice City. Go to Ambrosia for the derby when you need quiet money.",
        },
        {
          title: "After the story",
          text: "Clear one county at a time for 100%.",
        },
      ],
    },
    {
      heading: "Best places for each job",
      list: [
        "First gun: Chuck's Tackle & Shot, which opens in Chapter 1.",
        "Selling ordinary cars: Moses in Port Gellhorn, from Chapter 2.",
        "Selling drugs: Tyrone in La Perle, from Chapter 3.",
        "Selling jewelry and marked bills: Yasmani in Little Cuba, from Chapter 3.",
        "Racing for money: Gellhorn Raceway, Boone Speedway and the Thrillbilly Mud Club. See [all activities](/gta-6-activities).",
        "Hiding from police on foot: woodland and bushes outside the city.",
      ],
      cta: {
        title: "Make every trip pay",
        text: "Compare what each job earns and when it opens.",
        href: "/gta-6-money",
        label: "See the money guide",
      },
    },
  ],
  faq: [
    {
      q: "How many towns are in GTA 6?",
      a: "This page names 15 towns and small places outside Vice City. Rockstar hasn't published an official number.",
    },
    {
      q: "Where does Jason live in GTA 6?",
      a: "In Key Lento, in the Leonida Keys, when the story starts.",
    },
    {
      q: "Where is the prison in GTA 6?",
      a: "Hamlet Correctional is at Hamlet, on the road to the Keys.",
    },
    {
      q: "Where is Leonida in real life?",
      a: "Leonida is Rockstar's version of Florida, and Vice City is its Miami.",
    },
    {
      q: "Can you go to Liberty City?",
      a: "No. It's mentioned as where [Lucia's](/wiki/characters/lucia) family came from, but you can't visit.",
    },
    {
      q: "Which town has the most gang hideouts?",
      a: "Outside Vice City, it's Port Gellhorn, with five Kolt & Associates hideouts and one small front.",
    },
    {
      q: "Can you fast travel between towns?",
      a: "Not from the map. Take a taxi or a RydeMe and pay $100 extra to skip the ride.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage:
        "Region and county names, from Rockstar's official map as described by the listed sites.",
    },
    {
      kind: "observed",
      usage: "Real-life matches, made by comparing the game with real places.",
    },
    {
      kind: "reported",
      usage: "Gangs, shops and chapter areas, from launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Places without a clear match are marked.",
    },
  ],
  sources: [
    {
      label: "OpenLeonida - Real-life locations",
      url: "https://openleonida.com/guides/gta-vi-locations-real-life/",
    },
    {
      label: "Daily Game - Counties and towns",
      url: "https://www.dailygame.net/gta-6-map/",
    },
    {
      label: "GTA 6 Info - Gangs by area",
      url: "https://gta6info.com/wiki/Gangs",
    },
    {
      label: "GTA Playbook - Chapters and areas",
      url: "https://gtaplaybook.com/gta6/chapters/",
    },
    {
      label: "Conquest Capped - Fences and jobs",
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
      label: "SixShore - Travel, saving and settings",
      url: "https://sixshore.com/gta-6/guides/beginner-tips/",
    },
  ],
  related: [
    {
      href: "/gta-6-map",
      label: "GTA 6 map: size and counties",
      desc: "Distances and the free official map",
    },
    {
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "What's on each side of the city",
    },
    {
      href: "/wiki/gangs/main-gangs-overview",
      label: "All gangs and hideouts",
      desc: "Who runs each town",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and chapters",
      desc: "When you reach each area",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best job in each area",
    },
    {
      href: "/gta-6-characters",
      label: "Characters and cast",
      desc: "Who lives where",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Locations",
    },
  ],
};
