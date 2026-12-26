import type { SitePage } from "@/data/pages";

export const trailersPage: SitePage = {
  path: "/gta-6-trailers",
  status: "scheduled",
  publishAt: "2026-09-24T13:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Trailers: Every Official Video, Date and Song",
  seoTitle: "GTA 6 Trailers: Every Official Video, Date and Song",
  metaDescription:
    "Every official GTA 6 trailer in order, with its date, length and song: Trailer 1, Trailer 2, An Extended Look, the Launch Trailer and Out Now.",
  primaryKeyword: "GTA 6 trailers",
  quickAnswer:
    "Rockstar released three main GTA 6 trailers: Trailer 1 in December 2023, Trailer 2 in May 2025 and the Launch Trailer on October 15, 2026. It also released a 27-minute gameplay video, An Extended Look, and a 30-second Out Now spot.",
  showContents: true,
  intro: ["All of them are on Rockstar's own YouTube channel and GTA VI website."],
  sections: [
    {
      heading: "Every GTA 6 trailer in order",
      table: {
        head: ["Video", "Date", "Length", "Song"],
        rows: [
          ["Trailer 1", "December 4, 2023", "1:31", "Love Is a Long Road, Tom Petty"],
          ["Trailer 2", "May 6, 2025", "2:47", "Hot Together, The Pointer Sisters"],
          ["An Extended Look", "August 27, 2026", "26:48", "None listed"],
          ["Launch Trailer", "October 15, 2026", "1:30", "Flower in a Hurricane, Justice"],
          ["Out Now", "November 10, 2026", "0:30", "Blood in Your Eyes, Tove Lo"],
        ],
      },
      tip: "Out Now first went up as a pre-load video on November 10 and was renamed after launch. That's why some sites give it a November 19 date.",
    },
    {
      heading: "What each video showed first",
      table: {
        head: ["Video", "What was new"],
        rows: [
          ["Trailer 1", "Vice City's return, Lucia in prison, beaches and wildlife"],
          ["Trailer 2", "Jason's life in the Keys, the couple's story, and most of the cast"],
          ["An Extended Look", "Real gameplay: robberies, police, weapons and activities"],
          ["Launch Trailer", "The vault job, a biplane and the final release date"],
        ],
      },
      cta: {
        title: "Meet the people in the trailers",
        text: "See who each character is and who plays them.",
        href: "/gta-6-characters",
        label: "See the full cast",
      },
    },
    {
      heading: "How the trailers compare with the finished game",
      table: {
        head: ["What the trailers suggested", "What the game has"],
        rows: [
          [
            "Jason might be a cop",
            "He isn't. See [the full answer](/wiki/characters/jason#is-jason-a-cop-or-a-fed)",
          ],
          ["Six wanted stars", "Yes, plus a Heat system"],
          ["Bank robberies", "Yes, 22 bank jobs and 8 vaults"],
          ["Alligators and swamps", "Yes, mainly in Grassrivers"],
          ["A third playable character", "No. Only Jason and Lucia"],
        ],
      },
      cta: {
        title: "See how it really plays",
        text: "The main systems explained, without spoilers.",
        href: "/gta-6-gameplay",
        label: "Gameplay guide",
      },
    },
    {
      heading: "How long between trailers?",
      body: [
        "There were 519 days between Trailer 1 and Trailer 2, then 478 days until An Extended Look. The Launch Trailer came 49 days after that, and 35 days before the game.",
      ],
    },
    {
      heading: "Records and view counts",
      body: [
        "Trailer 1 broke YouTube's 24-hour record for a video that isn't a music video, with about 90 million views. Rockstar's figure for Trailer 2 is 475 million views in its first day, but that counts every platform, so the two numbers can't be compared directly.",
        "For a closer look at the first one, read our [Trailer 1 breakdown](/analysis/trailer-1-breakdown).",
      ],
      cta: {
        title: "Like the music?",
        text: "All 21 music stations and the 34-song album.",
        href: "/news/gta-6-album-soundtrack-34-tracks",
        label: "See the soundtrack",
      },
    },
  ],
  faq: [
    {
      q: "How many GTA 6 trailers are there?",
      a: "Three main trailers, plus An Extended Look and the Out Now spot.",
    },
    {
      q: "Is there a GTA 6 Trailer 3?",
      a: "Rockstar didn't use that name. The third main trailer is the Launch Trailer.",
    },
    {
      q: "What song is in the GTA 6 launch trailer?",
      a: "Flower in a Hurricane by Justice, featuring Tame Impala, SZA, and King Gizzard & The Lizard Wizard.",
    },
    {
      q: "What song is in GTA 6 Trailer 1?",
      a: "Love Is a Long Road by Tom Petty.",
    },
    {
      q: "Was the trailer real gameplay?",
      a: "Rockstar says the Launch Trailer was captured in the game on a PS5.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "The five main videos, which are listed on Rockstar's GTA VI site.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Dates, lengths, songs and view counts, compared across several trailer lists.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "SenseOS - Every trailer with songs and dates",
      url: "https://senseos.gg/guides/grand-theft-auto-vi/trailers/",
    },
    {
      label: "GTA Boss - Every official trailer",
      url: "https://www.gtaboss.gg/gta-6/guides/gta-6-trailers",
    },
    {
      label: "Rockstar Report - All official videos",
      url: "https://rockstarreport.com/features/watch-all-gta-6-trailers-official-videos",
    },
    {
      label: "Grand Total - Trailer dates and songs",
      url: "https://grandtotal.gg/guides/gta-6-trailers",
    },
  ],
  related: [
    {
      href: "/gta-6-characters",
      label: "Characters and full cast",
      desc: "Who everyone is and who plays them",
    },
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
    {
      href: "/news/gta-6-album-soundtrack-34-tracks",
      label: "GTA 6 soundtrack",
      desc: "Radio stations and album songs",
    },
    {
      href: "/analysis/trailer-1-breakdown",
      label: "Trailer 1 breakdown",
      desc: "What it got right",
    },
    {
      href: "/wiki/map/vice-city",
      label: "Vice City districts",
      desc: "What's in each part of the city",
    },
    {
      href: "/gta-6-release-date",
      label: "GTA 6 release date",
      desc: "How the date moved",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Trailers",
    },
  ],
};
