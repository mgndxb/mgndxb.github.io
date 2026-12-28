# Magnus Kaur, portfolio

My personal site: https://magnus.is-a.dev

A dark showroom with four real products, a booking board you can try to break, two AI demos and my story.

- **The name.** Drawn in WebGL2 from tens of thousands of dots. They dodge the pointer, blow apart when you scroll, and a light in the projects' own colours passes over them. The shaders are in [`src/lib/particles.ts`](src/lib/particles.ts).
- **The showroom.** One pinned scene per product. Each one stands still while its real page scrolls inside the browser window, then the room slides to the next. It's a single GSAP timeline driven by scrolling. On phones, and with reduced motion, the scenes stack instead. See [`src/components/showroom/showroom.tsx`](src/components/showroom/showroom.tsx).
- **Try to double-book.** The rule is in [`src/lib/schedule.ts`](src/lib/schedule.ts), with tests in [`src/lib/schedule.test.ts`](src/lib/schedule.test.ts). The same idea in PostgreSQL is in [booking-conflict-engine](https://github.com/mgndxb/booking-conflict-engine).
- **Sound.** A quiet generative score and interface sounds, made live with the Web Audio API, no audio files. Every sound takes its notes from the chord that's playing. It starts on the first click, tap or key press, and the button in the header turns it off for good. See [`src/lib/sound.ts`](src/lib/sound.ts).
- **Two longer stories.** How I built [Coded for Beauty](src/app/coded-for-beauty/page.tsx) and how I designed [Favesday](src/app/favesday/page.tsx).

## Stack

Next.js (static export), React, TypeScript, Tailwind CSS, GSAP, Lenis, WebGL2, Shiki and Vitest. Hosted on GitHub Pages.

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
