"use client";

/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import Link from "next/link";
import { useRef, type CSSProperties } from "react";

import { favesdayLooks, lab } from "@/content/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/motion";

import { LoopVideo } from "./loop-video";
import { Magnetic } from "./motion/magnetic";
import { SplitReveal } from "./motion/split-reveal";
import { BrowserFrame } from "./showroom/devices";

/** Two AI demos anyone can try, and the design story of Favesday. */
export function Lab() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-lab-shot]").forEach((shot) => {
        gsap.fromTo(
          shot,
          { y: 50, rotateX: 10 },
          { y: -20, rotateX: 0, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom 40%", scrub: true } },
        );
      });
      // Favesday's designs start as one stack and spread out as the row comes up.
      const looks = gsap.utils.toArray<HTMLElement>("[data-look]");
      gsap.from(looks, {
        xPercent: (index) => (2 - index) * 88,
        rotate: (index) => (index - 2) * 3,
        ease: "power2.out",
        scrollTrigger: { trigger: looks[0].parentElement, start: "top 95%", end: "center 60%", scrub: 0.5 },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="lab" aria-labelledby="lab-title" className="gutter py-[clamp(5rem,13vh,9rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <SplitReveal id="lab-title" className="display text-[clamp(2.3rem,5.4vw,5.6rem)] font-bold">
          AI you can try
        </SplitReveal>
        <p className="max-w-[40ch] text-[clamp(1.08rem,1.35vw,1.25rem)] text-bone/80">
          Two demos I built to learn. The AI understands people, and plain code keeps the rules.
        </p>
      </div>

      <ul className="mt-12 space-y-6">
        {lab.map((project, index) => (
          <li
            key={project.name}
            className="group grid overflow-hidden rounded-[28px] border border-line bg-surface lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:even:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
          >
            <div className={`flex flex-col p-[clamp(1.4rem,3vw,2.75rem)] ${index % 2 ? "lg:order-2" : ""}`}>
              <h3 className="display text-[clamp(1.9rem,3.2vw,3.2rem)] font-bold">{project.name}</h3>
              <p className="mt-5 max-w-[44ch] text-[clamp(1.08rem,1.35vw,1.25rem)] leading-[1.5] text-bone/90">{project.tagline}</p>
              <ul className="mt-6 space-y-2.5 text-[16px] text-bone/70">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full" style={{ background: project.frame.glow }} aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Built with">
                {project.stack.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-9">
                <Magnetic>
                  <a href={project.url} className="pill pill-solid">
                    Try {project.name}
                  </a>
                </Magnetic>
                <a href={project.source} target="_blank" rel="noreferrer" className="link text-[16px]">
                  Read the code
                </a>
              </div>
            </div>

            <a
              href={project.url}
              tabIndex={-1}
              aria-hidden
              data-cursor="Try it"
              className={`lab-stage grid place-items-center overflow-hidden p-[clamp(1.1rem,3.4vw,3.2rem)] [perspective:1400px] ${index % 2 ? "lg:order-1" : ""}`}
              style={{ "--glow": project.frame.glow } as CSSProperties}
            >
              <div data-lab-shot className="w-full">
                <BrowserFrame url={project.frame.url}>
                  {"loop" in project.screen ? (
                    <LoopVideo loop={project.screen.loop} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <img
                      src={project.screen.picture}
                      srcSet={`${project.screen.picture.replace(/\.webp$/, "-800.webp")} 800w, ${project.screen.picture} 1440w`}
                      sizes="(min-width: 1024px) 50vw, 90vw"
                      width={1440}
                      height={900}
                      alt={project.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </BrowserFrame>
              </div>
            </a>
          </li>
        ))}

        <li className="overflow-hidden rounded-[28px] border border-line bg-surface p-[clamp(1.4rem,3vw,2.75rem)]">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h3 className="display text-[clamp(1.9rem,3.2vw,3.2rem)] font-bold">Favesday</h3>
              <p className="mt-5 max-w-[52ch] text-[clamp(1.08rem,1.35vw,1.25rem)] leading-[1.5] text-bone/90">
                Find a beauty artist by their work, on a map of London. I designed it five times before it felt right.
              </p>
            </div>
            <Magnetic>
              <Link href="/favesday" className="pill pill-ghost">
                See how I designed it
              </Link>
            </Magnetic>
          </div>
          <div aria-hidden className="mt-9 grid grid-cols-5 gap-[clamp(0.4rem,1.2vw,1.1rem)]">
            {favesdayLooks.map((look) => (
              <img
                key={look}
                data-look
                src={look}
                alt=""
                width={960}
                height={600}
                loading="lazy"
                className="w-full rounded-[clamp(4px,0.8vw,12px)] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)]"
              />
            ))}
          </div>
        </li>
      </ul>
    </section>
  );
}
