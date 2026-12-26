import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/TextPage";
import type { PageSection } from "@/data/pages";
import { pageHead } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/contact";

const sections: PageSection[] = [
  {
    heading: "What happens after you write",
    body: [
      "We read every message, but we're a small team, so we can't promise a reply to each one. Mistakes come first.",
    ],
  },
  {
    heading: "What to include",
    body: [],
    table: {
      head: ["You're writing about", "Please include"],
      rows: [
        ["A mistake", "The page, what's wrong, and a source if you have one"],
        ["A news tip", "A link to where you saw it"],
        ["Your screenshots", "Your console, and whether we can publish them with your name"],
        ["Privacy", "The email address you used to write to us"],
        ["Copyright", "The page, the material and proof that you own it"],
        ["Business", "Your company, and what you're suggesting"],
      ],
    },
  },
  {
    heading: "What we can't help with",
    body: [
      "We aren't Rockstar, so we can't fix your account, your save or a payment. These links will get you to the right people:",
    ],
    list: [
      "Game bugs, saves and accounts: Rockstar Support, at support.rockstargames.com.",
      "Refunds: the shop where you bought the game. That's usually PlayStation or Xbox.",
      "Stuck in a mission: check our [update history](/news/gta-6-patch-notes) first. Several broken missions have been fixed.",
    ],
  },
  {
    heading: "Stay safe",
    body: [
      "We'll never ask for your password, your card details or a code. If a message says it's from us and asks for one, it's fake.",
    ],
  },
  {
    heading: "Quick answers",
    body: [],
    list: [
      "When does GTA 6 Online come out? Nobody knows yet. See [what's confirmed](/gta-6-online).",
      "Is it on PC? Not yet. See [PC status](/system-requirements).",
      "Can I get my checklist back? No. It's saved only in your browser.",
    ],
    cta: {
      title: "Looking for a guide?",
      text: "Start with the missions and points of no return.",
      href: "/gta-6-missions",
      label: "Mission guide",
    },
  },
];

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact AllThingsGTA6",
      description:
        "How to contact AllThingsGTA6 about a mistake, a news tip, a privacy request or a business question, and what to include so we can help.",
      crumbs: [{ name: "Contact", path: "/contact" }],
    }),
  component: () => (
    <TextPage
      eyebrow="Contact"
      title="Contact us"
      lede="Found a mistake, or have a question about the site? Email us, and tell us which page you're writing about."
      updated="December 26, 2026"
      email={CONTACT_EMAIL}
      sections={sections}
    />
  ),
});
