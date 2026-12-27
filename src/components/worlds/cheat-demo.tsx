"use client";

import { useState } from "react";

import { sound } from "@/lib/sound";

/** What the FlagSales Live database really does with each attempt. */
const CHEATS = [
  {
    label: "Write a sale straight into the table",
    query: "insert into sales (seller, price)\nvalues ('me', 999);",
    verdict: "Permission denied.",
    why: "The app may only call a handful of functions. It can't touch the sales table, so neither can you.",
  },
  {
    label: "Send my own price",
    query: "log_sales({ product: 3, euros: 999 });",
    verdict: "Saved at €45.",
    why: "The database ignores the price you sent and reads the real one from the product list.",
  },
  {
    label: "Read everyone's PIN",
    query: "select pin from sellers;",
    verdict: "Permission denied.",
    why: "PINs are stored scrambled, and the app has no right to read them anyway.",
  },
  {
    label: "Delete a sale as a seller",
    query: "void_sale(128);",
    verdict: "Only a team lead can.",
    why: "The rule is checked inside the database, not by hiding a button.",
  },
];

export function CheatDemo() {
  const [picked, setPicked] = useState(0);
  const cheat = CHEATS[picked];

  return (
    <div className="mt-[clamp(2.5rem,6vh,4rem)] grid gap-5 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
      <div role="group" aria-labelledby="cheat-label" className="flex flex-col gap-2.5">
        <p id="cheat-label" className="mb-1 text-[18px] font-semibold">
          You&apos;re a seller. Pick a cheat.
        </p>
        {CHEATS.map((option, index) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={index === picked}
            onClick={() => {
              sound.refuse();
              setPicked(index);
            }}
            className="choice min-h-[62px] rounded-2xl border-2 border-soot px-5 py-3 text-[19px] leading-tight font-semibold hover:bg-soot/10 aria-pressed:bg-soot aria-pressed:text-white"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="flex min-h-[22rem] flex-col justify-between gap-10 rounded-[24px] bg-soot p-6 text-[#ffe4dc] sm:p-9">
        <code className="font-mono text-[clamp(16px,1.5vw,21px)] leading-normal whitespace-pre-wrap [overflow-wrap:anywhere]">
          {cheat.query}
        </code>
        <div key={picked} aria-live="polite" className="verdict">
          <p className="text-[clamp(38px,5.6vw,88px)] leading-[0.95] font-semibold tracking-[-0.05em] text-white">
            {cheat.verdict}
          </p>
          <p className="mt-4 max-w-[36rem] text-[clamp(18px,1.4vw,20px)] leading-[1.45]">{cheat.why}</p>
        </div>
      </div>
    </div>
  );
}
