"use client";

import { useRef } from "react";

import { stats, story } from "@/content/about";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/motion";
import { sound } from "@/lib/sound";

/** Stable pseudo-random numbers, so the scatter looks the same on every visit. */
function seeded(index: number, salt: number) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * The answer to "but you're a junior": a hollow line that says so, and a solid line that says
 * what I actually do. The letters fly together while the heading comes up the screen, so by the
 * time you can read it, it's already whole.
 */
export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Reduced motion: the heading, copy and final numbers are already in the markup.
      if (prefersReducedMotion()) return;
      const section = root.current!;

      const lines = gsap.utils.toArray<HTMLElement>("[data-line]", section);
      // The heading carries the accessible name, so the split letters stay out of the way.
      const splits = lines.map((line) => SplitText.create(line, { type: "words,chars", aria: "none" }));
      const together = gsap.timeline({
        scrollTrigger: { trigger: "[data-statement]", start: "top 102%", end: "top 46%", scrub: 0.6 },
      });
      splits.forEach((split, line) => {
        split.chars.forEach((char, index) => {
          const i = index + line * 100;
          together.fromTo(
            char,
            {
              xPercent: (seeded(i, 1) - 0.5) * 460,
              yPercent: (seeded(i, 2) - 0.5) * 380,
              rotate: (seeded(i, 3) - 0.5) * 110,
              scale: 0.5 + seeded(i, 4),
              opacity: 0,
            },
            { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, opacity: 1, duration: 1, ease: "power3.out" },
            seeded(i, 5) * 0.45 + line * 0.3,
          );
        });
      });
      together
        .fromTo("[data-dot]", { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, ">-0.05")
        .call(() => sound.swell(), undefined, "<");

      section.querySelectorAll<HTMLElement>("[data-count-to]").forEach((element) => {
        const value = { v: 0 };
        gsap.to(value, {
          v: Number(element.dataset.countTo),
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
          onUpdate: () => {
            element.textContent = Math.round(value.v).toLocaleString("en-US");
          },
        });
      });

      // The line draws itself down the years as you read.
      gsap.fromTo("[data-story-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-story]", start: "top 78%", end: "bottom 62%", scrub: 0.4 } });

      return () => splits.forEach((split) => split.revert());
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="gutter relative overflow-x-clip py-[clamp(6rem,16vh,11rem)]">
      <h2
        id="about-title"
        data-statement
        aria-label="Junior on paper. Production in practice."
        className="display text-[clamp(2.3rem,6.4vw,7.4rem)] leading-[1.02] font-bold"
      >
        <span data-line aria-hidden className="hollow block">
          Junior on paper.
        </span>
        <span className="block" aria-hidden>
          <span data-line>Production in practice</span>
          <span
            data-dot
            className="ml-[0.06em] inline-block size-[0.17em] rounded-full bg-mint align-baseline shadow-[0_0_34px_rgb(70_227_155/0.9)]"
          />
        </span>
      </h2>

      <div className="mt-[clamp(3rem,8vh,5.5rem)] grid gap-x-20 gap-y-16 lg:grid-cols-2">
        <div>
          <div className="max-w-[46ch] space-y-5 text-[clamp(1.15rem,1.5vw,1.4rem)] leading-[1.55] text-bone/85">
            <p>
              I&apos;m {site.firstName}. I&apos;ve fixed cars, driven deliveries and run a sales team of about 20. I built my first
              app in 2024 and never stopped.
            </p>
            <p>
              Today three beauty studios take their bookings on a platform I designed and built alone. What I want now is
              a team: code review, and people who know more than I do.
            </p>
          </div>
          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[18ch] text-[15px] leading-[1.4] text-ash">{stat.label}</dt>
                <dd className="display text-[clamp(1.7rem,3.3vw,3.4rem)] font-semibold tabular-nums">
                  <span data-count-to={stat.value}>{stat.value.toLocaleString("en-US")}</span>
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ol data-story className="relative lg:mt-1">
          <span aria-hidden className="absolute top-3 bottom-8 left-[5px] w-px bg-line" />
          <span
            data-story-line
            aria-hidden
            className="absolute top-3 bottom-8 left-[5px] w-px origin-top bg-mint shadow-[0_0_12px_rgb(70_227_155/0.7)]"
          />
          {[...story, { when: "Next", what: "Your team", code: true }].map((item) => (
            <li key={item.what} className="relative grid grid-cols-[4.2rem_minmax(0,1fr)] gap-x-4 pb-6 pl-9 text-[clamp(1.08rem,1.35vw,1.25rem)] leading-[1.4] last:pb-0">
              <span
                aria-hidden
                className={`absolute top-[0.42em] left-0 size-[11px] rounded-full ${item.code ? "bg-mint shadow-[0_0_14px_rgb(70_227_155/0.75)]" : "border border-ash bg-void"}`}
              />
              <span className="text-ash tabular-nums">{item.when}</span>
              <span className={item.code ? "font-medium text-bone" : "text-bone/75"}>{item.what}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
