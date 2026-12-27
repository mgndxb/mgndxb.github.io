"use client";

import { useRef, type CSSProperties } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

/**
 * My jobs and my code as two lines on a transit map. They run side by side from 2024 and become
 * one when code becomes the job. On large screens the map moves
 * sideways as you scroll; on phones and with reduced motion it is a plain list with the same lines.
 */
type Line = "jobs" | "code" | "both";

const STOPS: { x: number; line: Line; side: "up" | "down"; when: string; title: string; text: string }[] = [
  { x: 340, line: "jobs", side: "up", when: "2016", title: "Mechanic in training", text: "Three years at Varia, the vocational school in Vantaa." },
  { x: 760, line: "jobs", side: "up", when: "2019", title: "Delivery driver", text: "UPS first, then Kilon Osuus-auto." },
  { x: 1150, line: "jobs", side: "up", when: "2022", title: "Mechanic at K-Auto", text: "Two years in the workshop in Herttoniemi." },
  { x: 1400, line: "code", side: "down", when: "2024", title: "I build my first app", text: "From here on, there are two lines." },
  { x: 1740, line: "jobs", side: "up", when: "April 2025", title: "Driver at PostNord", text: "Deliveries to businesses." },
  { x: 2170, line: "jobs", side: "up", when: "September 2025", title: "Seller at Flagsales", text: "Electricity contracts, at stands around Helsinki." },
  { x: 2560, line: "jobs", side: "up", when: "March 2026", title: "COO, six months later", text: "I run a team of about 20: hiring, shifts and the daily work." },
  { x: 2950, line: "both", side: "down", when: "2026", title: "Coded for Beauty", text: "One studio's booking system becomes a platform. Three studios run on it today." },
  { x: 3330, line: "both", side: "up", when: "November 2026", title: "Favesday goes live", text: "Eight days from the first commit." },
  { x: 3710, line: "both", side: "down", when: "December 2026", title: "A fault desk for tenants", text: "AI reads, code decides." },
];

const WIDTH = 5250;
const START = 150;
const END = 4400;
const JOBS_Y = 240;
const CODE_Y = 372;
const JOINED_Y = 306;

/** Where the two lines start bending toward each other. */
const MERGE = 2740;

/** Where the jobs line is at a given x, so the marker can ride it. */
function lineY(x: number) {
  if (x < MERGE) return JOBS_Y;
  if (x < MERGE + 66) return JOBS_Y + (x - MERGE);
  return JOINED_Y;
}

function stopY(line: Line) {
  return line === "jobs" ? JOBS_Y : line === "code" ? CODE_Y : JOINED_Y;
}

const jobsPath = `M${START} ${JOBS_Y - 10} H${MERGE - 4} L${MERGE + 62} ${JOINED_Y - 10} H${END}`;
const codePath = `M1400 ${CODE_Y + 10} H${MERGE + 4} L${MERGE + 70} ${JOINED_Y + 10} H${END}`;

export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(width >= 64rem) and (prefers-reduced-motion: no-preference)", () => {
        const section = root.current!;
        const map = section.querySelector<HTMLElement>("[data-map]")!;
        const marker = section.querySelector<HTMLElement>("[data-marker]")!;
        const reached = section.querySelector<SVGRectElement>("[data-reached]")!;

        function place(progress: number) {
          const x = START + progress * (END - START);
          const pan = Math.max(0, Math.min(WIDTH - window.innerWidth, x - window.innerWidth * 0.42));
          map.style.transform = `translate3d(${-pan}px, 0, 0)`;
          marker.style.transform = `translate3d(${x}px, ${lineY(x)}px, 0)`;
          reached.setAttribute("width", String(x));
        }

        place(0);
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => place(self.progress),
          onRefresh: (self) => place(self.progress),
        });
        return () => (map.style.transform = "");
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="story-title" className="story bg-sign text-ink">
      <div className="story-view">
        <div className="gutter mx-auto w-full max-w-[100rem] lg:flex lg:items-end lg:justify-between lg:gap-10">
          <h2 id="story-title" className="text-[clamp(2.6rem,6vw,6.2rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
            How I got here
          </h2>
          <ul aria-label="The two lines" className="mt-5 flex gap-6 text-[18px] font-semibold lg:mt-0 lg:pb-3">
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="h-3 w-9 rounded-full bg-rail" />
              Jobs
            </li>
            <li className="flex items-center gap-2.5">
              <span aria-hidden className="h-3 w-9 rounded-full bg-ink" />
              Code
            </li>
          </ul>
        </div>

        <div data-map className="story-map" style={{ "--map-width": `${WIDTH}px` } as CSSProperties}>
          <svg aria-hidden viewBox={`0 0 ${WIDTH} 620`} width={WIDTH} height={620} fill="none" strokeWidth={20} strokeLinejoin="round" className="story-lines">
            <defs>
              <clipPath id="reached">
                <rect data-reached x="0" y="0" width={WIDTH} height="620" />
              </clipPath>
            </defs>
            <g className="opacity-20">
              <path d={jobsPath} className="stroke-rail" />
              <path d={codePath} className="stroke-ink" />
            </g>
            <g clipPath="url(#reached)">
              <path d={jobsPath} className="stroke-rail" strokeLinecap="round" />
              <path d={codePath} className="stroke-ink" strokeLinecap="round" />
            </g>
            {STOPS.map((stop) => (
              <circle key={stop.x} cx={stop.x} cy={stopY(stop.line) + (stop.line === "jobs" ? -10 : stop.line === "code" ? 10 : 0)} r={stop.line === "both" ? 27 : 19} className="fill-white stroke-ink" strokeWidth={7} />
            ))}
            <circle cx={END} cy={JOINED_Y} r={36} className="fill-ink stroke-white" strokeWidth={9} />
          </svg>

          <ol className="story-stops">
            {STOPS.map((stop) => (
              <li
                key={stop.x}
                data-line={stop.line}
                data-side={stop.side}
                style={{ "--x": `${stop.x}px`, "--y": `${stopY(stop.line)}px` } as CSSProperties}
              >
                <p className="mb-0.5 text-[18px] font-semibold">{stop.when}</p>
                <h3 className="text-[28px] leading-[1.05] font-semibold tracking-[-0.035em] lg:text-[32px]">{stop.title}</h3>
                <p className="mt-2 text-[18px] leading-[1.4]">{stop.text}</p>
              </li>
            ))}
            <li data-line="both" data-side="end" style={{ "--x": `${END - 230}px`, "--y": `${JOINED_Y}px` } as CSSProperties}>
              <p className="text-[clamp(2.9rem,8.8vw,9.5rem)] leading-[0.88] font-semibold tracking-[-0.055em]">
                Next stop:
                <br />
                your team
              </p>
            </li>
          </ol>

          <span data-marker aria-hidden className="story-marker">
            <svg width="82" height="60" viewBox="0 0 60 44" fill="none">
              <rect x="3" y="3" width="54" height="32" rx="10" className="fill-white stroke-ink" strokeWidth="5" />
              <path d="M12 12h9v9h-9zM26 12h9v9h-9zM40 12h9v9h-9z" className="fill-ink" />
              <circle cx="17" cy="37" r="5" className="fill-ink" />
              <circle cx="43" cy="37" r="5" className="fill-ink" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
