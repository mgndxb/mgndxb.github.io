/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import { CaseLink } from "@/components/case-link";

import { StudioDemo } from "./studio-demo";

export const studios = [
  { name: "Blushed London", place: "Borehamwood", image: "/cfb/blushed-london.webp" },
  { name: "Brow Ink", place: "Nottingham", image: "/cfb/brow-ink.webp" },
  { name: "Defined PMU", place: "Helsinki", image: "/cfb/defined-pmu.webp" },
];

export function CodedForBeauty() {
  return (
    <section id="coded-for-beauty" aria-labelledby="cfb-title" className="world bg-linear-to-b from-deep via-[#122058] via-45% to-night text-white">
      <div className="gutter mx-auto max-w-[100rem]">
        <StudioDemo>
          <h2 id="cfb-title" className="world-title">
            Coded for Beauty
          </h2>
          <p className="mt-6 max-w-[36rem] text-[clamp(18px,1.5vw,22px)] leading-[1.45] text-[#d3dcf6]">
            My own product. Beauty studios get online booking, deposits, health forms, client emails and a studio app
            for one monthly price. I designed it, built it and keep it running.
          </p>
        </StudioDemo>

        <div className="mt-[clamp(3.5rem,8vh,6rem)] grid gap-x-6 gap-y-8 sm:grid-cols-3">
          {studios.map((studio) => (
            <figure key={studio.name}>
              <img
                src={studio.image}
                alt={`${studio.name}'s own website, running on Coded for Beauty`}
                width={720}
                height={450}
                loading="lazy"
                className="w-full rounded-xl"
              />
              <figcaption className="mt-3 text-[17px]">
                <strong className="font-semibold">{studio.name}</strong>, {studio.place}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 max-w-[44rem] text-[clamp(18px,1.4vw,21px)] leading-[1.45] text-[#d3dcf6]">
          Three real studios, three different websites, one codebase and one database. More than 1,300 automated tests
          check it, including that no studio can ever see another studio&apos;s clients.
        </p>

        <div className="mt-[clamp(3rem,8vh,5rem)]">
          <CaseLink
            href="/coded-for-beauty"
            title="How one platform runs three studios"
            image="/cfb/studio-week.webp"
            alt="A week in the studio app, with sample clients"
            width={1920}
            height={1200}
            className="bg-[#b7c4ff] text-night [--panel:#b7c4ff]"
          />
        </div>
      </div>
    </section>
  );
}
