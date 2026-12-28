"use client";

import { useRef } from "react";

import { learning, strengths } from "@/content/about";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

import { SplitReveal } from "./motion/split-reveal";

const columns = [
  { title: "Good at", traits: strengths, color: "bg-mint shadow-[0_0_20px_rgb(70_227_155/0.6)]", width: "w-full" },
  { title: "Getting better at", traits: learning, color: "bg-amber shadow-[0_0_20px_rgb(255_190_85/0.6)]", width: "w-[45%]" },
];

/** Same colours as the booking board: mint is confirmed, amber is still on its way. */
export function Honest() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-meter]").forEach((meter) => {
        gsap.from(meter, { scaleX: 0, duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: meter, start: "top 85%" } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="honest-title" className="gutter py-[clamp(5rem,13vh,9rem)]">
      <SplitReveal id="honest-title" className="display text-[clamp(2.3rem,5.4vw,5.6rem)] font-bold">
        Honestly
      </SplitReveal>
      <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] font-medium tracking-[-0.03em]">{column.title}</h3>
            <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden>
              <div data-meter className={`h-full origin-left rounded-full ${column.width} ${column.color}`} />
            </div>
            <ul className="mt-7 space-y-6">
              {column.traits.map((trait) => (
                <li key={trait.title}>
                  <h4 className="text-[19px] font-medium">{trait.title}</h4>
                  <p className="mt-1 max-w-[52ch] text-[17px] text-bone/70">{trait.text}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
