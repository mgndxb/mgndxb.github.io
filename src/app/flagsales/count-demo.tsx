"use client";

import { useState } from "react";

import { sound } from "@/lib/sound";

/** A made-up day in the team chat. Mikko's sales: 1 + 2 - 1 + 1 + 1 = 4. */
const CHAT = [
  ["10:12", "Mikko", "First one done! 24 months"],
  ["10:31", "Noora", "2 spot contracts at Sello"],
  ["10:58", "Mikko", "Two more, couple moving in together"],
  ["11:04", "Eetu", "who has the good pens"],
  ["11:40", "Mikko", "Sorry, one of them cancelled"],
  ["12:15", "Sara", "24 months, 1"],
  ["12:16", "Noora", "is that yours or mine?"],
  ["12:17", "Sara", "mine"],
  ["13:22", "Mikko", "+1"],
  ["14:05", "Eetu", "Three!! best day ever"],
  ["14:30", "Noora", "+1, the lady came back"],
  ["15:47", "Mikko", "one spot price, then I'm home"],
] as const;

const BOARD = [
  ["Mikko", 4],
  ["Eetu", 3],
  ["Noora", 3],
  ["Sara", 1],
] as const;

const ANSWER = 4;

export function CountDemo() {
  const [guess, setGuess] = useState<number | null>(null);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <ol aria-label="A made-up team chat" className="flex flex-col gap-2 rounded-[24px] bg-soot p-4 text-white sm:p-7">
        {CHAT.map(([time, who, text]) => (
          <li key={time} className="flex max-w-[92%] items-end gap-3 self-start rounded-2xl rounded-bl-md bg-[#3d1a13] px-4 py-2.5 text-[17px] leading-snug">
            <span>
              <strong className="block text-[15px] font-semibold text-[#ffb7a5]">{who}</strong>
              {text}
            </span>
            <span className="text-[13px] text-[#e3b5a9]">{time}</span>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-8 self-start rounded-[24px] bg-white p-6 sm:p-9 lg:sticky lg:top-24">
        <div>
          <h3 className="text-[clamp(1.8rem,3vw,3rem)] leading-none font-semibold tracking-[-0.045em]">How many did Mikko sell today?</h3>
          <div role="group" aria-label="Your answer" className="mt-6 flex flex-wrap gap-2.5">
            {[3, 4, 5, 6].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={guess === option}
                onClick={() => {
                  if (option === ANSWER) sound.success();
                  else sound.refuse();
                  setGuess(option);
                }}
                className="choice size-16 justify-center rounded-2xl border-2 border-soot text-[28px] font-semibold tabular-nums hover:bg-soot/8 aria-pressed:bg-soot aria-pressed:text-white"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="min-h-[17rem]">
          {guess !== null && (
            <div key={guess} className="verdict">
              <p className="text-[clamp(18px,1.5vw,21px)] leading-[1.4]">
                <strong className="font-semibold">{guess === ANSWER ? "Four, right." : `Not ${guess}. It was four.`}</strong> One,
                plus two, minus the one that cancelled, plus one, plus one. Now do it for 20 people, every evening. My
                app just shows this:
              </p>
              <ol className="mt-5 flex flex-col gap-2">
                {BOARD.map(([name, sales]) => (
                  <li key={name} className="flex items-center gap-4 text-[18px] font-semibold">
                    <span className="w-16">{name}</span>
                    <span className="flex h-10 items-center justify-end rounded-xl bg-flame pr-4 tabular-nums" style={{ width: `${sales * 17}%` }}>
                      {sales}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
