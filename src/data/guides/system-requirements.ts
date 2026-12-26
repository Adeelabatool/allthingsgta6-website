import type { SitePage } from "@/data/pages";

export const systemRequirementsPage: SitePage = {
  path: "/system-requirements",
  status: "scheduled",
  publishAt: "2026-09-05T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 on PC: Requirements, Release Date and What's Official",
  seoTitle: "GTA 6 PC Requirements: Is It Out and What's Official",
  metaDescription:
    "GTA 6 isn't on PC, and Rockstar hasn't published PC requirements. See what Take-Two has said, the 2027 rumour, and how to spot fake PC downloads.",
  primaryKeyword: "GTA 6 PC requirements",
  quickAnswer:
    "There are no official GTA 6 PC requirements, because Rockstar hasn't announced a PC version. Any exact CPU or graphics card list is an estimate. One report points to early 2027, but it isn't confirmed.",
  showContents: true,
  intro: [
    "We checked this on December 26, 2026. We don't publish our own guess, because estimates get copied until they look official.",
  ],
  sections: [
    {
      heading: "GTA 6 PC status",
      table: {
        head: ["Question", "Answer"],
        rows: [
          ["Is GTA 6 on PC?", "No"],
          ["Is a PC version announced?", "No"],
          ["Is there a date?", "No. A report suggests the first quarter of 2027"],
          ["Are there official requirements?", "No"],
          ["Is there a Steam or Epic page?", "No official one"],
          ["Can you stream it to a PC?", "Not officially at launch"],
        ],
      },
    },
    {
      heading: "What Take-Two has actually said",
      table: {
        head: ["Date", "Statement"],
        rows: [
          [
            "May 21, 2026",
            'CEO Strauss Zelnick said GTA 6 was announced "for console only so far"',
          ],
          [
            "September 17, 2026",
            "He said the company releases on platforms with a meaningful audience",
          ],
        ],
      },
      body: ["None of this rules PC out, and none of it is a promise."],
    },
    {
      heading: "How long did older Rockstar games take?",
      table: {
        head: ["Game", "Console", "PC", "Wait"],
        rows: [
          ["GTA 5", "September 2013", "April 2015", "About 19 months"],
          ["Red Dead Redemption 2", "October 2018", "November 2019", "About 12 months"],
          ["GTA 6", "November 2026", "Not announced", "Unknown"],
        ],
      },
      body: [
        "If GTA 6 followed the same pattern, PC would arrive between late 2027 and mid-2028. The early 2027 report would be much faster than Rockstar has managed before, which is a good reason to be careful with it.",
      ],
      cta: {
        title: "Don't want to wait?",
        text: "GTA 5 is on PC today. See how the two compare.",
        href: "/analysis/gta-6-vs-gta-5-comparison",
        label: "GTA 6 vs GTA 5",
      },
    },
    {
      heading: "What about the SixM trademark?",
      body: [
        "In December 2026, Take-Two applied to trademark the name SixM. FiveM is a platform for custom GTA 5 servers on PC, so many sites took this as a sign that a PC version is close.",
        "It's a clue, not proof. The filings don't mention GTA 6 or PC, and the applications haven't been approved yet.",
      ],
      cta: {
        title: "What SixM really tells us",
        text: "The filings, the FiveM link and the open questions.",
        href: "/news/sixm-trademark-gta-6-online",
        label: "Read the story",
      },
    },
    {
      heading: "PC rumours, checked",
      table: {
        head: ["Rumour", "What we found"],
        rows: [
          ["It comes out in early 2027", "Reported, but not confirmed by Rockstar"],
          [
            "Hidden Steam entries prove it",
            "Blank test entries were linked to Rockstar North. They don't name GTA 6",
          ],
          ["The requirements have leaked", "No. Every list we've seen is an estimate"],
          ["You can download a PC beta", "Fake"],
          [
            "Cloud gaming brings it to PC",
            "Not at launch. An Xbox executive said it wouldn't be streamed to PC",
          ],
        ],
      },
      tip: "A useful test for any PC rumour: does it link to Rockstar or Take-Two? If not, it's a guess, whoever is repeating it.",
    },
    {
      heading: "What the console version tells us",
      list: [
        "Storage: up to 212 GB on console, so expect a large PC download.",
        "Drive: the game was built for fast SSDs.",
        "Frame rate: 30 fps on every console, even PS5 Pro. It's a demanding game.",
        "Resolution: 1440p upscaled on PS5 and Series X, and 720p upscaled on Series S.",
      ],
      tip: "Don't buy PC parts for GTA 6 yet. Better or cheaper hardware may be out by the time requirements exist.",
    },
    {
      heading: "Should you upgrade your PC now?",
      table: {
        head: ["Your situation", "What we'd do"],
        rows: [
          ["Your PC plays current games well", "Nothing. Wait for real requirements"],
          ["You need a new PC anyway", "Buy for the games you play today"],
          ["You have an old hard drive", "A fast SSD helps every game, so it's the safest upgrade"],
          ["You only want a PC for GTA 6", "Wait. You could wait a year or more"],
        ],
      },
      after: [
        "We can say a few safe things. The console version needs an SSD and over 200 GB, so storage is a sensible thing to plan for. It also runs at 30 fps on every console, so high frame rates on PC will probably need strong hardware.",
      ],
    },
    {
      heading: "What would make a PC version official?",
      steps: [
        {
          title: "A Rockstar Newswire post",
          text: "This is where Rockstar announces releases.",
        },
        {
          title: "A store page linked from Rockstar's site",
          text: "On the Rockstar store, Steam or Epic.",
        },
        {
          title: "Published requirements",
          text: "Rockstar gave exact minimum and recommended parts for both GTA 5 and Red Dead Redemption 2.",
        },
        {
          title: "A pre-load date",
          text: "This is usually the last step before launch.",
        },
      ],
      after: [
        'None of these had happened when we last checked. We\'ll replace the "not announced" lines on this page with real numbers if they do.',
      ],
    },
    {
      heading: "How to spot a fake GTA 6 PC download",
      list: [
        'It offers a PC version, beta or "early port". None exists.',
        "It asks you to finish a survey or install a launcher.",
        "It has a small file size. The real console download can be over 200 GB.",
        "The Steam or Epic page isn't linked from Rockstar's own site.",
      ],
      cta: {
        title: "Play it properly today",
        text: "See which consoles run it, and how to stream it.",
        href: "/gta-6-platforms",
        label: "Compare platforms",
      },
    },
    {
      heading: "What GTA 5 and Red Dead 2 asked for on PC",
      body: [
        "These are the official minimum parts for Rockstar's last two PC games. They aren't a forecast for GTA 6, but they show how much each game asked for on its release day.",
      ],
      table: {
        head: ["Game", "Memory", "Graphics card", "Storage"],
        rows: [
          ["GTA 5 (2015)", "4 GB", "GeForce 9800 GT 1 GB", "72 GB"],
          ["Red Dead Redemption 2 (2019)", "8 GB", "GeForce GTX 770 2 GB", "150 GB"],
        ],
      },
      after: [
        "Both used parts that were several years old at the time. Rockstar has tended to support older PCs at low settings, which is a reason not to panic.",
      ],
    },
    {
      heading: "Can you play GTA 6 on a PC today?",
      body: [
        "Only by streaming from a console you own. Sony and Microsoft both have apps that show your console's screen on a PC.",
      ],
      list: [
        "You need a PS5 or Xbox Series console with GTA 6 installed.",
        "The console must be on, or in rest mode with remote play allowed.",
        "The picture depends on your home network, so use a cable if you can.",
        "It won't add a higher frame rate or PC mods.",
      ],
      cta: {
        title: "Pick the right console",
        text: "A quick guide to all four.",
        href: "/gta-6-platforms",
        label: "Compare consoles",
      },
    },
    {
      heading: "Will GTA 6 have mods on PC?",
      body: [
        "Nobody knows, because the PC version isn't announced. Rockstar bought the team behind FiveM in 2023, so it's more open to some kinds of mods than it used to be. In December 2026, though, Take-Two was also reported to be acting against an unofficial multiplayer project.",
      ],
    },
  ],
  faq: [
    {
      q: "Can my PC run GTA 6?",
      a: "Nobody can say yet. There's no PC version and no official requirements.",
    },
    {
      q: "When is GTA 6 coming to PC?",
      a: "There's no date. Early 2027 has been reported but not confirmed.",
    },
    {
      q: "Is GTA 6 on Steam?",
      a: "No.",
    },
    {
      q: "Can I play GTA 6 on a Steam Deck?",
      a: "Not directly. You could stream it from a console you own.",
    },
    {
      q: "How much RAM will GTA 6 need on PC?",
      a: "Rockstar hasn't said. The console version isn't a reliable guide to that.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "No PC version or requirements have been announced.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Take-Two statements, console details and the 2027 report, from the listed sites.",
    },
    {
      kind: "speculation",
      usage:
        "The late 2027 to mid-2028 range is our own calculation from past gaps, not a prediction.",
    },
  ],
  sources: [
    {
      label: "HeistAtlas - PC statements and console details",
      url: "https://heistatlas.com/en/pc/system-requirements/",
    },
    {
      label: "Red Bull - PC release and what's been said",
      url: "https://www.redbull.com/us-en/gta-6-release-guide",
    },
    {
      label: "LibertyCity.net - PC rumours and fakes",
      url: "https://libertycity.net/guides/gta-6/10789-gta-6-pc-release-date-system-requirements-ports-and-mods-everything-we-know.html",
    },
    {
      label: "GTA Culture - PC release status",
      url: "https://gtaculture.com/guides/gta-6-pc-release-status",
    },
  ],
  related: [
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
    },
    {
      href: "/analysis/gta-6-vs-gta-5-comparison",
      label: "GTA 6 vs GTA 5",
      desc: "What changed and which to play",
    },
    {
      href: "/gta-6-price",
      label: "GTA 6 price by country",
      desc: "14 regions side by side",
    },
    {
      href: "/gta-6-release-date",
      label: "GTA 6 release date",
      desc: "How the date moved",
    },
    {
      href: "/gta-6-online",
      label: "GTA 6 Online",
      desc: "What Rockstar has and hasn't said",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 on PC",
    },
  ],
};
