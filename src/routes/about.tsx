import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/TextPage";
import type { PageSection } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const sections: PageSection[] = [
  {
    heading: "What you'll find here",
    body: [],
    list: [
      "Guides for playing now: [missions](/gta-6-missions), [money](/gta-6-money), [police](/wiki/gangs/police-system) and [all the towns](/gta-6-locations).",
      "Tools: a [100% checklist](/gta-6-100-percent) that remembers your progress and a [cheat finder](/gta-6-cheats).",
      "Buying help: [prices](/gta-6-price), [editions](/analysis/gta-6-standard-vs-ultimate) and [consoles](/gta-6-platforms).",
      "[News](/news) that separates facts from rumours.",
    ],
  },
  {
    heading: "How we check facts",
    body: [
      "We compare published sources and use the ones that agree. We look at Rockstar and Take-Two first, then console makers, then guide sites and news outlets.",
      "When good sources disagree, we show you both answers. Our [missions guide](/gta-6-missions) is an example: it explains why some sites count 91 missions and others count 109.",
      "We put our guides together from public sources. Unless a page says so, we haven't tested the facts in the game ourselves.",
    ],
  },
  {
    heading: "How we label information",
    body: [],
    table: {
      head: ["Label", "What it means", "Example"],
      rows: [
        [
          "Confirmed",
          "Rockstar, Take-Two or a console maker said it",
          "The November 19, 2026 release date",
        ],
        [
          "Reported",
          "A guide, news site or data firm said it",
          "Payouts, unlocks and sales estimates",
        ],
        [
          "Speculation",
          "Nobody has confirmed it. We mark it, or leave it out",
          "What the SixM trademark is for",
        ],
      ],
    },
  },
  {
    heading: "What we won't do",
    body: [],
    list: [
      "Invent numbers. If a figure isn't published, we say so.",
      "Present a rumour as news.",
      "Host leaked footage.",
      "Copy other sites. We write in our own words and link to our sources.",
      "Spoil the story without a clear warning.",
    ],
  },
  {
    heading: "How we keep pages up to date",
    body: [
      "Each guide shows the date we last checked it. We recheck pages when Rockstar releases an update, when prices change, or when a reader tells us something is wrong.",
      "When we fix a mistake, we change the page itself. If the mistake could have misled you, we say on the page what we got wrong.",
    ],
  },
  {
    heading: "Who makes the site",
    body: [
      "AllThingsGTA6 is a small fan project. We use software, including AI tools, to help with research, writing and building pages. Facts are checked against the sources listed on each page.",
    ],
  },
  {
    heading: "How the site makes money",
    body: [
      "The site may earn money from affiliate links. That means a shop can pay us a commission if you buy something after using our link, and you pay the same price.",
      "Commissions don't decide what we recommend. Our advice is to buy the cheaper Standard Edition, because we think it's right for most people. Read more on the [privacy page](/privacy).",
    ],
  },
  {
    heading: "Found a mistake?",
    body: ["Please tell us. Include the page, what's wrong and a source if you have one."],
    cta: {
      title: "Tell us about it",
      text: "How to reach us, and what to include.",
      href: "/contact",
      label: "Contact us",
    },
  },
  {
    heading: "Not connected to Rockstar",
    body: [
      "This is an unofficial fan site. Rockstar Games and Take-Two Interactive haven't approved or sponsored it. Grand Theft Auto and related names are trademarks of their owners.",
    ],
  },
];

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About AllThingsGTA6 and How We Check Facts",
      description:
        "AllThingsGTA6 is an independent GTA 6 guide site. See how we check facts, how we label them, how we handle mistakes, and how to reach us.",
      crumbs: [{ name: "About", path: "/about" }],
    }),
  component: () => (
    <TextPage
      eyebrow="About"
      title="About AllThingsGTA6"
      lede="AllThingsGTA6 is an independent, fan-run site with clear guides, tools and news for Grand Theft Auto VI. We aren't part of Rockstar Games or Take-Two, and we have no inside access."
      updated="December 26, 2026"
      sections={sections}
    />
  ),
});
