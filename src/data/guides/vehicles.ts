import type { SitePage } from "@/data/pages";

export const vehiclesPage: SitePage = {
  path: "/gta-6-vehicles",
  status: "scheduled",
  publishAt: "2026-09-18T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Vehicles: Fastest Cars, Bikes and Full Counts",
  seoTitle: "GTA 6 Vehicles: Fastest Cars, Bikes and Full Counts",
  metaDescription:
    "GTA 6 has 157 cars, 29 bikes, 28 boats and 16 aircraft. See the fastest cars and motorcycles by in-game stat, and why sites name different winners.",
  primaryKeyword: "GTA 6 vehicles",
  quickAnswer:
    "GTA 6 has 277 base vehicles, including 157 cars and 29 bikes, plus 281 special versions. The fastest normal car is the Truffade Thrax, with a speed rating of 8.7 out of 10. You can't buy cars. You steal one, then pay to register it.",
  showContents: true,
  intro: [
    "Speed figures here are the game's own rating out of 10, not miles per hour. We found no reliable measured top speeds.",
  ],
  sections: [
    {
      heading: "How many vehicles are in GTA 6?",
      table: {
        head: ["Type", "How many"],
        rows: [
          ["Cars", "157"],
          ["Bikes", "29"],
          ["Boats and watercraft", "28"],
          ["Aircraft", "16"],
          ["Service vehicles", "47"],
          ["Base vehicles in total", "277"],
          ["Standout (special) versions", "281"],
          ["Everything together", "558"],
        ],
      },
      body: [
        "Other sites list 420, 582 or 599. Most of the gap comes from special versions and from sites counting variants differently. The 277 base total matches the game's own 100% checklist, so it's the safest number to use.",
      ],
    },
    {
      heading: "Fastest cars in GTA 6",
      table: {
        head: ["Car", "Speed", "Acceleration", "Handling"],
        rows: [
          ["Truffade Thrax", "8.7", "8.6", "7.5"],
          ["Progen Emerus", "8.3", "8.3", "8.4"],
          ["Pegassi Vitello", "8.2", "8.4", "8.2"],
          ["Piccia Furia", "7.8", "8.2", "7.3"],
          ["Bravado Gauntlet Hellfire", "7.8", "7.8", "5.7"],
          ["Pfister Comet S2", "7.7", "8.0", "7.6"],
          ["Pegassi Tempesta", "7.6", "7.8", "6.9"],
          ["Grotti Itali RSX", "7.5", "8.1", "7.0"],
          ["Granforma Zorrusso", "7.5", "7.8", "7.1"],
          ["Pfister Neon", "7.1", "7.4", "5.9"],
        ],
      },
      tip: "For real driving, the Progen Emerus is the better all-rounder. It gives up 0.4 speed to the Thrax and gains 0.9 handling.",
      cta: {
        title: "Fast car, but still being chased?",
        text: "Police remember the car you used. See how to clear the vehicle icon.",
        href: "/wiki/gangs/police-system",
        label: "Lose the cops",
      },
    },
    {
      heading: "Why sites name different fastest cars",
      body: ["You'll see four different answers online. Each is right for its own question."],
      table: {
        head: ["Answer", "Speed", "What it's the fastest of"],
        rows: [
          ["Progen Emerus", "8.3", "One site's list of 126 cars, which leaves out the Thrax"],
          ["Truffade Thrax", "8.7", "Normal cars, with no upgrades"],
          [
            "Andrew Node's Thrax",
            "9.2",
            "Special versions. It's in a mansion garage on Starfish Island",
          ],
          [
            "Fathom FR36 with the Elite hot rod kit",
            "9.9",
            "Upgraded cars. The kit is from Stockyard Speedshop",
          ],
        ],
      },
    },
    {
      heading: "Fastest motorcycles in GTA 6",
      table: {
        head: ["Bike", "Type", "Speed", "Acceleration", "Off-road"],
        rows: [
          ["Nagasaki SFB 1000", "Sports bike", "7.1", "8.1", "2.3"],
          ["Principe Alvino V1", "Superbike", "6.9", "7.9", "2.3"],
          ["Nagasaki Carbon RS", "Superbike", "6.7", "7.7", "2.3"],
          ["Western Sovereign 107", "Chopper", "4.9", "5.8", "3.1"],
          ["Western Nightblade", "Chopper", "4.4", "5.9", "3.0"],
          ["Maibatsu Sanchez", "Dirt bike", "3.9", "5.9", "7.7"],
          ["Maibatsu Manchez", "Dirt bike", "3.9", "5.8", "7.7"],
          ["Dinka Enduro", "Dirt bike", "3.9", "5.7", "7.6"],
        ],
      },
      body: [
        "Choose by where you're riding. Sports bikes are nearly twice as fast as dirt bikes on the road, but have less than a third of the off-road rating.",
      ],
      tip: "In the swamp around Grassrivers or on the trails at Mount Kalaga, take a Sanchez or Manchez.",
    },
    {
      heading: "Cars by class",
      table: {
        head: ["Class", "Cars"],
        rows: [
          ["Sedans", "29"],
          ["Muscle cars", "26"],
          ["SUVs", "23"],
          ["Coupes", "18"],
          ["Pickups", "17"],
          ["Vans", "14"],
          ["Sports cars", "13"],
          ["Supercars", "9"],
          ["Off-road", "8"],
        ],
      },
    },
    {
      heading: "How to get and keep a car",
      body: [
        "There are no car dealers. Selling and keeping cars opens in Chapter 2, at Moses' shop.",
      ],
      steps: [
        {
          title: "Steal the car you want",
          text: "Check it for a tracker first. Advanced trackers can call the police by themselves.",
        },
        { title: "Avoid damage", text: "A damaged car sells for less." },
        {
          title: "Decide: sell or keep",
          text: "Registration costs thousands. One money guide suggests keeping only cars worth over $5,000.",
        },
        {
          title: "Buy a garage",
          text: "Garages are the only property you can buy, and you need the space to collect cars.",
        },
      ],
      cta: {
        title: "Turn stolen cars into cash",
        text: "See who pays most for ordinary cars and who wants supercars.",
        href: "/gta-6-money",
        label: "Compare payouts",
      },
    },
    {
      heading: "Ultimate Edition vehicles",
      body: [
        "Rockstar's [Ultimate Edition](/gta-6-ultimate-edition) names the '95 Grotti Cheetah, the '67 Vapid Dominator Buggy, the '55 Vapid Stanier, a Ganado Retro Build, a Dinka Enduro, a Shitzu Squalo boat and a Crest kayak. None is needed to finish the story or reach 100%.",
      ],
    },
  ],
  faq: [
    {
      q: "Can you buy cars in GTA 6?",
      a: "No. You steal them, then register the ones you want to keep.",
    },
    {
      q: "How many cars are in GTA 6?",
      a: "157 base cars. Counting special versions, sites list 334 or more.",
    },
    {
      q: "How many motorcycles are in GTA 6?",
      a: "29 base bikes in the Progress menu, plus special versions.",
    },
    {
      q: "Can you fly planes in GTA 6?",
      a: "Yes. There are 16 aircraft, counting planes and helicopters.",
    },
    {
      q: "How many vehicles do you need for 100%?",
      a: "You need to scan 200 of the 277 base vehicles. Use the [100% checklist](/gta-6-100-percent).",
    },
  ],
  evidence: [
    { kind: "confirmed", usage: "Ultimate Edition vehicle names, from Rockstar's edition page." },
    { kind: "observed", usage: "None of our own. We haven't driven these vehicles." },
    {
      kind: "reported",
      usage: "Counts and ratings, from sites that list the in-game vehicle cards.",
    },
    { kind: "speculation", usage: "None used. Comparisons are our own reading of the ratings." },
  ],
  sources: [
    { label: "Gameta - Cars list and stats", url: "https://gameta.gg/gta6/vehicles/cars/" },
    {
      label: "PlayDay - Every bike with ratings",
      url: "https://playday.one/2026/11/18/every-bike-in-gta-6/",
    },
    {
      label: "GTABoss - Cars list including special versions",
      url: "https://www.gtaboss.gg/gta-6/vehicles/cars",
    },
    { label: "MeowDB - Vehicles and tuning stats", url: "https://meowdb.com/gta6/vehicles" },
    { label: "Dexerto - Fastest cars", url: "https://www.dexerto.com/wikis/gta-6/fastest-cars/" },
    {
      label: "SixShore - 100% requirements",
      url: "https://sixshore.com/gta-6/guides/100-percent-completion/",
    },
  ],
  related: [
    {
      href: "/gta-6-money",
      label: "How to make money in GTA 6",
      desc: "Sell cars to the right buyer",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Clear the vehicle icon",
    },
    {
      href: "/gta-6-cheats",
      label: "Vehicle spawn cheats",
      desc: "Codes for a Thrax, a tank and a jet",
    },
    { href: "/gta-6-map", label: "GTA 6 map", desc: "Counties, towns and distances" },
    { href: "/gta-6-weapons", label: "Weapons and prices", desc: "All 53 guns" },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Including the 200 vehicle scans",
    },
  ],
  breadcrumb: [{ label: "GTA 6 Vehicles" }],
};
