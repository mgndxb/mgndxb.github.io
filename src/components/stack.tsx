"use client";

import { useState } from "react";

import { sound } from "@/lib/sound";

/** Every entry was checked against the project's own dependencies. */
const PROJECTS = [
  { id: "cfb", name: "Coded for Beauty", color: "#1f3bb3" },
  { id: "fav", name: "Favesday", color: "#a3214a" },
  { id: "flag", name: "FlagSales", color: "#c8330f" },
  { id: "hel", name: "Helsinki Live", color: "#0a7a45" },
  { id: "ai", name: "AI Receptionist", color: "#7a2bb5" },
] as const;

type ProjectId = (typeof PROJECTS)[number]["id"];

const TOOLS: [name: string, usedIn: ProjectId[]][] = [
  ["TypeScript", ["cfb", "fav", "flag", "hel", "ai"]],
  ["React", ["cfb", "fav", "flag", "hel", "ai"]],
  ["Next.js", ["cfb", "fav", "flag"]],
  ["PostgreSQL", ["cfb", "fav", "flag"]],
  ["Stripe", ["cfb", "fav"]],
  ["Tailwind CSS", ["fav", "flag", "hel", "ai"]],
  ["Cloudflare Workers", ["cfb", "fav"]],
  ["Supabase", ["flag"]],
  ["MapLibre", ["fav", "hel"]],
  ["AI SDK", ["ai"]],
  ["MQTT", ["hel"]],
  ["Zod", ["fav", "ai"]],
  ["Vitest", ["cfb", "fav", "flag", "hel", "ai"]],
  ["Playwright", ["fav"]],
  ["Claude Code", ["cfb", "fav", "flag", "hel", "ai"]],
];

export function Stack() {
  const [picked, setPicked] = useState<ProjectId | null>(null);
  const project = PROJECTS.find((option) => option.id === picked);
  const used = TOOLS.filter(([, usedIn]) => picked && usedIn.includes(picked)).map(([name]) => name);

  return (
    <div>
      <h2 className="text-[clamp(2.2rem,4.4vw,4.4rem)] leading-none font-semibold tracking-[-0.05em]">What I work with</h2>
      <p className="mt-5 text-[clamp(18px,1.5vw,21px)]">Pick a project to see what it runs on.</p>
      <div role="group" aria-label="Projects" className="mt-5 flex flex-wrap gap-2.5">
        {PROJECTS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === picked}
            onClick={() => {
              sound.select();
              setPicked(option.id === picked ? null : option.id);
            }}
            className="choice rounded-full border-2 border-ink px-5 text-[17px] font-semibold hover:bg-ink/8 aria-pressed:border-transparent aria-pressed:text-white"
            style={option.id === picked ? { background: option.color } : undefined}
          >
            {option.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {project ? `${project.name} runs on ${used.join(", ")}` : ""}
      </p>
      <ul className="mt-9 flex flex-wrap gap-x-[0.42em] gap-y-[0.06em] text-[clamp(2.15rem,6.3vw,6.6rem)] leading-[1.04] font-semibold tracking-[-0.055em]">
        {TOOLS.map(([name, usedIn]) => {
          const on = !picked || usedIn.includes(picked);
          return (
            <li
              key={name}
              className={`transition-[color,opacity] duration-300 ${on ? "" : "opacity-[0.13]"}`}
              style={on && project ? { color: project.color } : undefined}
            >
              {name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
