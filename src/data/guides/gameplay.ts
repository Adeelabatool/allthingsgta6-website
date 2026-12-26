import type { SitePage } from "@/data/pages";

export const gameplayPage: SitePage = {
  path: "/gta-6-gameplay",
  status: "scheduled",
  publishAt: "2026-09-21T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Gameplay: How It Works and What to Know First",
  seoTitle: "GTA 6 Gameplay: How It Works and What to Know First",
  metaDescription:
    "How GTA 6 plays: switching between Jason and Lucia, robberies, police Heat, money, cars and saving. Plus the early choices you can't undo.",
  primaryKeyword: "GTA 6 gameplay",
  quickAnswer:
    "GTA 6 is a single-player open-world crime game with two leads, Jason and Lucia. You switch between them from Chapter 2, rob shops, gangs and banks, and manage what police know about you. Missions can't be replayed, so save before big ones.",
  showContents: true,
  intro: [
    "This is the short version of every main system, with a link to the full guide for each. It has no story spoilers.",
  ],
  sections: [
    {
      heading: "10 things to know before you start",
      list: [
        "You can't replay missions. Keep a manual save in a separate slot.",
        "Money you carry can be lost. Money in the bank is much safer.",
        "Most Chapter 1 cash disappears at the end of the chapter. Only Family Savings carries over.",
        "Family Savings can't be withdrawn, but it can't be lost either.",
        "Police need a report before they come, so witnesses and alarms matter.",
        "Wear a mask before a crime, not after.",
        "You can't buy cars. Steal one, then register it if you want to keep it.",
        "You can carry two sidearms and two long guns. The rest stays in your trunk.",
        "Killing civilians and police pushes your Criminal Profile the wrong way. One guide warns the lowest level is permanent and affects the ending.",
        "Cheats turn off saving and trophies until you reload.",
      ],
      cta: {
        title: "Worried about losing progress?",
        text: "See the exact mission to stop before in every chapter.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "Playing as Jason and Lucia",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Who do you start as?", "Lucia in the prologue, then Jason in Chapter 1"],
          ["When can you switch?", "From the Chapter 2 mission Coffee Break"],
          ["Do they share money?", "Each has a bank account, and Family Savings is shared"],
          ["Do they share cops?", "Police can recognise them as a pair. Splitting up clears that"],
          ["Do their bodies change?", "Yes. Food, sleep and training affect them"],
        ],
      },
      body: [
        "Read more about [Jason](/wiki/characters/jason) and [Lucia](/wiki/characters/lucia).",
      ],
    },
    {
      heading: "What you can rob, and when",
      table: {
        head: ["Target", "Opens", "Typical pay", "Risk"],
        rows: [
          ["Small stores", "Start of the game", "A few hundred to $2,000", "Medium"],
          ["Gang hideouts", "Chapter 1", "$1,400 to $32,000", "High"],
          ["[Jewelry stores](/gta-6-jewelry-stores)", "Chapter 3", "$10,000 to $25,000", "Medium"],
          ["ATMs", "Chapter 3", "$7,000 to $13,000", "Medium"],
          ["Small banks", "Chapter 3", "$5,000 to $45,000", "High"],
          [
            "[Bank vaults](/gta-6-bank-vaults)",
            "End of Chapter 4",
            "$65,000 to $205,000",
            "Very high",
          ],
        ],
      },
      cta: {
        title: "Which one should you do now?",
        text: "The best method for your chapter, and the mistakes that cost the most.",
        href: "/gta-6-money",
        label: "Open the money guide",
      },
    },
    {
      heading: "Police and Heat",
      body: [
        "There are six stars, and red icons show what police know: your look, clothes, car, gun, partner or CCTV footage. Getting away means breaking line of sight, leaving the area and changing what they recognised.",
        "Officers don't show on the minimap. Use Focus to see where they are.",
      ],
      cta: {
        title: "Can't shake the police?",
        text: "Match each icon to its fix, in the right order.",
        href: "/wiki/gangs/police-system",
        label: "How to lose the cops",
      },
    },
    {
      heading: "How fast travel works",
      body: ["You can't jump to a place from the map. These are the quick ways to get around:"],
      table: {
        head: ["Method", "When", "Cost"],
        rows: [
          ["Paradise Taxi", "Early in Chapter 1", "The fare, plus $100 to skip the ride"],
          ["RydeMe app", "Most guides say Chapter 2", "The fare, plus $100 to skip the ride"],
          ["Bus and metro", "No date given", "Low"],
          ["Switch to the other lead", "Chapter 2", "Free"],
        ],
      },
      tip: "To skip a ride, hold L2 (LT on Xbox) on the driver, then press Triangle (Y). Your partner is often near the safehouse, so switching is the cheapest trip home.",
    },
    {
      heading: "Focus: the most useful button in the game",
      body: [
        "Click both sticks to turn on Focus. In a fight it slows time. Outside a fight you can leave it on and look around.",
      ],
      after: [
        "Focus gets stronger with calm activities such as fishing and pool. Unlike strength and cardio, it doesn't fade if you stop.",
      ],
      table: {
        head: ["Colour in Focus", "What it means"],
        rows: [
          ["Red", "Enemies and weapons"],
          ["Yellow", "Things you can use"],
          ["Green", "Cash"],
        ],
      },
    },
    {
      heading: "Saving, and why you need more than one save",
      body: [
        "There are 15 manual save slots under Pause, Game, Save Game. Autosave is reported to run when a mission ends, and you can't save inside a mission.",
      ],
      steps: [
        {
          title: "Save when a chapter starts",
          text: "This is your safety net if you miss something.",
        },
        {
          title: "Save before a big mission",
          text: "Missions can't be replayed.",
        },
        {
          title: "Save before you experiment",
          text: "A violent rampage can hurt your Criminal Profile for good.",
        },
        {
          title: "Never use one slot only",
          text: "A bug in your only save means starting again.",
        },
      ],
    },
    {
      heading: "Is there a difficulty setting?",
      body: [
        "Not in the usual sense. There are two switches in the Gameplay menu: Accessible Combat and Reduced Vehicle Damage. One outlet reports that they don't turn off trophies.",
        "If you're used to GTA 5, change the control scheme from Default to Classic. It puts running back on Cross (A on Xbox). See the [best settings](/gta-6-best-settings) for the rest.",
      ],
    },
    {
      heading: "Food, sleep and training",
      after: [
        "Both leads have their own body and their own stats. Strength and cardio fade if you stop training, so a short session now and then is better than one long one.",
      ],
      table: {
        head: ["Do this", "What it helps"],
        rows: [
          ["Eat and drink", "Health, stamina and Focus for a while"],
          ["Sleep", "A bonus, and it changes the time of day"],
          ["Shower", "Washes off blood, which police can notice"],
          ["Train", "Strength raises health, and cardio raises stamina"],
        ],
      },
    },
    {
      heading: "Cars, guns and gear",
      list: [
        "Cars: 157 base models. The Truffade Thrax is the fastest normal one. See [all vehicles](/gta-6-vehicles).",
        "Guns: 53, bought at Ammu-Nation, Chuck's or hunting stores. See [prices and damage](/gta-6-weapons).",
        "Garages: the only property you can buy, from Chapter 2.",
        "Clothes: useful, not only cosmetic. A spare outfit in your trunk can end a chase.",
      ],
    },
    {
      heading: "Things to do outside missions",
      body: [
        "The 100% checklist shows how much side content there is. These are some of the biggest [activities](/gta-6-activities):",
      ],
      table: {
        head: ["Activity", "How many"],
        rows: [
          ["Stunts", "397"],
          ["Cocaine flamingos to shoot", "125"],
          ["Basketball hoops", "100"],
          ["Drone time trials", "42"],
          ["Races", "40"],
          ["Underwater discoveries", "33"],
          ["Meditation spots", "18"],
          ["Card sets to collect", "18"],
        ],
      },
      cta: {
        title: "Track it all in one place",
        text: "Tick off each requirement and pick up where you left off.",
        href: "/gta-6-100-percent",
        label: "Open the checklist",
      },
    },
    {
      heading: "What GTA 6 doesn't have",
      list: [
        "No online mode yet. Rockstar hasn't announced one. See [GTA 6 Online](/gta-6-online).",
        "No PC version yet. See [PC status](/system-requirements).",
        "No stock market or businesses to own.",
        "No car dealers.",
        "No gangs to join and no turf wars.",
        "No third playable character.",
      ],
    },
  ],
  faq: [
    {
      q: "Is GTA 6 single player?",
      a: "Yes. It launched with a story mode only and no co-op.",
    },
    {
      q: "How long is GTA 6?",
      a: "Most guides say 50 to 65 hours for the story, and well over 100 for everything.",
    },
    {
      q: "Can you switch characters at any time?",
      a: "In free roam, yes, once switching opens in Chapter 2. Missions can limit it.",
    },
    {
      q: "Does GTA 6 have weight and muscle?",
      a: "Yes. Food and training change both leads, for the first time since GTA San Andreas.",
    },
    {
      q: "Is there a fast travel option?",
      a: "Not from the map. Take a taxi or a RydeMe and pay $100 on top of the fare to skip the ride.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "Two playable leads and the single-player format, from Rockstar.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't played the game for this guide.",
    },
    {
      kind: "reported",
      usage: "Unlocks, payouts and counts, from launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Points we couldn't confirm are marked.",
    },
  ],
  sources: [
    {
      label: "GTA Playbook - Chapters and unlocks",
      url: "https://gtaplaybook.com/gta6/chapters/",
    },
    {
      label: "Conquest Capped - Money and limits",
      url: "https://conquestcapped.com/guides/gta-6/make-money-fast/",
    },
    {
      label: "GTABase - Wanted level and Heat",
      url: "https://www.gtabase.com/articles/gta-6/gta-6-wanted-level-explained-police-system-guide",
    },
    {
      label: "SixShore - 100% requirements",
      url: "https://sixshore.com/gta-6/guides/100-percent-completion/",
    },
    {
      label: "GAMES.GG - Weapons and carry limits",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-weapons-list/",
    },
    {
      label: "SixShore - Travel, saving and settings",
      url: "https://sixshore.com/gta-6/guides/beginner-tips/",
    },
    {
      label: "GameSpot - Focus and fast travel",
      url: "https://www.gamespot.com/articles/gta-6-tips-everything-i-wish-i-knew-before-i-started-playing/",
    },
    {
      label: "Leonida Hub - Save slots and first hours",
      url: "https://leonidahub.org/en/news/gta-6-beginner-s-guide-10-things-to-do-in-your-first-hour-how-not-to-lose-money-and-what-each-chapter-unlocks",
    },
  ],
  related: [
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and its fix",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "The best guns for the least cash",
    },
    {
      href: "/gta-6-vehicles",
      label: "Fastest cars and bikes",
      desc: "And how to keep one",
    },
    {
      href: "/gta-6-characters",
      label: "Characters and cast",
      desc: "Who everyone is, without spoilers",
    },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Track all 35 requirements",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Gameplay",
    },
  ],
};
