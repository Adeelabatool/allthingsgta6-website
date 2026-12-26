import { createFileRoute } from "@tanstack/react-router";
import { TextPage } from "@/components/TextPage";
import type { PageSection } from "@/data/pages";
import { pageHead } from "@/lib/seo";

const sections: PageSection[] = [
  {
    heading: "What we collect, at a glance",
    body: [],
    table: {
      head: ["Type of data", "Do we collect it?"],
      rows: [
        ["Name or email", "Only if you write to us"],
        ["Account details", "No. There are no accounts"],
        ["Analytics cookies", "Only if you press Accept"],
        ["Advertising data", "No. We don't run display ads"],
        ["Which pages you read", "Only if you press Accept"],
        ["Payment details", "No. We don't sell anything"],
        ["Checklist progress", "It stays in your own browser"],
      ],
    },
  },
  {
    heading: "The 100% checklist",
    body: [
      "Our [checklist](/gta-6-100-percent) remembers what you tick by saving it in your browser's local storage. It's never sent to us, so we can't see it or recover it.",
      "To delete it, clear this site's data in your browser settings. It also won't follow you to another phone or computer.",
    ],
  },
  {
    heading: "Cookies and Google Analytics",
    body: [
      "The first time you visit, we ask if we can use Google Analytics cookies. If you press Decline, or don't answer, Google Analytics doesn't load at all.",
      "If you press Accept, it loads through Google Tag Manager. It tells us things like which pages are read, how far people scroll, which outside links they press, the type of device and the rough area a visit came from. We use this to improve the guides. We've turned off its advertising features.",
      "To change your mind, press Cookie settings at the bottom of any page. If you switch to Decline, we stop measuring and remove the cookies.",
    ],
    table: {
      head: ["Name", "What it does", "How long it lasts"],
      rows: [
        ["_ga", "Tells one browser from another", "Up to 2 years"],
        ["_ga_ and an ID", "Remembers the current visit", "Up to 2 years"],
        ["Your cookie choice", "Saved in your browser so we don't ask again", "Until you clear it"],
      ],
    },
  },
  {
    heading: "Hosting and security",
    body: [
      "The site runs on Cloudflare. Like any host, Cloudflare handles technical data when you open a page, such as your IP address, browser type and the page you asked for. It uses this to deliver the site and to block attacks.",
      "We may see totals, such as how many visits a page had. We don't use them to identify anyone. Cloudflare explains its own handling in its privacy policy.",
    ],
  },
  {
    heading: "Images and links to other sites",
    body: [
      "A few pictures load directly from their owner, such as the controller photos from PlayStation's blog. When that happens, the other site can see your IP address, as it would if you visited it.",
      "We link to many other websites. Once you leave ours, their privacy rules apply.",
    ],
  },
  {
    heading: "Affiliate links",
    body: [
      "Some links to shops may be affiliate links, now or in the future. If you follow one, the shop or its partner network may set a cookie to record that you came from here. That's how a commission is counted.",
      "We don't receive your name, address or payment details from the shop. You can block these cookies in your browser, and the links will still work.",
    ],
  },
  {
    heading: "If you email us",
    body: [
      "We use your message and address only to reply and to fix what you told us about. We don't add you to a mailing list, and we don't pass your details to anyone for marketing. You can ask us to delete your messages at any time.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Depending on where you live, you may have the right to see, correct or delete personal data about you, or to object to how it's used. In our case, that would normally be emails you've sent, and analytics data if you accepted cookies.",
    ],
    cta: {
      title: "Make a request",
      text: "Ask to see or delete your messages.",
      href: "/contact",
      label: "Contact us",
    },
  },
  {
    heading: "Children",
    body: [
      "GTA 6 is an adult game, and this site is written for adults. We don't knowingly collect information from children.",
    ],
  },
  {
    heading: "Changes to this page",
    body: [
      "If we add ads or anything else that changes these answers, we'll update this page and the date at the top before or when we do it.",
    ],
  },
];

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy Policy | AllThingsGTA6",
      description:
        "What AllThingsGTA6 collects, what it doesn't, how the checklist saves your progress, and how affiliate links work. In plain words.",
      crumbs: [{ name: "Privacy", path: "/privacy" }],
    }),
  component: () => (
    <TextPage
      eyebrow="Privacy"
      title="Privacy policy"
      lede="The short version: we don't ask you to sign up, we only use analytics cookies if you agree, and we don't sell your data. This page explains the details in plain words."
      updated="December 26, 2026"
      sections={sections}
    />
  ),
});
