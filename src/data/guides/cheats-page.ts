import type { SitePage } from "@/data/pages";

export const cheatsPage: SitePage = {
  path: "/gta-6-cheats",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Cheats: All 61 Codes for PS5 and Xbox",
  seoTitle: "GTA 6 Cheats: All 61 Codes for PS5 and Xbox",
  metaDescription:
    "Search all 61 GTA 6 cheat codes for PS5 and Xbox. See how to unlock each one, how to enter it, and which codes are still marked as unconfirmed.",
  primaryKeyword: "GTA 6 cheats",
  quickAnswer:
    "GTA 6 has 61 cheats, and the codes are the same on PS5 and Xbox. Each one must be unlocked before it works. Press Up on the D-pad for your phone, hold L1 and R1 (LB and RB on Xbox), then enter the code. Cheats turn off saving and trophies.",
  showContents: true,
  sections: [
    {
      heading: "How to enter a cheat",
      steps: [
        {
          title: "Save your game first",
          text: "Once a cheat is on, you can't save. Use a separate slot.",
        },
        { title: "Open your phone", text: "Press Up on the D-pad and stay on the home screen." },
        {
          title: "Hold both shoulder buttons",
          text: "Hold L1 and R1 on PS5, or LB and RB on Xbox Series X|S.",
        },
        {
          title: "Enter the arrows on the D-pad",
          text: "Keep holding while you press them in order.",
        },
        {
          title: "Check the message",
          text: "The game confirms that cheats are on and that saving and trophies are off.",
        },
      ],
      tip: "If nothing happens, you probably haven't unlocked that cheat yet. A correct code does nothing until its challenge is done.",
    },
    {
      heading: "All 61 GTA 6 cheat codes",
      body: [
        "We compared two published lists. The codes match wherever both give one, but one list still marks some as unconfirmed. Those are labelled, so you know which to try first.",
      ],
      widget: "cheats",
    },
    {
      heading: "Easiest cheats to unlock first",
      table: {
        head: ["Cheat", "What you do", "Why bother"],
        rows: [
          ["$250,000", "Finish the story", "One of only three cheats the ending unlocks"],
          [
            "Unlimited Focus",
            "Finish the story",
            "Focus shows you where police are, and it never runs out",
          ],
          ["Drunk", "Spend $2,500 on alcohol", "Silly, but quick"],
          [
            "Vehicle Force",
            "Kill 25 enemies with a vehicle",
            "Knocks targets flying when you hit them",
          ],
          ["Exploding Balls", "Hit 20 enemies with explosives", "A few grenades will do it"],
        ],
      },
      cta: {
        title: "Haven't finished the story?",
        text: "See how many missions you have left and what each chapter opens.",
        href: "/gta-6-missions",
        label: "Mission guide",
      },
    },
    {
      heading: "What cheats turn off",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Can you save?", "No, not for the rest of the session"],
          ["Do trophies and achievements work?", "No, not for the rest of the session"],
          ["Can you switch a cheat off?", "There's no off switch. Load a save from before"],
          ["Does dying end it?", "No"],
          ["Does cheat money count for Family Savings?", "One money guide says no"],
          ["Do cheats lower your wanted level?", "No. The only police cheats raise it"],
        ],
      },
      cta: {
        title: "Looking for a no-police cheat?",
        text: "There isn't one, but losing the cops is easy once you know the icons.",
        href: "/wiki/gangs/police-system",
        label: "Lose the cops",
      },
    },
  ],
  faq: [
    {
      q: "Are there cheats in GTA 6?",
      a: "Yes, 61. You unlock them through challenges, not from the start.",
    },
    {
      q: "Is there a money cheat in GTA 6?",
      a: "Yes. It adds $250,000 and unlocks when you finish the story. To earn it normally, see [how to make money](/gta-6-money).",
    },
    {
      q: "Is there a god mode cheat?",
      a: "No list we checked has one. Body Armor and No Fall Damage are the closest.",
    },
    {
      q: "Is there a tank cheat?",
      a: "Yes, the Hauners Rhino Tank. You need to complete every survival challenge first.",
    },
    {
      q: "Do PS5 and Xbox use the same cheats?",
      a: "Yes. The arrows are the same. Only the shoulder button names differ.",
    },
    {
      q: "Are there cheats for PC?",
      a: "There's no PC version yet. See the [PC status](/system-requirements).",
    },
  ],
  evidence: [
    { kind: "confirmed", usage: "None directly. Rockstar hasn't published a list of codes." },
    { kind: "observed", usage: "None of our own. We haven't tested this in the game." },
    {
      kind: "reported",
      usage: "All codes and unlocks, compared across two lists from December 2026.",
    },
    { kind: "speculation", usage: "None used. Codes marked unconfirmed by one list are labelled." },
  ],
  sources: [
    { label: "OutputLag - All 61 cheats", url: "https://outputlag.com/guides/gta-6-cheats/" },
    {
      label: "Conquest Capped - Cheats and unconfirmed codes",
      url: "https://conquestcapped.com/guides/gta-6/cheats/",
    },
    { label: "Game8 - List of cheats", url: "https://game8.co/games/GTA-6/archives/638611" },
    {
      label: "Rare Thief - Cheats and trophies",
      url: "https://rarethief.com/all-gta-vi-cheat-codes/",
    },
  ],
  related: [
    {
      href: "/gta-6-money",
      label: "Make money without cheats",
      desc: "Keep your saves and trophies",
    },
    {
      href: "/gta-6-100-percent",
      label: "100% checklist",
      desc: "Many cheats unlock along the way",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "What the weapon cheats are worth",
    },
    {
      href: "/gta-6-vehicles",
      label: "Fastest cars and bikes",
      desc: "Compare the cars you can spawn",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "No cheat does this for you",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and chapters",
      desc: "Finish the story to unlock three cheats",
    },
  ],
  intro: [],
  breadcrumb: [{ label: "GTA 6 Cheats" }],
};
