# Magnus Kaur, portfolio

My personal site: https://magnus.is-a.dev

Two live products and one AI demo, and the page changes its whole look for each one.

- **Opening.** My name runs across three worlds. The cuts follow the pointer, and scrolling lets the first world take the whole screen. It is plain CSS: three clipped layers and two animated custom properties. See [`src/components/opening.tsx`](src/components/opening.tsx) and `.stage` in [`src/app/globals.css`](src/app/globals.css).
- **Coded for Beauty.** Type a studio name and see it on a client's phone. The [case study](src/app/coded-for-beauty/page.tsx) has a board where you can try to double-book. Its rule is in [`src/lib/schedule.ts`](src/lib/schedule.ts), with tests in [`src/lib/schedule.test.ts`](src/lib/schedule.test.ts).
- **Favesday.** Choose how much of an address the map may show. The [case study](src/app/favesday/page.tsx) walks through the five looks it took.
- **Vikailmoitus.** Six tenants write at once. Pick the ones that can't wait, then see what the code says. The real thing has [its own page](https://magnus.is-a.dev/vikailmoitus/) with a live AI. See [`src/components/worlds/wait-demo.tsx`](src/components/worlds/wait-demo.tsx).
- **How I got here.** My jobs and my code as two transit lines that become one. See [`src/components/story.tsx`](src/components/story.tsx).
- **What I work with.** Pick a project and see what it runs on. See [`src/components/stack.tsx`](src/components/stack.tsx).
- **Sound.** A quiet generative score and interface sounds, made live with the Web Audio API. It starts on the first click, tap or key press, and the speaker button turns it off. See [`src/lib/sound.ts`](src/lib/sound.ts).

## Stack

Next.js (static export), React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lenis, Shiki and Vitest. Hosted on GitHub Pages.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run verify   # lint, typecheck, tests, production build
```

## The CV

Edit [`cv/cv.en.html`](cv/cv.en.html) and [`cv/cv.fi.html`](cv/cv.fi.html), put a phone number in `cv/phone.txt` (never committed) and run `npm run cv`. Copy the two files from `cv/out/public/` into `public/`. The copies with the phone number stay in `cv/out/`.

With `prefers-reduced-motion`, smooth scrolling and movement switch off and everything stays readable.
