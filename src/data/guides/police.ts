import type { WikiEntry } from "@/data/wiki";

export const policeSystem: WikiEntry = {
  slug: "police-system",
  type: "gangs",
  status: "published",
  publishAt: "2026-09-23T13:00:00Z",
  lastVerified: "2026-12-26",
  name: "Police and Wanted System",
  title: "GTA 6 Police System: Wanted Stars, Heat and How to Lose the Cops",
  seoTitle: "GTA 6 Police System: Wanted Stars, Heat, Losing Cops",
  metaDescription:
    "GTA 6 has six wanted stars plus Heat icons that show what police know about you. What each icon means, how to clear it, and why cops keep finding you.",
  overview:
    "GTA 6 has six wanted stars and a Heat system. How each works, and how to lose the police.",
  quickAnswer:
    "GTA 6 has six wanted stars and a second system called Heat. To lose the cops, break their line of sight, leave the search area, and change whatever the red icons under your stars show: your clothes, look, car, weapon or partner.",
  showContents: true,
  intro: [
    "Getting out of sight is only half of it. If you keep the same car or clothes, an officer can recognise you later and the stars come back.",
    "This guide combines six published wanted-level guides and points out where they disagree. We haven't timed or tested these systems ourselves, so anything we couldn't confirm in at least one named source is left out.",
  ],
  sections: [
    {
      heading: "How the police system works in 60 seconds",
      image: {
        url: "/images/guides/gta-6-lose-the-cops-steps.svg",
        alt: "Five steps to lose the police in GTA 6: crime reported, break line of sight, leave the search area, clear the Heat icons, stay out until Heat fades",
        width: 1200,
        height: 800,
        credit: "Chart by AllThingsGTA6.",
      },
      body: [
        "Nothing happens until someone reports the crime. That can be a witness calling it in, a robbery alarm, or a stolen car with an advanced tracker reporting itself. An unseen crime may bring no police at all.",
        "Stars show how hard the police are looking. Heat icons show what they are looking for. You need to deal with both.",
      ],
    },
    {
      heading: "Heat icons: what police know and how to clear it",
      body: [
        "Match the icon to the fix. Clearing one does nothing for the others: a new car won't clear your clothes, and new clothes won't clear your car.",
      ],
      table: {
        head: ["Icon", "What police have", "How to clear it", "Can you do it mid-chase?"],
        rows: [
          [
            "Appearance",
            "Your face, hair or accessories",
            "Take off or swap hats and glasses, or change hairstyle at a salon",
            "Accessories yes, salon no",
          ],
          [
            "Outfit",
            "Your clothes",
            "Change clothes. A spare outfit in your personal car's trunk works",
            "Yes, if you packed one",
          ],
          [
            "Vehicle",
            "The car you used",
            "Switch cars, or respray at a Pay 'n' Spray",
            "Switching is faster",
          ],
          [
            "Weapon",
            "A gun they can see",
            "Holster your pistol or stow the long gun",
            "Yes, instantly",
          ],
          ["Partner", "Jason and Lucia together", "Split up", "Yes"],
          [
            "CCTV",
            "Footage stored in the building",
            "Destroy the recording before you leave",
            "Only on site",
          ],
          [
            "Cloud CCTV",
            "Footage stored off site",
            "Can't be deleted. Clear the other icons and get away",
            "No",
          ],
        ],
      },
    },
    {
      heading: "Which icon to clear first",
      body: [
        "This order is our suggestion, based on how long each fix takes. It isn't an in-game rule.",
      ],
      table: {
        head: ["Order", "Do this", "Why it comes here"],
        rows: [
          ["1", "Put the gun away", "One button press"],
          ["2", "Take off or swap accessories", "Done from the item wheel, no shop needed"],
          ["3", "Send your partner a different way", "Removes the pair description"],
          [
            "4",
            "Leave the car out of sight and take another",
            "The car is the easiest thing to spot from a distance",
          ],
          ["5", "Change clothes", "Needs a trunk, wardrobe or shop, so do it once you're hidden"],
        ],
      },
    },
    {
      heading: "What the wanted states mean",
      table: {
        head: ["State", "What's happening", "What to do"],
        rows: [
          [
            "Cops Responding",
            "A crime was reported and patrols are on the way",
            "Leave now. This is the cheapest time to escape",
          ],
          [
            "Suspect Unknown",
            "They know about the crime but not about you. Stars look hollow",
            "Walk away calmly and commit no new crime",
          ],
          ["In Pursuit", "Officers can see you", "Break line of sight first, then change things"],
          [
            "Visual Lost",
            "They've lost you but are searching the area",
            "Get out of the search area without being seen",
          ],
          [
            "Heat",
            "The chase is over but the area is still watched",
            "Stay out. Being spotted brings the stars back",
          ],
          [
            "Heat and Suspect Unknown",
            "The area is watched but there is no description",
            "You can move, but a new crime could identify you",
          ],
        ],
      },
    },
    {
      heading: "What each star level brings",
      body: [
        "No guide we checked publishes a complete, tested list of what triggers every star. These are the points they do support.",
      ],
      table: {
        head: ["Stars", "What sources report"],
        rows: [
          [
            "1",
            "Small crimes such as a street fight. One guide says you can talk an officer down: holster, focus on them and choose to defuse",
          ],
          ["2 to 3", "Shooting a bystander can start you here. Heat lasts noticeably longer"],
          ["4 to 5", "Long searches. The normal escape method still works"],
          [
            "6",
            "Reported to bring the military, including tanks and jets, and to be almost impossible to shake",
          ],
        ],
      },
    },
    {
      heading: "Why the cops keep finding you",
      cta: {
        title: "Robbing for money?",
        text: "Pick the jobs that pay best for the risk in your chapter.",
        href: "/gta-6-money",
        label: "See the payouts",
      },
      body: ["These are the mistakes the guides warn about:"],
      table: {
        head: ["Mistake", "What to do instead"],
        rows: [
          [
            "Putting a mask on after the icon is lit",
            "Wear it before the crime and take it off out of sight",
          ],
          ["Changing cars but keeping the outfit", "Check every icon, not just one"],
          ["Getting back into the reported car later", "Respray it or leave it"],
          ["Looking for cops on the minimap", "They aren't shown there. Use Focus to see them"],
          [
            "Killing officers to thin them out",
            "This raises the response and pushes your Criminal Profile toward Violent. Shoot tyres instead",
          ],
          [
            "Blood on your clothes, or an exploded dye pack",
            "Police can recognise both. A safehouse shower cleans off blood",
          ],
        ],
      },
    },
    {
      heading: "Before a robbery: a two-minute checklist",
      body: [
        "Put cash in an ATM. Pocket cash is what you lose if you're caught.",
        "Put a spare outfit in the trunk of your personal car, and park it away from the job.",
        "Put your mask on before anyone sees you.",
        "Look for cameras on the way in. On-site footage can be destroyed, cloud footage can't.",
        "Agree where Jason and Lucia will split up.",
      ],
    },
    {
      heading: "What you lose if you're Busted or Wasted",
      table: {
        head: ["Item", "What happens"],
        rows: [
          ["Pocket cash", "Lost"],
          ["Banked cash", "Safe, apart from a small BuckMe fee"],
          ["Weapons you don't own", "Lost"],
          ["Weapons you own", "Recovered from your car's trunk or an Ammu-Nation locker"],
          ["Stash bags", "Usually lost"],
        ],
      },
    },
    {
      heading: "GTA 6 police vs GTA 5 police",
      cta: {
        title: "Coming from GTA 5?",
        text: "Police aren't the only change. See what else works differently.",
        href: "/analysis/gta-6-vs-gta-5-comparison",
        label: "GTA 6 vs GTA 5",
      },
      table: {
        head: ["Feature", "GTA 5", "GTA 6"],
        rows: [
          ["Maximum stars", "5", "6"],
          [
            "Does a crime need a report?",
            "Police often respond anyway",
            "Yes: witness, alarm or tracker",
          ],
          ["Cops on the minimap", "Yes", "No"],
          ["Police keep a description", "Very limited", "Yes, shown as Heat icons"],
          ["Area stays dangerous after escape", "No", "Yes, until Heat fades"],
        ],
      },
    },
    {
      heading: "Where the guides disagree",
      body: [
        "Number of icons: some guides count six Heat icons and others seven. The difference is whether cloud CCTV is counted on its own.",
        "Star colours: one guide describes blue for the first search, deep red for a chase and light red after they lose you. Another simply uses red for Heat. Go by the text on screen, not the shade.",
        "Six stars: one guide says the normal escape doesn't apply, while another includes a method for it. Treat six stars as something to avoid.",
        "Heat timing: no guide we found gives measured times. They only agree that more stars means a longer wait.",
      ],
    },
  ],
  faq: [
    { q: "How many wanted stars are in GTA 6?", a: "Six. GTA 5 had five." },
    {
      q: "Do masks work in GTA 6?",
      a: "Yes, if you put one on before the crime. A mask won't clear an appearance icon that is already lit.",
    },
    {
      q: "Is there a cheat to remove the wanted level?",
      a: "No. None of the [61 cheats](/gta-6-cheats) lowers your wanted level or clears Heat. Two of them raise it.",
    },
    {
      q: "Can you respray a car to lose the cops?",
      a: "Yes. A Pay 'n' Spray respray clears the vehicle icon, but the shop may refuse a car with an advanced tracker.",
    },
    {
      q: "Do Jason and Lucia share a wanted level?",
      a: "Police can recognise them as a pair, and splitting up clears that icon. Read more about [Jason](/wiki/characters/jason) and [Lucia](/wiki/characters/lucia).",
    },
  ],
  related: [
    { type: "pillar", href: "/gta-6-map", label: "GTA 6 map: counties, towns and size" },
    { type: "pillar", href: "/gta-6-gameplay", label: "GTA 6 gameplay guide" },
    { type: "pillar", href: "/gta-6-vehicles", label: "GTA 6 vehicles" },
    { type: "characters", href: "/wiki/characters/jason", label: "Jason Duval" },
    { type: "characters", href: "/wiki/characters/lucia", label: "Lucia Caminos" },
  ],
  sources: [
    {
      label: "GTABase - Wanted level and Heat guide",
      url: "https://www.gtabase.com/articles/gta-6/gta-6-wanted-level-explained-police-system-guide",
    },
    {
      label: "AlcastHQ - GTA 6 wanted level explained",
      url: "https://alcasthq.com/gta-6-wanted-level/",
    },
    {
      label: "BeatCopGame - Wanted level, Heat and cheats",
      url: "https://beatcopgame.com/?p=76459",
    },
    {
      label: "OPLoot - How to lose the cops",
      url: "https://oploot.com/blog/gta-6-wanted-level-guide",
    },
    {
      label: "GamerHeadlines - Why the cops find you again",
      url: "https://gamerheadlines.com/gta-6-wanted-level",
    },
    {
      label: "GTA Bites - Wanted levels and six stars",
      url: "https://www.gtabites.com/guides/gta-6-wanted-levels",
    },
  ],
};
