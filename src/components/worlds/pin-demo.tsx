"use client";

/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import { useState, type ReactNode } from "react";

import { sound } from "@/lib/sound";

/**
 * Favesday's three location choices. Positions are percentages of the map, sizes are pixels.
 * The soft circle is moved off the studio on purpose, so its centre gives nothing away.
 */
const HOME = { x: 53, y: 52 };
const CHOICES = [
  { name: "Approximate area", text: "Clients see a soft circle. It's moved a little, so its centre isn't the studio.", x: 48, y: 46, size: 250 },
  { name: "Neighbourhood only", text: "Clients see the area's name and a wide circle around it.", x: 57, y: 56, size: 460 },
  { name: "Exact address", text: "For salons and public studios: the pin and the street address.", x: HOME.x, y: HOME.y, size: 30 },
];

export function PinDemo({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState(0);
  const choice = CHOICES[picked];
  const exact = picked === 2;

  return (
    <>
      <figure className="relative -mt-20 mb-12 h-[52svh] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:m-0 lg:h-auto lg:w-[60%]">
        <img
          src="/favesday/hackney-map.webp"
          alt="Map of Hackney in London"
          width={1400}
          height={1050}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span
          aria-hidden
          className={`absolute grid -translate-1/2 place-items-center rounded-full transition-[left,top,width,height,background-color] duration-700 ease-(--ease-out-expo) motion-reduce:transition-none ${
            exact ? "border-4 border-white bg-[#c4365a] shadow-lg" : "border-2 border-[#c4365a] bg-[#c4365a]/20"
          }`}
          style={{ left: `${choice.x}%`, top: `${choice.y}%`, width: choice.size, height: choice.size }}
        />
        {!exact && (
          <span
            aria-hidden
            className="absolute size-3.5 -translate-1/2 rounded-full border-[3px] border-plum bg-white"
            style={{ left: `${HOME.x}%`, top: `${HOME.y}%` }}
          >
            <span className="absolute top-4 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-[15px] font-semibold whitespace-nowrap">
              Only the artist sees this
            </span>
          </span>
        )}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-56 lg:bg-linear-to-r" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-white to-transparent lg:block" />
        <figcaption className="absolute right-3 bottom-2 rounded bg-white/85 px-1.5 text-[12px]">
          OpenFreeMap © OpenMapTiles, data from OpenStreetMap
        </figcaption>
      </figure>

      <div className="gutter relative mx-auto max-w-[100rem]">
        <div className="lg:w-[38%] lg:min-w-[29rem]">
          {children}
          <fieldset className="mt-10">
            <legend className="mb-3 text-[18px] font-semibold">You&apos;re the artist. What should clients see?</legend>
            <div className="flex max-w-[30rem] flex-col gap-2">
              {CHOICES.map((option, index) => (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={index === picked}
                  onClick={() => {
                    sound.select();
                    setPicked(index);
                  }}
                  className="choice rounded-2xl border-2 border-[#e4d3d8] bg-white px-5 py-3 aria-pressed:border-wine aria-pressed:bg-petal"
                >
                  <span>
                    <span className="block text-[18px] font-semibold">{option.name}</span>
                    <span className="block text-[16px] leading-snug text-[#4d3f44]">{option.text}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </>
  );
}
