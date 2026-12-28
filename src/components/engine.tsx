import { codeRepo, codeSamples } from "@/content/code-samples";
import { highlight } from "@/lib/highlight";

import { CodeTabs } from "./code-tabs";
import { Magnetic } from "./motion/magnetic";
import { SplitReveal } from "./motion/split-reveal";
import { ScheduleBoard } from "./schedule-board";

/**
 * The rule behind all the booking work, as something to play with, then the
 * real code it comes from. Highlighting runs at build time, so visitors get plain HTML.
 */
export async function Engine() {
  const samples = await Promise.all(
    codeSamples.map(async (sample) => ({
      id: sample.id,
      title: sample.title,
      path: sample.path,
      explanation: sample.explanation,
      href: `${codeRepo}/blob/main/${sample.path}`,
      html: await highlight(sample.code, sample.lang, sample.highlight),
    })),
  );

  return (
    <section id="code" className="relative overflow-hidden pt-[clamp(5rem,13vh,9rem)] pb-[clamp(3rem,7vh,5rem)]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[10%] left-1/2 size-[80vw] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgb(70 227 155 / 0.13), transparent)" }}
      />
      <div className="gutter relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SplitReveal className="display text-[clamp(2.3rem,6.4vw,6.8rem)] font-bold">
            Try to
            <br />
            double&#8209;book
          </SplitReveal>
          <p className="max-w-[42ch] text-[clamp(1.08rem,1.35vw,1.25rem)] leading-[1.5] text-bone/85 lg:pb-3">
            Two people tap the same time at the same moment. Only one of them can get it. Drag across a row, or start a
            race, and watch the database say no.
          </p>
        </div>

        <div className="mt-14">
          <ScheduleBoard />
        </div>

        <div className="mt-[clamp(4rem,10vh,6.5rem)] flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[44rem]">
            <h3 className="display text-[clamp(1.8rem,3.6vw,3.2rem)] font-semibold">The real code</h3>
            <p className="mt-4 text-[17px] text-bone/75">
              My clients&apos; code is private, so I made a small public version of the same idea. PostgreSQL itself refuses
              the overlap, and the tests recreate the race.
            </p>
          </div>
          <Magnetic>
            <a href={codeRepo} target="_blank" rel="noreferrer" className="pill pill-ghost">
              Open it on GitHub
            </a>
          </Magnetic>
        </div>

        <CodeTabs samples={samples} />
      </div>
    </section>
  );
}
