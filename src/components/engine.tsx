import { codeRepo, codeSamples } from "@/content/code-samples";
import { highlight } from "@/lib/highlight";

import { CodeTabs } from "./code-tabs";
import { ScheduleBoard } from "./schedule-board";

/**
 * The idea behind all the booking work, as something to play with, then the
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
    <section aria-labelledby="engine-title" className="text-bone">
      <h2 id="engine-title" className="case-title">
        Try to double-book
      </h2>
      <p className="case-text mt-5">
        Two clients tap the same time at the same moment. Checking &quot;is it free?&quot; first isn&apos;t enough, because
        both checks can say yes. So the rule lives in the database, which refuses the second one as it&apos;s written.
        Drag across a row, or send two requests at once.
      </p>
      <div className="mt-10">
        <ScheduleBoard />
      </div>

      <h3 className="mt-[clamp(4rem,10vh,7rem)] text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold tracking-[-0.035em]">The real code</h3>
      <p className="case-text mt-3">
        My clients&apos; code is private, so here is a small public version of the same idea, with tests that recreate the
        race.{" "}
        <a href={codeRepo} className="text-link">
          Open the repository
        </a>
      </p>
      <CodeTabs samples={samples} />
    </section>
  );
}
