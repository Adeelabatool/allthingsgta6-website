import type { SitePage } from "@/data/pages";

export const cheatsPage: SitePage = {
  path: "/gta-6-cheats",
  status: "scheduled",
  publishAt: "2026-12-26T09:00:00Z",
  lastVerified: "2027-01-02",
  title: "GTA 6 Cheats: All 61 Codes for PS5 and Xbox",
  seoTitle: "GTA 6 Cheats: All 61 Codes for PS5 and Xbox",
  metaDescription:
    "All 61 GTA 6 cheat codes for PS5 and Xbox. Cheats only work after you finish the story. See how to unlock each one and which codes are unconfirmed.",
  primaryKeyword: "GTA 6 cheats",
  quickAnswer:
    "GTA 6 has 61 cheats, and the codes are the same on PS5 and Xbox. None of them work until you finish the main story, and most also need their own challenge done. To use one, press Up on the D-pad for your phone, hold L1 and R1 (LB and RB on Xbox), then enter the code. Cheats turn off saving and trophies.",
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
      tip: "If nothing happens, check two things. Have you finished the story on this save? Is the cheat unlocked under Progress, Cheats? A correct code does nothing until both are done.",
    },
    {
      heading: "All 61 GTA 6 cheat codes",
      body: [
        "We compared two published lists. The codes match wherever both give one, but one list still marks some as unconfirmed. Those are labelled, so you know which to try first.",
      ],
      widget: "cheats",
    },
    {
      heading: "When do cheats unlock?",
      body: [
        "Every cheat is locked until you finish the main story. PC Gamer tried codes on a save from before the ending, and they didn't work.",
        "A few cheats open with the ending. The rest each have a challenge. Progress you make during the story is reported to count, so some may be ready as soon as the credits end.",
      ],
      table: {
        head: ["Easiest cheats", "What you do", "Why bother"],
        rows: [
          ["$250,000", "Finish the story", "No extra challenge needed"],
          [
            "Unlimited Focus",
            "Finish the story",
            "Focus shows you where police are, and it never runs out",
          ],
          ["Attack Force", "Finish the story", "No extra challenge needed"],
          ["Drunk", "Finish the story and spend $2,500 on alcohol", "Silly, but quick"],
          [
            "Vehicle Force",
            "Finish the story and kill 25 enemies with a vehicle",
            "Knocks targets flying when you hit them",
          ],
          [
            "Exploding Balls",
            "Finish the story and hit 20 enemies with explosives",
            "A few grenades will do it",
          ],
        ],
      },
      tip: "Sources disagree on Cycle Weather. Some say the ending unlocks it, others say you must also reveal the whole map.",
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
      a: "Yes, 61. They only work once you finish the main story, and most also need a challenge.",
    },
    {
      q: "Can you use cheats before finishing the story?",
      a: "No. Codes do nothing on a save where the story isn't finished. You can still work on the challenges early.",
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
      a: "Yes, the Hauners Rhino Tank. You need to finish the story and complete every survival challenge first.",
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
      usage:
        "All codes and unlocks, compared across two lists from December 2026. The story lock comes from PC Gamer's own test.",
    },
    { kind: "speculation", usage: "None used. Codes marked unconfirmed by one list are labelled." },
  ],
  sources: [
    {
      label: "PC Gamer - Cheats need a finished story",
      url: "https://www.pcgamer.com/games/grand-theft-auto/im-counting-the-minutes-until-the-pc-version-fixes-the-weirdly-restrictive-cheats-in-gta-6/",
    },
    { label: "PowerPyx - All cheats", url: "https://www.powerpyx.com/gta-6-all-cheats/" },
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
      desc: "Keep a save without cheats",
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
      desc: "You need to finish the story first",
    },
  ],
  intro: [],
  breadcrumb: [{ label: "GTA 6 Cheats" }],
};
