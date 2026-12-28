"use client";

import { useRef } from "react";

import { site } from "@/content/site";
import { gsap, onIntro, prefersReducedMotion, useGSAP } from "@/lib/motion";

import { Magnetic } from "../motion/magnetic";
import { SplitReveal } from "../motion/split-reveal";
import { HeroParticles } from "./hero-particles";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 24 });
      const off = onIntro(() => {
        gsap.to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.1, delay: 0.7 });
      });

      // The copy drifts up and fades as the name blows apart.
      gsap.to("[data-hero-copy]", {
        yPercent: -40,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
      });
      return off;
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[540px] overflow-hidden">
      <h1 className="sr-only">
        {site.name}, {site.role.toLowerCase()} in {site.city}
      </h1>
      <HeroParticles />

      <div
        data-hero-copy
        className="gutter absolute inset-x-0 bottom-0 grid gap-x-10 gap-y-6 pb-[clamp(1.5rem,5vh,3.25rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
      >
        <SplitReveal
          as="p"
          intro
          delay={0.55}
          className="max-w-[23ch] text-[clamp(1.55rem,3vw,2.85rem)] leading-[1.1] font-medium tracking-[-0.03em]"
        >
          I build the booking, payment and back-office systems real businesses run on.
        </SplitReveal>

        <div className="lg:text-right">
          <p data-hero-fade className="text-[clamp(1rem,1.25vw,1.15rem)] leading-[1.5] text-bone/75">
            <span className="text-bone">{site.role}</span> in {site.city}.
            <br />
            {site.workModes}. {site.languages}.
          </p>
          <p data-hero-fade className="mt-5 flex flex-wrap gap-3 lg:justify-end">
            <Magnetic>
              <a href="#work" className="pill pill-solid">
                See my work
              </a>
            </Magnetic>
            <Magnetic>
              <a href={site.cv.en} download="Magnus-Kaur-CV.pdf" className="pill pill-ghost">
                Download CV
              </a>
            </Magnetic>
          </p>
        </div>
      </div>
    </section>
  );
}
