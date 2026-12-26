import type { SitePage } from "@/data/pages";

export const platformsPage: SitePage = {
  path: "/gta-6-platforms",
  status: "scheduled",
  publishAt: "2026-09-04T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Platforms: PS5, Xbox, Cloud and What Won't Run It",
  seoTitle: "GTA 6 Platforms: PS5, Xbox, Cloud and PC Status",
  metaDescription:
    "GTA 6 runs on PS5, PS5 Pro and Xbox Series X|S. Compare resolution, frame rate and storage, and see how to stream it on Xbox One or a Samsung TV.",
  primaryKeyword: "GTA 6 platforms",
  quickAnswer:
    "GTA 6 is out on PS5, PS5 Pro, Xbox Series X and Xbox Series S. Every version targets 30 frames per second and can need up to 212 GB. Xbox One and some Samsung TVs can stream it through Xbox Cloud Gaming. There's no PC or PS4 version.",
  showContents: true,
  intro: [
    "We first said Xbox One couldn't play GTA 6. There's no Xbox One version, but streaming works, so we've corrected this page.",
  ],
  sections: [
    {
      heading: "Where you can play GTA 6",
      table: {
        head: ["Device", "Can it play GTA 6?"],
        rows: [
          ["PS5 and PS5 Pro", "Yes"],
          ["Xbox Series X and Series S", "Yes"],
          ["Xbox One", "Only by streaming with Xbox Cloud Gaming"],
          [
            "Samsung smart TVs (some models from 2021)",
            "Only by streaming in the Xbox app, since December 8, 2026",
          ],
          ["PC", "No. Not announced"],
          ["PS4", "No"],
          ["Nintendo Switch 2", "No. Not announced"],
        ],
      },
    },
    {
      heading: "PS5 vs PS5 Pro vs Xbox Series X vs Series S",
      table: {
        head: ["Console", "Picture", "Frame rate", "Free space"],
        rows: [
          ["PS5", "1440p, upscaled to 4K", "30 fps", "212 GB"],
          ["PS5 Pro", "1440p, upscaled to 4K with sharper PSSR", "30 fps", "212 GB"],
          ["Xbox Series X", "1440p, upscaled to 4K", "30 fps", "Up to 212 GB"],
          ["Xbox Series S", "720p, upscaled to 1080p", "30 fps", "Up to 212 GB"],
        ],
      },
      tip: "No console has a 60 fps mode. Don't buy a PS5 Pro for a higher frame rate. You get a sharper picture and better shadows, not smoother motion.",
    },
    {
      heading: "Which console is best for GTA 6?",
      table: {
        head: ["You want", "Pick"],
        rows: [
          ["The best picture", "PS5 Pro"],
          ["Good quality for less", "PS5 or Xbox Series X"],
          ["The cheapest way to play", "Xbox Series S, if you can accept a softer image"],
          ["To play without a new console", "Cloud streaming on Xbox One or a supported TV"],
        ],
      },
      body: [
        "On Series S, the game takes more than half of the usable storage on the 512 GB model. Clear space before you buy.",
      ],
      cta: {
        title: "Ready to buy?",
        text: "Prices in 14 regions, plus the $20 upgrade.",
        href: "/gta-6-price",
        label: "See GTA 6 prices",
      },
    },
    {
      heading: "How to make room for GTA 6",
      steps: [
        {
          title: "Check free space",
          text: "Aim for at least 212 GB, plus a little extra for updates.",
        },
        {
          title: "Move or delete old games",
          text: "Large online shooters are usually the biggest.",
        },
        {
          title: "Use a fast drive",
          text: "PS5 needs a compatible M.2 SSD, and Xbox needs its expansion card, to run the game from extra storage.",
        },
        {
          title: "Start the download early",
          text: "Even the boxed version downloads in full.",
        },
      ],
    },
    {
      heading: "Is GTA 6 coming to PC?",
      body: [
        "Rockstar hasn't announced it. Take-Two's boss said in May 2026 that GTA 6 was announced \"for console only so far\".",
      ],
      cta: {
        title: "Waiting for PC?",
        text: "What's official, what's rumour, and fake downloads to avoid.",
        href: "/system-requirements",
        label: "PC status",
      },
    },
  ],
  faq: [
    {
      q: "Is GTA 6 on PS4?",
      a: "No. There's no PS4 version and no announced way to stream it there.",
    },
    {
      q: "Is GTA 6 on Xbox One?",
      a: "There's no Xbox One version, but you can stream it with Xbox Cloud Gaming.",
    },
    {
      q: "Does GTA 6 run at 60 fps?",
      a: "No. It targets 30 fps on every console.",
    },
    {
      q: "How big is GTA 6?",
      a: "Rockstar Support lists up to 212 GB.",
    },
    {
      q: "Is GTA 6 on Switch 2?",
      a: "No. Nintendo has said only that it's a question for Take-Two and Rockstar.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "PS5 and Xbox Series X|S as the release platforms.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Resolution, frame rate and storage, from HeistAtlas and LibertyCity.net.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "HeistAtlas - Console details and cloud play",
      url: "https://heistatlas.com/en/pc/system-requirements/",
    },
    {
      label: "LibertyCity.net - Resolution by console",
      url: "https://libertycity.net/guides/gta-6/10789-gta-6-pc-release-date-system-requirements-ports-and-mods-everything-we-know.html",
    },
    {
      label: "Save Game Vault - Performance and platforms",
      url: "https://savegamevault.com/games/grand-theft-auto-vi/",
    },
  ],
  related: [
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
    },
    {
      href: "/system-requirements",
      label: "GTA 6 on PC",
      desc: "What's official and what isn't",
    },
    {
      href: "/analysis/gta-6-standard-vs-ultimate",
      label: "Standard or Ultimate?",
      desc: "A quick way to decide",
    },
    {
      href: "/gta-6-release-date",
      label: "GTA 6 release date",
      desc: "How the date moved",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
    {
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Platforms",
    },
  ],
};
