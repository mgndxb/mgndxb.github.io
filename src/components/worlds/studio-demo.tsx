"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

import { sound } from "@/lib/sound";

/** Four of the platform's looks, simplified. */
const LOOKS = [
  { name: "Night", bg: "#0d101c", ink: "#ffffff", accent: "#8ea2ff", onAccent: "#0d101c", line: "#39415f" },
  { name: "Cherry", bg: "#3b0712", ink: "#ffeef0", accent: "#ff7d92", onAccent: "#3b0712", line: "#7c2a3a" },
  { name: "Porcelain", bg: "#f5f6f8", ink: "#15181f", accent: "#15181f", onAccent: "#ffffff", line: "#cdd1da" },
  { name: "Fern", bg: "#0c2a1e", ink: "#ecfff5", accent: "#8fe0b4", onAccent: "#0c2a1e", line: "#2d5b47" },
];

const ROWS = [
  ["Lip blush", "2 h 30"],
  ["Paid today", "€30"],
  ["On the day", "€150"],
];

export function StudioDemo({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Studio Aino");
  const [picked, setPicked] = useState(0);
  const look = LOOKS[picked];

  return (
    <div className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        {children}
        <label htmlFor="studio-name" className="mt-12 block text-[18px] font-semibold">
          Type any studio name
        </label>
        <input
          id="studio-name"
          value={name}
          maxLength={22}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => setName(event.target.value)}
          className="mt-3 w-full max-w-[42rem] rounded-2xl border border-[#7f92cf] bg-night px-6 py-4 text-[clamp(28px,4vw,56px)] leading-[1.15] font-semibold tracking-[-0.035em] text-white"
        />
        <div role="group" aria-label="Look" className="mt-4 flex flex-wrap gap-2.5">
          {LOOKS.map((option, index) => (
            <button
              key={option.name}
              type="button"
              aria-pressed={index === picked}
              onClick={() => {
                sound.select();
                setPicked(index);
              }}
              className="choice rounded-full border border-[#56659c] bg-night pr-5 pl-2 text-[17px] font-medium aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink"
            >
              <span
                aria-hidden
                className="size-7 rounded-full border border-white/30"
                style={{ background: `linear-gradient(135deg, ${option.bg} 50%, ${option.accent} 50%)` }}
              />
              {option.name}
            </button>
          ))}
        </div>
      </div>

      <div
        aria-label="The booking page on a client's phone"
        role="group"
        className="mx-auto flex h-[610px] lg:h-[690px] w-[min(332px,100%)] flex-col rounded-[50px] border-[7px] border-[#232b44] bg-(--bg) px-6 pt-9 pb-7 text-(--on) shadow-[0_40px_90px_rgb(0_0_0/0.45)] transition-colors duration-500 lg:mx-0"
        style={{ "--bg": look.bg, "--on": look.ink } as CSSProperties}
      >
        <p aria-live="polite" className="min-h-[1.5em] text-center text-[18px] font-semibold [overflow-wrap:anywhere]">
          {name.trim() || "Your studio"}
        </p>
        <span
          aria-hidden
          className="mx-auto mt-7 grid size-21 lg:mt-10 place-items-center rounded-full transition-colors duration-500"
          style={{ background: look.accent, color: look.onAccent }}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="mt-7 text-center text-[32px] leading-tight font-semibold tracking-[-0.03em]">You&apos;re booked.</p>
        <p className="mt-1.5 text-center text-[17px]">Wednesday 27 January at 15:30</p>
        <dl className="mt-7 rounded-[20px] border text-[17px] transition-colors duration-500" style={{ borderColor: look.line }}>
          {ROWS.map(([label, value], index) => (
            <div
              key={label}
              className="flex justify-between px-4.5 py-3.5"
              style={index ? { borderTop: `1px solid ${look.line}` } : undefined}
            >
              <dt>{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <p
          className="mt-auto rounded-full py-4 text-center text-[18px] font-semibold transition-colors duration-500"
          style={{ background: look.accent, color: look.onAccent }}
        >
          Add to calendar
        </p>
      </div>
    </div>
  );
}
