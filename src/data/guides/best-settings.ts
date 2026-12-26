import type { SitePage } from "@/data/pages";

export const bestSettingsPage: SitePage = {
  path: "/gta-6-best-settings",
  status: "scheduled",
  publishAt: "2026-12-26T18:00:00Z",
  lastVerified: "2026-12-26",
  title: "GTA 6 Best Settings for PS5 and Xbox: What to Change First",
  seoTitle: "GTA 6 Best Settings for PS5 and Xbox",
  metaDescription:
    "The best GTA 6 settings for PS5 and Xbox: motion blur, aim, sensitivity, HDR and camera. See the defaults, what to change and why it helps.",
  primaryKeyword: "GTA 6 best settings",
  quickAnswer:
    "Change five things first: Motion Blur Strength to 0, Movement Speed to Run, Camera Shake to Off, Look Sensitivity from 7 to 8 or 9, and Street Names to On. Leave Targeting on Partial with Aim Assist at 4. There's no performance mode, so no setting gives you more than 30 fps.",
  showContents: true,
  intro: [
    "These are starting points gathered from several launch guides, not rules. Change one thing, play for ten minutes, then decide.",
  ],
  sections: [
    {
      heading: "The best GTA 6 settings at a glance",
      table: {
        head: ["Setting", "Default", "Try this", "Why"],
        rows: [
          ["Motion Blur Strength", "3", "0, or 1 to 2", "A clearer picture when you turn"],
          ["Movement Speed", "Walk", "Run", "You run without clicking the stick"],
          ["Camera Shake", "On", "Off", "Easier to aim and less tiring"],
          ["Camera Bob", "10", "0 to 5", "Less bouncing when you run"],
          ["Look Sensitivity", "7", "8 or 9", "The default turns slowly"],
          ["Aim Sensitivity", "7", "6 or 7", "Stops you going past the target"],
          ["Aim Assist Strength", "4", "4", "Guides agree on this one"],
          ["Street Names", "Off", "On", "Helps you learn the map"],
          ["Subtitles", "Missions only", "On", "You catch what people say on the street"],
        ],
      },
      tip: "All of these are in the pause menu under Settings. You can change them at any time without losing progress.",
    },
    {
      heading: "Aiming: which targeting mode is best?",
      after: [
        "Leave Shooting Assist, Drive-By Assist and Quick Draw on. They help most when you shoot from a car, which happens a lot.",
        "If you choose Free Aim, guides don't agree on aim assist. Some turn it off for a pure feel, and others keep it high to help on a controller.",
      ],
      table: {
        head: ["Mode", "What it does", "Best for"],
        rows: [
          ["Lock-On", "Snaps to the nearest target", "New players, or if you find fights hard"],
          ["Partial (default)", "Pulls gently toward a target", "Most players"],
          ["Free Aim", "No snapping at all", "Experienced shooters"],
        ],
      },
      cta: {
        title: "Better aim, or a better gun?",
        text: "Four strong guns that cost $3,600 in total.",
        href: "/gta-6-weapons",
        label: "Best value guns",
      },
    },
    {
      heading: "How to find your own sensitivity",
      steps: [
        {
          title: "Set Look to 8 and Aim to 7",
          text: "This suits most people as a start.",
        },
        {
          title: "Stand still and turn right round",
          text: "If it feels slow, raise Look by one.",
        },
        {
          title: "Aim at a sign across the street",
          text: "If you keep going past it, lower Aim by one.",
        },
        {
          title: "Try Response Curve last",
          text: "Standard is the easiest. Linear follows your thumb more directly.",
        },
        {
          title: "Lower the stick deadzone",
          text: "The default is 4. Try 2 or 3. If the camera moves by itself, raise it again.",
        },
      ],
    },
    {
      heading: "HDR and brightness: fix a dark or grey picture",
      steps: [
        {
          title: "Set up HDR on the console first",
          text: "PS5: Settings, Screen and Video, Video Output, Adjust HDR. Xbox: Settings, General, TV and display options, Calibrate HDR for games.",
        },
        {
          title: "Open HDR Calibration in the game",
          text: "It's under Settings, Display.",
        },
        {
          title: "Set Max Brightness",
          text: "The default is 600. If you know your TV's peak brightness, use that.",
        },
        {
          title: "Set Black Levels",
          text: "Keep 50 in a bright room. Try 20 to 40 on an OLED TV in the dark.",
        },
        {
          title: "Set Paper White",
          text: "Keep it at 40 to 50.",
        },
        {
          title: "Test it at night in the game",
          text: "You should see detail in the shadows, not grey fog.",
        },
      ],
    },
    {
      heading: "TV settings that matter more than you'd think",
      list: [
        "Game Mode: on. It cuts the delay between your button press and the screen.",
        "Motion smoothing: off. It makes people look strange and adds delay.",
        "120 Hz or VRR: leave them on if you like. They don't raise the game above 30 fps.",
        "Sharpness: low. High sharpness makes the upscaled picture look rough.",
      ],
      cta: {
        title: "How does your console run it?",
        text: "Resolution and frame rate for each one.",
        href: "/gta-6-platforms",
        label: "Compare consoles",
      },
    },
    {
      heading: "Can you get 60 fps in GTA 6?",
      body: [
        "No. Every console is fixed at 30 fps, including PS5 Pro, and there's no menu option to change it. If 30 fps looks choppy to you, set Motion Blur to 1 or 2 instead of 0. A little blur hides the gaps between frames.",
      ],
    },
    {
      heading: "Controls: Default or Classic?",
      after: [
        "Choose Classic if you've played a lot of GTA 5. There's a left-handed layout as well. You can preview each one under Settings, Control Scheme.",
      ],
      table: {
        head: ["Action", "Default", "Classic"],
        rows: [
          ["Run", "Click the left stick", "X, or A on Xbox"],
          ["Crouch", "Circle, or B on Xbox", "Click the left stick"],
        ],
      },
      tip: "Turn Stand & Sprint off. If it's on, running while you crouch makes you stand up, which can ruin a quiet robbery.",
    },
    {
      heading: "Buttons worth learning early",
      table: {
        head: ["Action", "PS5", "Xbox"],
        rows: [
          ["Focus", "Click both sticks", "Click both sticks"],
          ["Phone", "Up on the D-pad", "Up on the D-pad"],
          ["Take cover", "R1", "RB"],
          ["Interact or talk", "Triangle", "Y"],
          ["Look behind you", "Click the right stick", "Click the right stick"],
          ["Change radio station", "Hold left on the D-pad", "Hold left on the D-pad"],
          ["Open the map", "Touchpad", "View button"],
        ],
      },
      cta: {
        title: "What does Focus do?",
        text: "The most useful button in the game.",
        href: "/gta-6-gameplay",
        label: "Gameplay guide",
      },
    },
    {
      heading: "If the game is too hard, or hard to see",
      body: [
        "GTA 6 has no difficulty levels, but these settings help. They're under Gameplay and Accessibility.",
      ],
      after: ["One outlet reports that the combat options don't turn off trophies. Cheats do."],
      table: {
        head: ["Setting", "What it does"],
        rows: [
          ["Accessible Combat", "Makes enemies weaker and fights easier"],
          ["Reduced Vehicle Damage", "Your car survives more crashes"],
          ["Tap Assist", "Turns button mashing into a hold"],
          ["Simplified Mini Games", "Makes the gym, basketball and hotwiring easier"],
          ["High Contrast Shaders", "Shows enemies in red and friends in blue"],
          ["Focus Trail Colorblind Mode", "Changes Focus colours that are hard to tell apart"],
          ["Tinnitus Reduction", "Removes the ringing after explosions"],
        ],
      },
    },
    {
      heading: "Small settings people miss",
      list: [
        "Controller Speaker: it plays phone calls and police radio. Turn it off if it annoys other people in the room.",
        "Vehicle Radio: set it to Off if you don't want music every time you get into a car.",
        "Minimap Blip Size: choose Large while you learn the map.",
        "Projectile Arc: turn it on, so you can see where a grenade will land.",
        "Vehicle Crash Camera: lower it to 0 or 1 if it interrupts your driving.",
        "Mute Licensed Music: turn it on before you stream or record.",
        "Adaptive trigger resistance on PS5: turn it off if your finger gets tired.",
      ],
    },
  ],
  faq: [
    {
      q: "Does GTA 6 have a performance mode?",
      a: "No. It runs at 30 fps on every console.",
    },
    {
      q: "What is the best aim assist setting?",
      a: "Leave it at 4 with Partial targeting. That's also the default.",
    },
    {
      q: "How do I turn off motion blur?",
      a: "Settings, Display, Motion Blur Strength, then set it to 0.",
    },
    {
      q: "Can you play GTA 6 in first person?",
      a: "No. Only the phone has a first-person view.",
    },
    {
      q: "Why does GTA 6 look so dark?",
      a: "HDR is often the cause. Calibrate it on the console first, and then in the game.",
    },
    {
      q: "Is there a field of view setting?",
      a: "No. You can raise the camera height, which shows a little more.",
    },
  ],
  evidence: [
    {
      kind: "confirmed",
      usage: "None directly. The settings are in the game's own menu.",
    },
    {
      kind: "observed",
      usage: "None of our own. We haven't tested this in the game.",
    },
    {
      kind: "reported",
      usage: "Defaults and suggested values, compared across several launch guides.",
    },
    {
      kind: "speculation",
      usage: "None used. Open points are marked.",
    },
  ],
  sources: [
    {
      label: "Gamesteed - Settings and defaults",
      url: "https://www.gamesteed.org/guide/gta-6-best-settings",
    },
    {
      label: "Output Lag - Settings and controls",
      url: "https://outputlag.com/guides/gta-6-best-settings-controls/",
    },
    {
      label: "GAMES.GG - Controller settings",
      url: "https://games.gg/grand-theft-auto-vi/guides/gta-6-best-controller-settings/",
    },
    {
      label: "Red Bull - Best settings",
      url: "https://www.redbull.com/int-en/gta-6-best-settings-ps5-xbox",
    },
  ],
  related: [
    {
      href: "/gta-6-gameplay",
      label: "How GTA 6 plays",
      desc: "10 things to know before you start",
    },
    {
      href: "/gta-6-platforms",
      label: "Which consoles run GTA 6",
      desc: "Resolution, frame rate and storage",
    },
    {
      href: "/gta-6-weapons",
      label: "Weapons and prices",
      desc: "All 53 guns",
    },
    {
      href: "/wiki/gangs/police-system",
      label: "How to lose the cops",
      desc: "Every Heat icon and its fix",
    },
    {
      href: "/gta-6-missions",
      label: "Missions and points of no return",
      desc: "What to finish before each chapter ends",
    },
    {
      href: "/gta-6-cheats",
      label: "All 61 cheats",
      desc: "Search any code",
    },
  ],
  breadcrumb: [
    {
      label: "GTA 6 Best Settings",
    },
  ],
};
