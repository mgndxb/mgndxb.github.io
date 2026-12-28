/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import type { Metadata } from "next";
import Link from "next/link";

import { CaseHeader } from "@/components/case-header";
import { Contact } from "@/components/contact";
import { Intro } from "@/components/intro";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Favesday, a design case study by ${site.name}`,
  description: "How I designed a marketplace where you choose a beauty artist by their work, and the five looks it took.",
  alternates: { canonical: "/favesday" },
};

const facts = [
  ["My part", "Idea, product, brand, design direction and every decision about what ships"],
  ["When", "November 2026. Eight days from the first commit to live"],
  ["Where it is now", "A quiet first launch in London"],
  ["Built with", "Next.js, TypeScript, PostgreSQL, MapLibre, Cloudflare Workers"],
];

const looks = [
  { src: "/favesday/look-1-first.webp", name: "1. The first version", text: "It worked. It was clean and minimal, and it had no soul." },
  { src: "/favesday/look-2-edition.webp", name: "2. The magazine", text: "A calm page and a big serif. I picked this one as the base." },
  { src: "/favesday/look-3-gallery.webp", name: "3. The gallery", text: "The easiest to use, so I kept its search and its treatment buttons." },
  { src: "/favesday/look-4-noir.webp", name: "4. The night", text: "Dark and dramatic. I left this one behind." },
  { src: "/favesday/look-5-map.webp", name: "5. The map", text: "No stock photos at all. The real map became the cover, but it still felt like a magazine." },
];

const decisions = [
  {
    title: "A person checks everything",
    text: "Every artist and photo is reviewed before it goes public. If anything changes during the review, even the booking link, the approval doesn't go through.",
  },
  {
    title: "Nobody can buy a higher place",
    text: "No star ratings, no badges you can pay for and no paid ranking. The site says exactly what we check and what we don't.",
  },
  {
    title: "Artists keep their own booking system",
    text: "I left out booking and payments on purpose. Favesday sends the client to the system the artist already uses, so an artist can join without changing how they work.",
  },
  {
    title: "Home addresses stay private",
    text: "Many artists work from home. They choose how exact their place on the map is, and the real one never reaches the browser.",
  },
];

export default function FavesdayCase() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <CaseHeader />
      <main>
        <header style={{ background: "radial-gradient(90% 120% at 80% 0%, rgb(163 33 74 / 0.5), transparent 70%)" }}>
          <div className="gutter mx-auto max-w-[100rem] pt-20 lg:pt-32">
            <h1 className="display text-[clamp(2.4rem,6.6vw,7rem)] font-bold leading-[0.98] max-w-[13ch]">Choose the artist by the work</h1>
            <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-7">
              If someone tattoos your lips, you live with it for years. But most directories show you stars and
              discounts. Favesday shows healed results, prices and a map, and gets out of the way.
            </p>
              <img
                src="/favesday/explore.webp"
                alt="Favesday's search: artists' work on the left, a map of London with prices on the right"
                width={1800}
                height={1125}
                className="mt-14 w-full rounded-t-[22px] shadow-[0_30px_90px_rgb(74_20_40/0.18)]"
              />
          </div>
        </header>

        <div className="gutter mx-auto max-w-[100rem] pb-[clamp(5rem,13vh,9rem)]">
          <p className="pt-4 text-[16px] text-ash">
            The artists on this page are samples with licensed photos, made for designing and testing. They&apos;re never
            shown on the real site.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 text-bone/75">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="looks" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="looks" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              Five looks before the right one
            </h2>
            <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-5">
              I didn&apos;t like the first version. So I compared three completely different directions side by side, took the
              best parts of two and kept going until it felt like a product, not a magazine.
            </p>
            <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
              {looks.map((look, index) => (
                <li key={look.src} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <img src={look.src} alt="" width={960} height={600} loading="lazy" className="w-full rounded-xl border border-line" />
                  <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em]">{look.name}</h3>
                  <p className="text-bone/75">{look.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="now" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="now" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1] max-w-[18ch]">
              What stayed: the map, one bold typeface and a dot
            </h2>
            <img
              src="/favesday/home-now.webp"
              alt="Favesday's home page: Choose your artist by their work, over a live map of London"
              width={1440}
              height={900}
              loading="lazy"
              className="mt-12 w-full rounded-[22px] border border-line"
            />
            <div className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-3">
              <p>
                <strong className="font-semibold">The map is the page.</strong> It isn&apos;t a small box next to the text.
                The search sits on top of the city.
              </p>
              <p>
                <strong className="font-semibold">The serif is only for names.</strong> The interface speaks in one
                sans-serif, so an artist&apos;s name is the only thing that looks special.
              </p>
              <p>
                <strong className="font-semibold">The pink dot means &quot;chosen&quot;.</strong> It comes from the f in
                the logo and marks the page, filter or artist you picked. It&apos;s never decoration.
              </p>
            </div>
          </section>

          <section aria-label="An artist's profile" className="mt-[clamp(5rem,13vh,9rem)] grid items-center gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <img
              src="/favesday/profile.webp"
              alt="A sample artist's profile, with a large photo of healed lips and the price beside it"
              width={1440}
              height={900}
              loading="lazy"
              className="w-full rounded-[22px] border border-line"
            />
            <img
              src="/favesday/phone-list.webp"
              alt="The search on a phone, with the map above the list"
              width={585}
              height={1266}
              loading="lazy"
              className="mx-auto w-full max-w-[20rem] rounded-[44px] border-[7px] border-[#2c2c32]"
            />
          </section>

          <section aria-labelledby="trust" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="trust" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              Built so you can trust it
            </h2>
            <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
              {decisions.map((decision) => (
                <div key={decision.title}>
                  <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">{decision.title}</h3>
                  <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-3 text-bone/75">{decision.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="learned" className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="learned" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              What I learned
            </h2>
            <div className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] space-y-5">
              <p>
                Building got fast. Choosing is the hard part. AI agents wrote the code from my briefs, so my real work
                was deciding what to keep, what to cut and what to say no to.
              </p>
              <p>
                I launched it quietly in London, one checked artist at a time, instead of filling it with invented
                profiles. More than 500 automated tests keep it steady while it grows.
              </p>
            </div>
          </section>

          <p className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-[20px]">
            <Link href="/#lab" className="link">
              Back to my other projects
            </Link>
            <a href="https://favesday.com" className="link">
              Visit favesday.com
            </a>
          </p>
        </div>
      </main>
      <Contact />
    </>
  );
}
