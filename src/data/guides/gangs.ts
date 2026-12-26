import type { WikiEntry } from "@/data/wiki";

export const gangs: WikiEntry = {
  slug: "main-gangs-overview",
  type: "gangs",
  status: "published",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  name: "GTA 6 Gangs",
  title: "GTA 6 Gangs: All 8 Gangs, Territories and 39 Hideouts",
  seoTitle: "GTA 6 Gangs: All 8 Gangs, Territories and Hideouts",
  metaDescription:
    "GTA 6 has eight named gangs and 39 hideouts you can rob. See where each gang is, what it deals in, where to sell the loot, and whether you can join one.",
  overview: "All eight gangs, where they operate, and the 39 hideouts you can rob.",
  quickAnswer:
    "GTA 6 has eight named gangs, plus a group called Other Criminals. Together they run 39 hideouts you can rob. You can't join a gang, and there is no turf war to win.",
  showContents: true,
  intro: [
    "Gangs matter for two reasons: money early in the game, and the 100% checklist, which needs all 39 hideouts cleared. This guide covers both without story spoilers.",
  ],
  sections: [
    {
      heading: "All GTA 6 gangs and where to find them",
      table: {
        head: ["Gang", "Where", "Hideouts", "What they deal in"],
        rows: [
          ["Kingfishers", "Grassrivers", "3", "Drugs and contraband smuggled from the coast"],
          ["Kolt & Associates", "Port Gellhorn", "5", "Illegal painkillers"],
          ["M7", "Hamlet, with one site in the far north", "2", "Meth"],
          ["La Polilla Negra", "Watson Bay", "2", "Cartel drugs moving through Leonida"],
          ["Final Chapter", "Ambrosia", "4", "Meth and racketeering, behind a charity image"],
          ["San4San", "La Perle and northern Vice City", "5", "Drugs"],
          ["PTT Youngin$", "Southside, Vice City", "2", "Young crew known for viral videos"],
          ["Guardia Brothers", "Little Cuba, Vice City", "3", "Drugs, robbery and kidnapping"],
          [
            "Other Criminals",
            "All over Leonida",
            "13",
            "Unlinked crews using shops and warehouses as fronts",
          ],
        ],
      },
      tip: "Some lists say eight gangs and others say nine. The ninth is Other Criminals, which has its own row in the game's Gangs menu.",
    },
    {
      heading: "Can you join a gang in GTA 6?",
      body: [
        "No. You can't join a gang, recruit members or take over territory. Several launch guides agree on this.",
        "If you remember gang wars from GTA San Andreas, that system isn't here. Gangs are people you rob, work around and meet in the story.",
      ],
    },
    {
      heading: "How to rob a gang hideout",
      steps: [
        {
          title: "Find it",
          text: "Enter the gang's area. Hideouts appear as yellow icons, and new ones are called Robbery Opportunity.",
        },
        {
          title: "Check the reward",
          text: "Hover over the icon on the map. It shows how many key valuables are inside.",
        },
        {
          title: "Go in prepared",
          text: "Expect armed guards. Bring armour, two good guns and a car with an empty trunk.",
        },
        {
          title: "Take every key valuable",
          text: "The hideout only counts as complete when you have them all. Look for watches, special guns and a cash safe.",
        },
        {
          title: "Sell to the right fence",
          text: "Drugs, jewelry and marked bills sell for different prices with different people. See the table below.",
        },
      ],
      cta: {
        title: "Police on your way out?",
        text: "See what each red icon means and clear it in the right order.",
        href: "/wiki/gangs/police-system",
        label: "Lose the cops",
      },
    },
    {
      heading: "Where to sell what you steal",
      body: [
        "The same bag can be worth much more with a different buyer, so don't sell to the first one you meet.",
      ],
      table: {
        head: ["Fence", "When", "Drugs", "Jewelry", "Marked bills"],
        rows: [
          ["Brian", "Chapter 1 only", "Very low", "Very low", "Very low"],
          ["Dunk", "Chapter 2", "Low", "Low", "Not listed"],
          ["Tyrone", "Chapter 3, La Perle", "High", "Medium", "Medium"],
          ["Yasmani", "Chapter 3, Little Cuba", "Medium", "High", "High"],
        ],
      },
      tip: "Keep marked bills until Chapter 3. Sell drugs to Tyrone, and jewelry and marked bills to Yasmani.",
    },
    {
      heading: "Known hideouts by gang",
      body: ["Guides don't name all 39 yet. These are the ones we could confirm by name."],
      table: {
        head: ["Gang", "Named hideouts"],
        rows: [
          ["Kingfishers", "Fishing Shacks, Sunrise RV Park, Manatee Motel"],
          [
            "Kolt & Associates",
            "Kingpin Bowling, June Warehouse, La Cascara Motel, Brooks Boatworks",
          ],
          ["M7", "M7 Compound"],
          ["La Polilla Negra", "Palmer Fishing Warehouse"],
          ["Final Chapter", "Farm Fix Meth Lab, Irons Building Supply"],
          [
            "San4San",
            "Sound4Sound Studio, La Perle Trap House, JanJak's Garage, Parlor Apartments, an illegal sneaker trade",
          ],
          ["Guardia Brothers", "Casa Guardia"],
        ],
      },
      tip: "Brooks Boatworks is worth an early visit. One weapons guide says a free rocket launcher is there.",
    },
    {
      heading: "Do gang hideouts come back?",
      body: [
        "Yes. A cleared hideout turns grey on the map, then restocks later so you can rob it again. The guides we checked don't give an exact waiting time.",
        "That makes hideouts a repeatable income. One money guide puts them between about $1,400 and $32,000 each.",
      ],
      cta: {
        title: "Is this the best way to earn?",
        text: "Compare hideouts with cars, jewelry stores and bank vaults, chapter by chapter.",
        href: "/gta-6-money",
        label: "See all money methods",
      },
    },
    {
      heading: "Do gangs count toward 100%?",
      body: [
        "Yes, and there's no slack. The checklist needs all 39 hideouts, while most other collectibles only need part of the set. The [100% checklist](/gta-6-100-percent) lets you tick them off.",
      ],
    },
  ],
  faq: [
    { q: "How many gangs are in GTA 6?", a: "Eight named gangs, plus Other Criminals." },
    { q: "Which gang has the most hideouts?", a: "Kolt & Associates and San4San, with five each." },
    {
      q: "Which gangs are in Vice City?",
      a: "San4San, PTT Youngin$ and the Guardia Brothers. See the [Vice City guide](/wiki/map/vice-city).",
    },
    { q: "Are the Vercettis in GTA 6?", a: "None of the gang lists we checked include them." },
    {
      q: "Do gangs attack you for no reason?",
      a: "You mostly meet them at hideouts and in missions. We found no guide describing a hatred or reputation system.",
    },
  ],
  related: [
    {
      type: "pillar",
      href: "/gta-6-money",
      label: "How to make money in GTA 6",
      desc: "The best method for each chapter",
    },
    {
      type: "gangs",
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and how to clear it",
    },
    {
      type: "pillar",
      href: "/gta-6-weapons",
      label: "GTA 6 weapons and prices",
      desc: "What to bring to a hideout",
    },
    {
      type: "map",
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "Which gang is on which street",
    },
    {
      type: "pillar",
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Tick off all 35 requirements",
    },
    {
      type: "pillar",
      href: "/gta-6-locations",
      label: "All towns in Leonida",
      desc: "What you'll find in each one",
    },
  ],
  sources: [
    { label: "GTA 6 Info - Gangs", url: "https://gta6info.com/wiki/Gangs" },
    { label: "GTA Town - Gangs and operations", url: "https://gtatown.com/gangs" },
    {
      label: "Mobsters Daily - Gangs by district",
      url: "https://mobstersdaily.com/blogs/articles/gta-6-gangs-by-district",
    },
    {
      label: "EGW News - All gangs and their hideouts",
      url: "https://egw.news/gaming/news/38795/all-9-gangs-in-gta-6-and-where-they-operate-mFjTziI7Q",
    },
    {
      label: "Conquest Capped - Money and fences",
      url: "https://conquestcapped.com/guides/gta-6/make-money-fast/",
    },
  ],
};
