import type { NewsItem } from "@/data/news";

export const newsPatch: NewsItem = {
  slug: "gta-6-patch-notes",
  title: "GTA 6 Patch Notes: Every Update So Far and What Still Isn't Fixed",
  summary:
    "Five updates since November 13, what each one fixed, and the bugs players still report.",
  category: "rockstar-updates",
  date: "2026-12-26",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  schemaType: "NewsArticle",
  seoTitle: "GTA 6 Patch Notes: Every Update and What's Not Fixed",
  metaDescription:
    "The latest GTA 6 update is 1.003.001 from December 8, 2026. See every update since launch, what each one fixed, and which bugs players still report.",
  quickAnswer:
    "The latest GTA 6 update is version 1.003.001, released on December 8, 2026. On Xbox it's called 1.0.3.1. It fixed three story missions that could stop your progress: Fully Catered, Power Play and The Cartel Heist. We found no newer update on December 26.",
  showContents: true,
  intro: ["None of the updates has added missions, cars or modes. They're all bug fixes."],
  sections: [
    {
      heading: "Every GTA 6 update at a glance",
      table: {
        head: ["Date", "PS5 version", "Size on PS5", "Size on Xbox", "Main change"],
        rows: [
          [
            "December 8",
            "1.003.001",
            "About 600 MB",
            "About 1.8 GB",
            "Three broken missions fixed",
          ],
          [
            "November 30",
            "1.003.000",
            "About 1.2 GB",
            "About 2.3 GB",
            "117 fixes in every chapter",
          ],
          [
            "November 23",
            "1.002.002",
            "Not listed",
            "Not listed",
            "Seven fixes for crashes, saves and calls",
          ],
          ["November 16", "1.002.001", "About 600 MB", "About 1.6 GB", "No notes, before launch"],
          ["November 13", "1.002.000", "About 1 GB", "About 2.2 GB", "No notes, before launch"],
        ],
      },
      tip: "You may see the number 930.087.001. That's Rockstar's own name for the November 30 update. The December 8 fixes were added to the same page, which is why many sites mix the two up.",
    },
    {
      heading: "What the December 8 update fixed",
      body: ["This is the one that matters if your story is stuck."],
      table: {
        head: ["Mission", "What went wrong", "Now"],
        rows: [
          ["Fully Catered", "It appeared twice and crashed at the end", "Fixed"],
          ["Power Play", "You couldn't photograph targets or turn the whiteboard", "Fixed"],
          ["The Cartel Heist", "Explosive bags vanished from the van after you died", "Fixed"],
        ],
      },
      list: [
        "Autosaves that didn't work as expected.",
        "Wanted Levels that weren't applied correctly.",
        "Characters that looked merged or invisible.",
        "Heat haze and objects changing detail too suddenly.",
      ],
      cta: {
        title: "About to start The Cartel Heist?",
        text: "It ends Chapter 3, so check what to finish first.",
        href: "/gta-6-missions",
        label: "Points of no return",
      },
    },
    {
      heading: "What the November 30 update fixed",
      body: [
        "This was the big one, with 117 fixes by one count. Rockstar said it dealt with a large number of problems that blocked progress across all chapters.",
      ],
      list: [
        "Story and optional missions that wouldn't start or finish.",
        "Missing Tourists in Chapter 3, which could stop you changing characters.",
        "Jason not keeping Lucia's clothes bag.",
        "A false warning that the game couldn't autosave.",
        "Wanted Levels you got with no witnesses around.",
        "Crashes, black screens and sound problems.",
        "An Xbox bug that let the game run above 30 fps after you resumed it.",
      ],
      after: [
        "That last one surprised people. Some Xbox players liked the extra frames, but it was a fault and not a hidden performance mode.",
      ],
    },
    {
      heading: "What the November 23 update fixed",
      body: [
        "The first update with public notes came four days after launch. It had seven fixes. The most important was for phone calls that never came, because some missions only start after a call. It also fixed several crashes, failed autosaves, weather that stayed the same, and a Wanted Level you couldn't lose.",
      ],
      cta: {
        title: "Still can't lose the cops?",
        text: "It may be Heat, not a bug. Match the icon to its fix.",
        href: "/wiki/gangs/police-system",
        label: "How to clear Heat",
      },
    },
    {
      heading: "Bugs players still report",
      body: [
        "These weren't clearly fixed in Rockstar's notes. Reports from players aren't the same as proof, so we've said how sure we are.",
      ],
      table: {
        head: ["Problem", "What's known"],
        rows: [
          [
            "Raul's Plan gets stuck in Chapter 4",
            "Rockstar's notes don't name it. One site says it was fixed on November 30, but we found no clear confirmation",
          ],
          ["Weather stays the same", "Fixed twice in the notes, and some players still saw it"],
          ["Race opponents catch up too easily", "Reported by players, not in the notes"],
          ["Missed phone calls", "Fixed on November 23, but still reported by some"],
        ],
      },
      tip: "If the weather is stuck on PS5, some players say that clearing the console's system cache helped. Look up Sony's own steps first.",
    },
    {
      heading: "Do the money glitches still work?",
      body: [
        "Not the original one. The first stash bag trick stopped after December 8, although Rockstar's notes don't mention it. Newer versions were still being reported on December 21.",
        "We don't recommend them. A trick that confuses your save can cost you more than it earns, and missions can't be replayed. Normal jobs pay well by Chapter 3.",
      ],
      cta: {
        title: "Earn it the safe way",
        text: "The best paid jobs in each chapter.",
        href: "/gta-6-money",
        label: "Money guide",
      },
    },
    {
      heading: "What update sizes tell you",
      body: [
        "The updates have been small for a game that needs over 200 GB. The biggest was about 1.2 GB on PS5 and 2.3 GB on Xbox. That's normal for bug fixes.",
        "A new story chapter or an online mode would be many times larger. So if you see a download of 20 GB or more one day, it's a sign that Rockstar has added something. Nothing like that has happened yet.",
      ],
    },
    {
      heading: "How to update GTA 6",
      steps: [
        {
          title: "Close the game fully",
          text: "An update can't install while the game is running.",
        },
        {
          title: "PS5: check for updates",
          text: "Highlight the game, press Options and choose Check for Update.",
        },
        {
          title: "Xbox: check for updates",
          text: "Go to My games and apps, then Manage, then Updates.",
        },
        {
          title: "Make a manual save afterwards",
          text: "Use a new slot, so you always have one from before any problem.",
        },
        {
          title: "Check the version",
          text: "It should say 1.003.001 on PS5 or 1.0.3.1 on Xbox.",
        },
      ],
      tip: "Stuck in a mission after updating? Load a save from before it started. A fix often can't repair a mission that's already broken in your save.",
    },
    {
      heading: "Which bugs should make you stop playing?",
      body: [
        "Most bugs are harmless. These are the ones where it's worth stopping, because playing on can cost you hours.",
      ],
      table: {
        head: ["What you see", "What to do"],
        rows: [
          ["No autosave icon for a long time", "Make a manual save now, in a new slot"],
          [
            "A mission character never calls",
            "Check for an update, then reload your last manual save",
          ],
          ["A mission is listed twice", "Update before you start either one"],
          ["You can't switch between Jason and Lucia", "Reload your last manual save"],
        ],
      },
      tip: "Missions can't be replayed, so keep at least three manual saves: one from this chapter, one from the last and one from the start.",
    },
    {
      heading: "Did the updates change how the game plays?",
      body: [
        "Not on purpose, going by the notes. They list fixes and no changes to money, guns or difficulty.",
        "Players have reported two small differences that aren't in the notes. Store owners seem to hand over cash without the short wait, and the Photo Studio camera zooms closer. Nobody has confirmed either one, so treat them as rumours.",
      ],
    },
    {
      heading: "When is the next update?",
      body: [
        "Rockstar hasn't given a date. The first three came one week and then eight days apart, and nothing has followed since December 8. That's normal over the holidays.",
        "There's no sign of a content update either. Rockstar hasn't announced story add-ons, a Christmas event or an online mode.",
      ],
      cta: {
        title: "Waiting for online?",
        text: "What Rockstar has and hasn't said.",
        href: "/gta-6-online",
        label: "GTA 6 Online status",
      },
    },
  ],
  faq: [
    {
      q: "What is the latest GTA 6 version?",
      a: "1.003.001 on PS5 and 1.0.3.1 on Xbox, from December 8, 2026.",
    },
    {
      q: "Does the update add a 60 fps mode?",
      a: "No. GTA 6 still targets 30 fps on every console.",
    },
    {
      q: "Is there a GTA 6 Christmas update?",
      a: "No. GTA Online has a holiday event, but GTA 6 doesn't.",
    },
    {
      q: "Will an update delete my save?",
      a: "It isn't supposed to. Keep a manual save in a separate slot anyway.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The fixes themselves, from Rockstar's support notes as quoted by the listed sites.",
    },
    {
      kind: "reported",
      usage: "Version numbers, sizes, remaining bugs and glitch status.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "Vice Atlas - Every GTA 6 update",
      url: "https://www.vice-atlas.com/briefings/gta6-patch-notes/",
    },
    {
      label: "Rockstar Report - Patch tracker with sizes",
      url: "https://rockstarreport.com/features/gta-6-updates-patch-notes-tracker",
    },
    {
      label: "GTA 6 Times - Update timeline",
      url: "https://gta6times.com/gta-6/updates",
    },
    {
      label: "GameBrief - What still isn't fixed",
      url: "https://www.gamebrief.net/gta-6/gta-6-patch-notes",
    },
  ],
  related: [
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
      type: "pillar",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and its fix",
      type: "pillar",
    },
    {
      href: "/gta-6-money",
      label: "How to make money",
      desc: "The best method for each chapter",
      type: "pillar",
    },
    {
      href: "/news/gta-6-sales",
      label: "GTA 6 sales",
      desc: "Official figures and estimates",
      type: "pillar",
    },
    {
      href: "/wiki/characters/raul-bautista",
      label: "Raul's missions",
      desc: "Including the ones that were broken",
      type: "pillar",
    },
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
      type: "pillar",
    },
  ],
};
