/**
 * Everything personal on the site lives here, so updating a detail
 * (email, availability, links) never means touching a component.
 */
export const site = {
  /** Where the site lives: GitHub Pages with a custom domain (mgndxb.github.io redirects here). */
  url: "https://magnus.is-a.dev",
  name: "Magnus Kaur",
  role: "Junior full-stack developer",
  city: "Helsinki",
  email: "magnuskaur.dev@gmail.com",
  github: "https://github.com/mgndxb",
  /** Printed from cv/ with `npm run cv` (the public copies, without a phone number). */
  cv: { en: "/magnus-kaur-cv.pdf", fi: "/magnus-kaur-cv-suomi.pdf" },
  sourceRepo: "https://github.com/mgndxb/mgndxb.github.io",
} as const;
