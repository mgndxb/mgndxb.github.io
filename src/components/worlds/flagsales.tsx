import { CaseLink } from "@/components/case-link";

import { CheatDemo } from "./cheat-demo";

export function FlagSales() {
  return (
    <section id="flagsales" aria-labelledby="flagsales-title" className="world bg-flame text-soot">
      <div className="gutter mx-auto max-w-[100rem]">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]">
          <h2 id="flagsales-title" className="world-title lg:text-[clamp(6rem,12vw,12rem)]! lg:leading-[0.86]!">
            Try to
            <br />
            cheat.
          </h2>
          <p className="max-w-[34rem] text-[clamp(18px,1.5vw,21px)] leading-[1.45]">
            At Flagsales, about 20 of us counted our sales from a WhatsApp chat. I built an app instead. The team used
            it every working day for about a year, until the company closed in December 2026, and it got me promoted to
            COO.
          </p>
        </div>
        <CheatDemo />
        <p className="mt-10 max-w-[44rem] text-[18px]">
          I rebuilt the app with made-up people so you can try all of it. A real PostgreSQL database runs in your
          browser and does the refusing.{" "}
          <a href="https://magnus.is-a.dev/flagsales-live/" className="text-link">
            Open the full demo
          </a>
        </p>

        <div className="mt-[clamp(3rem,8vh,5rem)]">
          <CaseLink
            href="/flagsales"
            title="The chat that got me promoted"
            image="/work/flagsales-live.webp"
            alt="The FlagSales demo, with made-up sellers"
            width={1600}
            height={1000}
            className="bg-white [--panel:#ffffff]"
          />
        </div>
      </div>
    </section>
  );
}
