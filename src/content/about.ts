/** The short version of how I got here. The same years are in both CVs. */
export const story: { when: string; what: string; code?: boolean }[] = [
  { when: "2016", what: "Trained as a vehicle mechanic" },
  { when: "2019", what: "Drove deliveries" },
  { when: "2022", what: "Fixed cars at K-Auto" },
  { when: "2024", what: "Built my first app", code: true },
  { when: "2025", what: "Started in sales, and built the team its own sales app", code: true },
  { when: "2026", what: "Became COO and ran a team of about 20" },
  { when: "2026", what: "Coded for Beauty went live at three studios", code: true },
];

export const stats = [
  { value: 3, suffix: "", label: "studios take their bookings on my platform" },
  { value: 1300, suffix: "+", label: "automated tests keep it working" },
  { value: 800, suffix: "", label: "live positions a second in Helsinki Live" },
];

export const strengths = [
  { title: "Taking an idea all the way", text: "From the first talk with a business owner to a live product that takes payments." },
  { title: "Rules that hold", text: "The important ones live in the database: no double bookings, no double payments. Then I test them." },
  { title: "Design", text: "I care how things look and move, not only whether they work." },
];

export const learning = [
  { title: "Working in a team", text: "I've mostly built alone. I want code review and people who tell me when I'm wrong." },
  { title: "Writing more by hand", text: "AI makes me fast. I practise without it too, so I can explain every line." },
  { title: "The theory", text: "I'm taking the University of Helsinki's Full Stack Open course to fill the gaps." },
];

export const faq = [
  {
    q: "What kind of job are you looking for?",
    a: "A junior developer job: full-stack, front-end or back-end. On-site, hybrid or remote, in Finnish or English. I can start right away.",
  },
  {
    q: "You've shipped real products. Why junior?",
    a: "Because I did almost all of it alone. I haven't had code review, senior developers to learn from or a big shared codebase. That's what I'm looking for.",
  },
  {
    q: "How much of your code is written by AI?",
    a: "A lot of it. I decide what gets built, how the data is modelled, which rules must never break and when it's good enough to ship. I read it, I test it, and I answer for it when it breaks.",
  },
  {
    q: "What did you do before coding?",
    a: "I trained and worked as a vehicle mechanic, drove deliveries, then went from seller to COO at a Helsinki sales company in six months. I ran a team of about 20 and built the sales app they used every working day until the company closed.",
  },
  {
    q: "Can I read your code?",
    a: "Yes. The booking engine above, the Lab projects and this site are all public on GitHub. My clients' code is private, but I'm happy to walk you through it.",
  },
];
