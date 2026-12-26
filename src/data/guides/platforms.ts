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
      tip: "No console has a 60 fps mode. Don't buy a PS5 Pro for a higher frame rate. The right [settings](/gta-6-best-settings) help more. You get a sharper picture and better shadows, not smoother motion.",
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
      heading: "How to play GTA 6 by streaming",
      body: [
        "Streaming lets an older console or a TV run the game, because the work happens on Microsoft's servers. It's the only way to play on Xbox One.",
      ],
      steps: [
        {
          title: "Check your device",
          text: "You need an Xbox One, or one of the newer Samsung TVs that Microsoft supports. It hasn't named every model.",
        },
        {
          title: "Check what you need to pay",
          text: "Look at the Xbox store page for the current plan and region rules before you buy the game.",
        },
        {
          title: "Connect a controller",
          text: "TVs need a Bluetooth controller.",
        },
        {
          title: "Use a wired connection if you can",
          text: "Streaming depends on your internet, and Wi-Fi is the usual cause of blur and delay.",
        },
      ],
      tip: "Test another streamed game first. If that feels slow to you, GTA 6 will too, especially in shootouts and fast driving.",
    },
    {
      heading: "Should you upgrade your console for GTA 6?",
      table: {
        head: ["You have", "Our advice"],
        rows: [
          ["Xbox One", "Try streaming before you spend money"],
          ["PS4", "You need a new console. There's no way to stream it there"],
          ["Xbox Series S", "Keep it. It runs the same game at a lower resolution"],
          ["PS5 or Series X", "Keep it"],
          ["PS5 and a large 4K TV", "A Pro looks sharper, but it runs at the same 30 fps"],
          ["Gaming PC only", "Wait, or buy a console. No PC version is announced"],
        ],
      },
      after: [
        "All versions have the same story, map and missions. The console changes how it looks, not what you can do.",
      ],
    },
    {
      heading: "What does 1440p upscaled to 4K mean?",
      body: [
        "The console draws the picture at 1440p, then software fills in detail to fit a 4K screen. PS5 Pro uses Sony's PSSR for this, and Series S uses a method called FSR to go from 720p to 1080p.",
        "In practice, you'll see the difference most in fine detail: distant trees, power lines and hair. On a 1080p TV, the gap between consoles is much smaller.",
      ],
    },
    {
      heading: "Problems fixed since launch",
      body: [
        "If you tried the game in its first week and had trouble, update it. Rockstar has fixed crashes, black screens and autosaves since then. It also fixed a bug that let the Xbox version run above its 30 fps limit after you resumed it.",
      ],
      cta: {
        title: "See all the updates",
        text: "Dates, sizes and what each one fixed.",
        href: "/news/gta-6-patch-notes",
        label: "Update history",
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
    {
      heading: "Do both leads look and play the same on every console?",
      body: [
        "Yes. No console is missing missions, areas or characters. There's also no exclusive content for PlayStation or Xbox that we could find, even though Sony promoted the game heavily.",
      ],
      table: {
        head: ["Feature", "PS5", "Xbox Series X|S"],
        rows: [
          ["Same story and map", "Yes", "Yes"],
          ["Trophies or achievements", "Trophies", "Achievements"],
          ["Adaptive triggers", "Yes", "No"],
          ["Cloud streaming on TVs", "No", "Yes, on some Samsung TVs"],
          ["Share of sales, by estimate", "About 76%", "About 24%"],
        ],
      },
    },
    {
      heading: "Can you move your save between consoles?",
      body: [
        "Between two PS5s, or between two Xbox consoles, your platform's cloud saves should do it. Between PlayStation and Xbox, we found no way to do it, and Rockstar hasn't announced one.",
        "So choose your console family before you start. If your friends play on the other one, that doesn't matter yet, because there's no online mode.",
      ],
    },
    {
      heading: "Which TV settings help?",
      list: [
        "Turn on Game Mode. At 30 fps, extra delay from the TV is easy to feel.",
        "Turn off motion smoothing. It can make faces and cars look strange.",
        "Set the brightness in the game first, and then adjust the TV.",
        "On Series S, sit a little further back from a large 4K screen. The softer picture is less obvious.",
      ],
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
