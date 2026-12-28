/** A short recorded loop. It plays while it's on screen, and never for reduced motion. */
export interface Loop {
  webm: string;
  mp4: string;
  poster: string;
}

export interface ShowroomProject {
  slug: string;
  name: string;
  tagline: string;
  points: string[];
  stack: string[];
  url: string;
  urlLabel: string;
  /** The words on the main button. */
  action: string;
  extra?: { label: string; href: string };
  /** What the browser window shows: a tall picture of the real site that scrolls, or a recording of the app. */
  screen: { picture: string; height: number } | { loop: Loop };
  /** The phone in front of it, 400px wide. */
  phone: string;
  /** Fills the whole scene behind the devices. */
  backdrop?: Loop;
  /** Scene colours, taken from each product's own brand. */
  theme: { bg: string; accent: string };
}

export const showroom: ShowroomProject[] = [
  {
    slug: "coded-for-beauty",
    name: "Coded for Beauty",
    tagline:
      "My own product: booking software for beauty studios. Three studios in England and Finland take their bookings on it today.",
    points: [
      "Clients book, pay and answer the health form themselves",
      "PostgreSQL itself refuses a double booking",
      "More than 1,300 automated tests",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Cloudflare Workers"],
    url: "https://codedforbeauty.com",
    urlLabel: "codedforbeauty.com",
    action: "Visit codedforbeauty.com",
    extra: { label: "How I built it", href: "/coded-for-beauty" },
    screen: { picture: "/work/codedforbeauty-full.webp", height: 5400 },
    phone: "/work/codedforbeauty-booked-400.webp",
    theme: { bg: "#0a1030", accent: "#8ea6ff" },
  },
  {
    slug: "defined-pmu",
    name: "Defined PMU",
    tagline: "A permanent makeup studio in Helsinki, and the first one I built for. Its booking system became the platform.",
    points: [
      "Clients pick a time and pay half, or all of it, when they book",
      "Only times that fit the whole treatment are shown",
      "The server sets every price, never the browser",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    url: "https://definedpmu.com",
    urlLabel: "definedpmu.com",
    action: "Visit definedpmu.com",
    extra: { label: "Read the engineering case study", href: "https://github.com/mgndxb/defined-pmu-case-study" },
    screen: { picture: "/work/definedpmu-full.webp", height: 5400 },
    phone: "/work/definedpmu-book-time-400.webp",
    theme: { bg: "#2a1411", accent: "#f0a493" },
  },
  {
    slug: "brow-ink",
    name: "Brow Ink",
    tagline: "The website and online booking of a brow and lip artist in Nottingham, and a paying customer.",
    points: [
      "Its own design, name and domain, on the same platform",
      "Brows, lips and fine line tattoos, all booked online",
      "Built around the artist and her own photos",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    url: "https://browink.co.uk",
    urlLabel: "browink.co.uk",
    action: "Visit browink.co.uk",
    screen: { picture: "/work/browink-full.webp", height: 5118 },
    phone: "/work/browink-mobile-400.webp",
    theme: { bg: "#1d1713", accent: "#dfc3a4" },
  },
  {
    slug: "helsinki-live",
    name: "Helsinki Live",
    tagline: "Every HSL bus, tram, metro, train and ferry, moving live on a 3D map of the city.",
    points: [
      "Reads the city's open data directly, about 800 positions a second",
      "I wrote the live connection myself, about 200 lines",
      "Click any vehicle to follow it",
    ],
    stack: ["TypeScript", "React", "MapLibre", "WebGL", "MQTT"],
    url: "/helsinki-live/",
    urlLabel: "magnus.is-a.dev/helsinki-live",
    action: "Open the live map",
    extra: { label: "Read the code", href: "https://github.com/mgndxb/helsinki-live" },
    screen: {
      loop: { webm: "/work/helsinki-live.webm", mp4: "/work/helsinki-live.mp4", poster: "/work/helsinki-live-poster.webp" },
    },
    phone: "/work/helsinki-live-mobile-400.webp",
    backdrop: { webm: "/work/night-city.webm", mp4: "/work/night-city.mp4", poster: "/work/night-city.webp" },
    theme: { bg: "#070a14", accent: "#ffc46b" },
  },
];

/** Things built to show range, each one open to try right now. */
export interface LabProject {
  name: string;
  tagline: string;
  points: string[];
  stack: string[];
  url: string;
  source: string;
  alt: string;
  /** What the browser window shows: a recording of the app, or a picture (1440px wide, plus a -800 version). */
  screen: { loop: Loop } | { picture: string };
  /** The coloured stage the browser window floats on. */
  frame: { url: string; glow: string };
}

export const lab: LabProject[] = [
  {
    name: "Night Shift",
    tagline:
      "Tenants write when the landlord's office is closed. This desk answers, and in the morning the list is ready.",
    points: [
      "AI reads the message, in any language. Plain code decides how urgent it is and who comes",
      "The AI can't overrule the code. 16 tests of its own answers check that",
      "Anything dangerous gets the advice to call 112 at once, without waiting for the AI",
    ],
    stack: ["TypeScript", "React", "AI SDK", "MCP", "Vercel Functions"],
    url: "/night-shift/",
    source: "https://github.com/mgndxb/night-shift",
    alt: "Night Shift: a block of flats at night, with the tenants' messages sorted into a list",
    screen: { picture: "/work/night-shift.webp" },
    frame: { url: "magnus.is-a.dev/night-shift", glow: "#5a74ff" },
  },
  {
    name: "AI Receptionist",
    tagline: "It books appointments for a made-up lash studio. Book a time, then try to talk it into a discount.",
    points: [
      "Claude answers in any language and holds real free times",
      "Prices, opening hours and double bookings are checked in code, so you can't talk your way past them",
    ],
    stack: ["TypeScript", "React", "AI SDK", "Claude", "Vercel Functions"],
    url: "/ai-receptionist/",
    source: "https://github.com/mgndxb/ai-receptionist",
    alt: "AI Receptionist: a chat that holds a lash lift, next to the studio's calendar",
    screen: {
      loop: { webm: "/work/ai-receptionist.webm", mp4: "/work/ai-receptionist.mp4", poster: "/work/ai-receptionist-poster.webp" },
    },
    frame: { url: "magnus.is-a.dev/ai-receptionist", glow: "#cf2458" },
  },
];

/** Favesday's five designs, in the order I made them. */
export const favesdayLooks = [
  "/favesday/look-1-first.webp",
  "/favesday/look-2-edition.webp",
  "/favesday/look-3-gallery.webp",
  "/favesday/look-4-noir.webp",
  "/favesday/look-5-map.webp",
];
