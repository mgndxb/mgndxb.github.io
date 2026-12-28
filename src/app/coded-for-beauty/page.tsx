/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import type { Metadata } from "next";
import Link from "next/link";

import { CaseHeader } from "@/components/case-header";
import { Contact } from "@/components/contact";
import { Intro } from "@/components/intro";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Coded for Beauty, a case study by ${site.name}`,
  description: "How I designed, built and run a booking platform that three beauty studios take their bookings on.",
  alternates: { canonical: "/coded-for-beauty" },
};

const facts = [
  ["My part", "Everything: the idea, design, code, hosting and support"],
  ["Live studios", "Three, in England and Finland"],
  ["Price", "€69 a month, or £59 in the UK"],
  ["Built with", "Next.js, TypeScript, PostgreSQL, Stripe, Cloudflare Workers"],
];

const screens = [
  { src: "/cfb/pay-deposit.webp", text: "The client pays a deposit. It goes straight to the studio's own Stripe account." },
  { src: "/cfb/health-form.webp", text: "She answers the health questions her treatment needs, before the day." },
  { src: "/cfb/booked-phone.webp", text: "She sees what she booked, what she paid and what's left." },
  { src: "/cfb/studio-clients.webp", text: "The artist finds any client in a second, on her own phone." },
];

const studios = [
  { name: "Blushed London", place: "Borehamwood", image: "/cfb/blushed-london.webp" },
  { name: "Brow Ink", place: "Nottingham", image: "/cfb/brow-ink.webp" },
  { name: "Defined PMU", place: "Helsinki", image: "/cfb/defined-pmu.webp" },
];

const decisions = [
  {
    title: "One codebase, not three",
    text: "Every studio has its own website, domain, prices, hours and forms. Underneath, a studio is a settings file. When I fix something once, all of them get it.",
  },
  {
    title: "The server sets every price",
    text: "The browser says which treatment the client wants, never what it costs. The server looks up the price, and a booking only counts once Stripe confirms the deposit arrived.",
  },
  {
    title: "Studios can't see each other",
    text: "All studios share one database, so this is the mistake I worry about most. A whole set of tests acts as one studio and tries to reach another studio's bookings, forms and clients. Every try has to fail.",
  },
  {
    title: "I never hold the money",
    text: "Deposits go to the studio's own Stripe account and I take no commission. It's simpler, it's safer, and it's easier to trust a one-person company that way.",
  },
];

export default function CodedForBeautyCase() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <CaseHeader />
      <main className="bg-[#070b1f]">
        <header className="relative overflow-hidden">
          <img src="/cfb/night-hills.webp" alt="" width={1672} height={541} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#070b1f] to-transparent to-70%" />
          <div className="gutter relative mx-auto max-w-[100rem] pt-20 lg:pt-32">
            <h1 className="display text-[clamp(2.4rem,6.6vw,7rem)] font-bold leading-[0.98] max-w-[12ch]">One platform, three very different studios</h1>
            <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-7 text-bone/80">
              Coded for Beauty runs the booking side of a beauty studio: the website, deposits, health forms, emails and
              the app the artist works from. I started with one studio in Helsinki. What I built for her became the
              platform.
            </p>
              <img
                src="/cfb/studio-week.webp"
                alt="The studio app on a computer: a week of appointments with sample clients"
                width={1920}
                height={1200}
                className="mt-14 w-full rounded-t-[22px] border border-b-0 border-white/15"
              />
          </div>
        </header>

        <div className="gutter mx-auto max-w-[100rem] pb-[clamp(5rem,13vh,9rem)]">
          <dl className="grid gap-x-8 gap-y-6 border-t border-white/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 text-bone/80">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="problem" className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="problem" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              The problem was a phone full of messages
            </h2>
            <div className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] space-y-5 text-bone/80">
              <p>
                A permanent makeup artist works alone, with both hands busy. Bookings arrive as messages. Then she has
                to ask for a deposit, check for allergies, remind the client and send aftercare.
              </p>
              <p>
                So I built the whole path once: from the client&apos;s phone to the artist&apos;s diary, without anyone
                having to write a message.
              </p>
            </div>
          </section>

          <section aria-label="The path from booking to appointment" className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
            {screens.map((screen) => (
              <figure key={screen.src}>
                <img src={screen.src} alt="" width={400} height={866} loading="lazy" className="w-full rounded-[22px] border border-white/15 sm:rounded-[34px]" />
                <figcaption className="mt-4 text-[16px] leading-snug text-bone/80 sm:text-[18px]">{screen.text}</figcaption>
              </figure>
            ))}
          </section>
          <p className="mt-6 text-[16px] text-bone/80">Real screens, with sample names and prices.</p>

          <section aria-labelledby="studios" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="studios" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1] max-w-[16ch]">
              Every studio should look like itself
            </h2>
            <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-5 text-bone/80">
              Nobody wants a booking page that looks like everyone else&apos;s. I designed each website around the
              artist, then connected it to the same platform. Blushed London and Brow Ink are paying customers.
            </p>
            <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-3">
              {studios.map((studio) => (
                <figure key={studio.name}>
                  <img src={studio.image} alt={`The ${studio.name} website`} width={720} height={450} loading="lazy" className="w-full rounded-xl" />
                  <figcaption className="mt-3">
                    <strong className="font-semibold">{studio.name}</strong>, {studio.place}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section aria-labelledby="decisions" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="decisions" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              Four decisions that shaped it
            </h2>
            <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
              {decisions.map((decision) => (
                <div key={decision.title}>
                  <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">{decision.title}</h3>
                  <p className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] mt-3 text-bone/80">{decision.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="honest" className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="honest" className="display text-[clamp(1.9rem,4vw,4.2rem)] font-bold leading-[1]">
              What it still can&apos;t do
            </h2>
            <div className="text-[clamp(1.12rem,1.45vw,1.35rem)] leading-[1.55] max-w-[56ch] space-y-5 text-bone/80">
              <p>
                Each studio has one diary, so it doesn&apos;t fit a salon with a team yet. I&apos;m building that now, and
                it touches almost everything: who can see what, who gets the booking and who gets paid.
              </p>
              <p>
                AI agents wrote much of the code, from my designs and rules. More than 1,300 automated tests check it
                before anything goes live. What I miss most is someone experienced looking at my work, which is why I
                want a job in a team.
              </p>
            </div>
          </section>

          <p className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-[20px]">
            <a href="https://codedforbeauty.com" className="link">
              Visit codedforbeauty.com
            </a>
            <Link href="/#code" className="link">
              Try to double-book it
            </Link>
          </p>
        </div>
      </main>
      <Contact />
    </>
  );
}
