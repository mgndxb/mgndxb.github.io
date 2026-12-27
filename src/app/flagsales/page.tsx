/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import type { Metadata } from "next";
import Link from "next/link";

import { Contact } from "@/components/contact";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Nav } from "@/components/nav";
import { CheatDemo } from "@/components/worlds/cheat-demo";
import { site } from "@/content/site";

import { CountDemo } from "./count-demo";

export const metadata: Metadata = {
  title: `FlagSales, a case study by ${site.name}`,
  description: "How a sales app for about 20 colleagues replaced a chat full of messages and got me promoted to COO.",
  alternates: { canonical: "/flagsales" },
};

const facts = [
  ["My part", "Everything, from asking the sellers to keeping it running"],
  ["Used by", "About 20 sellers, every working day for about a year"],
  ["What changed", "Nobody counted sales by hand any more, and I became COO"],
  ["Built with", "Next.js, TypeScript, PostgreSQL, Supabase"],
];

const choices = [
  {
    title: "A name and a PIN",
    text: "Sellers work at a stand, phone in hand. So there's no email and no password. You pick your name, type a PIN and you're in.",
  },
  {
    title: "Pick, don't type",
    text: "A sale is a tap on a product list. The price comes from the list, so there's nothing to write wrong.",
  },
  {
    title: "It counts by itself",
    text: "Who sold what, and when, is counted the moment it's logged. Nobody has to scroll, add up or ask.",
  },
];

export default function FlagSalesCase() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="bg-flame text-soot">
        <div className="gutter mx-auto max-w-[100rem] pt-20 pb-[clamp(5rem,13vh,9rem)] lg:pt-32">
          <h1 className="world-title max-w-[13ch]">The chat that got me promoted</h1>
          <p className="case-text mt-7">
            At Flagsales, every sale was a message in a WhatsApp group. At the end of the day someone scrolled through
            all of them and counted. I was one of the sellers, so it was my problem too. Try it yourself.
          </p>
          <div className="mt-12">
            <CountDemo />
          </div>
          <p className="mt-4 text-[16px]">The people and messages are made up. The problem wasn&apos;t.</p>

          <dl className="mt-[clamp(4rem,10vh,7rem)] grid gap-x-8 gap-y-6 border-t-2 border-soot pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="choices" className="mt-[clamp(5rem,13vh,9rem)]">
            <h2 id="choices" className="case-title max-w-[16ch]">
              Built for someone who&apos;s busy selling
            </h2>
            <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-3">
              {choices.map((choice) => (
                <div key={choice.title}>
                  <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">{choice.title}</h3>
                  <p className="case-text mt-3">{choice.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="again" className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="again" className="case-title">
              Then I found the holes in my own app
            </h2>
            <div className="case-text space-y-5">
              <p>
                I built the first version fast, and that was right, because the team needed it. Later I checked it
                properly. The rules lived in the app, so someone clever enough could go around them.
              </p>
              <p>
                So I rebuilt it with the rules inside the database. The app can ask, but the database decides. I made a
                public version with made-up people, so anyone can try to break it.
              </p>
            </div>
          </section>

          <CheatDemo />

          <img
            src="/work/flagsales-live.webp"
            alt="The public demo: the seller's phone, a live leaderboard and the database refusing cheats"
            width={1600}
            height={1000}
            loading="lazy"
            className="mt-16 w-full rounded-[22px]"
          />

          <section aria-labelledby="bug" className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 id="bug" className="case-title">
              My favourite bug
            </h2>
            <div className="case-text space-y-5">
              <p>
                Five wrong PINs should lock you out. In the first rebuild, every wrong PIN raised an error, and that error
                made the database undo everything, including its own note that the PIN was wrong. So the count stayed at
                zero and nobody was ever locked out.
              </p>
              <p>
                It looked fine on screen. A test caught it. Now the database returns the failure instead of raising it, and
                the lock works.
              </p>
            </div>
          </section>

          <p className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-[20px]">
            <a href="https://magnus.is-a.dev/flagsales-live/" className="text-link">
              Open the full demo
            </a>
            <a href="https://github.com/mgndxb/flagsales-live" className="text-link">
              Read its code
            </a>
            <Link href="/coded-for-beauty" className="text-link">
              Next: Coded for Beauty
            </Link>
          </p>
        </div>
      </main>
      <Contact />
    </>
  );
}
