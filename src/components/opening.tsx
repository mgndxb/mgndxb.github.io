"use client";

/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import { useRef } from "react";

import { site } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

const caption = "relative z-10 px-5 py-5 lg:absolute lg:bottom-8 lg:p-0 lg:px-8 lg:min-w-[29vw]";
/** The whole band is the link. The layer clips it, so each one only covers its own colour. */
const bandLink = "text-link text-[17px] after:absolute after:inset-0 after:content-[''] lg:after:fixed";

/**
 * My name across the three products I'd want an employer to see first. On large screens the cuts
 * move with the pointer, and scrolling lets the night take the whole screen (see `.stage`).
 */
export function Opening() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(width >= 64rem) and (prefers-reduced-motion: no-preference)", () => {
        const stage = root.current!.querySelector<HTMLElement>(".stage")!;
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => stage.style.setProperty("--take", self.progress.toFixed(4)),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="stage-track" aria-label="Introduction">
      <div className="stage">
        <div className="stage-layer flex flex-col justify-between bg-night text-white">
          <img
            src="/cfb/night-hills.webp"
            alt=""
            width={1672}
            height={541}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[20%_50%]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-deep from-35% to-transparent" />

          <div className="relative px-5 pt-6 lg:static lg:p-0">
            <p className="text-[16px] font-medium lg:absolute lg:top-7 lg:left-8">
              {site.role}, {site.city}
            </p>
            <h1 className="stage-name mt-5 -ml-[0.04em] lg:m-0">{site.name}</h1>
            <p className="mt-4 max-w-[24rem] text-[21px] leading-[1.3] font-medium lg:absolute lg:top-[36svh] lg:left-8 lg:mt-0 lg:w-[min(21.5rem,calc(29vw-2.5rem))] lg:text-[clamp(20px,1.65vw,25px)]">
              I design, build and run web products. These three show how. Now I want to do it in a team.
            </p>
          </div>

          <div
            aria-hidden
            className="stage-fade absolute top-[53svh] left-[calc(var(--cut-a)/2)] hidden h-[27svh] w-[min(15.5rem,30svh)] -translate-x-1/2 overflow-hidden rounded-t-[34px] border-[5px] border-b-0 border-[#1c2338] bg-[#0c0f1a] xl:block [@media(height<820px)]:top-[54svh] [@media(height<820px)]:h-[21svh] [@media(height<700px)]:hidden!"
          >
            <img src="/cfb/booked-phone.webp" alt="" width={400} height={866} className="w-full" />
          </div>

          <div className={`${caption} stage-fade lg:w-(--cut-a) lg:max-w-[29rem]`}>
            <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] lg:text-[30px]">Coded for Beauty</h2>
            <p className="mt-1 mb-2 text-[16px] text-[#d3dcf6] lg:mb-3 lg:text-[17px]">
              Booking software for beauty studios. Three studios take their bookings on it.
            </p>
            <a href="#coded-for-beauty" className={bandLink}>
              Put your name on it
            </a>
          </div>
        </div>

        <div className="stage-layer flex items-end bg-white text-plum">
          <img
            src="/favesday/london-map.webp"
            alt=""
            width={1640}
            height={1260}
            className="absolute inset-0 h-full w-full object-cover opacity-90 lg:top-[31svh] lg:left-(--cut-a) lg:h-[52svh] lg:w-[max(45vw,40rem)] lg:max-w-none lg:object-[40%_50%]"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-r from-white from-45% to-white/10 lg:top-[31svh] lg:bg-linear-to-t lg:from-22% lg:via-white/0 lg:via-50% lg:to-white" />
          <p aria-hidden className="stage-name stage-copy">
            {site.name}
          </p>
          <div className={`${caption} lg:left-(--cut-a) lg:w-[calc(var(--cut-b)-var(--cut-a))] lg:max-w-[29rem]`}>
            <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] lg:text-[30px]">Favesday</h2>
            <p className="mt-1 mb-2 max-w-[15.5rem] text-[16px] text-[#4d3f44] lg:mb-3 lg:max-w-none lg:text-[17px]">
              Choose a beauty artist by their work. Shown with sample artists.
            </p>
            <a href="#favesday" className={bandLink}>
              Hide an address
            </a>
          </div>
        </div>

        <div className="stage-layer flex items-end bg-flame pb-20 text-soot lg:pb-0">
          <p aria-hidden className="stage-name stage-copy">
            {site.name}
          </p>
          <div
            aria-hidden
            className="absolute top-[38svh] right-8 left-[calc(var(--cut-b)+2rem)] hidden min-w-[calc(29vw-4rem)] flex-col gap-3.5 lg:flex"
          >
            <code className="rounded-2xl bg-soot px-5 py-4 text-[16px] leading-normal text-[#ffd9cf]">
              insert into sales (seller, price)
              <br />
              values (&apos;me&apos;, 999);
            </code>
            <p className="self-end rounded-2xl bg-white px-5 py-3.5 text-[19px] font-semibold">Permission denied.</p>
            <code className="rounded-2xl bg-soot px-5 py-4 text-[16px] leading-normal text-[#ffd9cf] [@media(height<790px)]:hidden">
              select pin from sellers;
            </code>
            <p className="self-end rounded-2xl bg-white px-5 py-3.5 text-[19px] font-semibold [@media(height<790px)]:hidden">Denied again.</p>
          </div>
          <div className={`${caption} lg:left-(--cut-b) lg:w-[calc(100%-var(--cut-b))] lg:max-w-[29rem]`}>
            <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] lg:text-[30px]">FlagSales</h2>
            <p className="mt-1 mb-2 text-[16px] lg:mb-3 lg:text-[17px]">
              The sales app about 20 of my colleagues used every working day.
            </p>
            <a href="#flagsales" className={bandLink}>
              Try to cheat it
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
