"use client";

import { useState } from "react";

import { projects, tools, type ProjectId } from "@/content/toolbox";
import { sound } from "@/lib/sound";

import { SplitReveal } from "./motion/split-reveal";

/** What I code with, as one wall of words. Picking a project lights up what it runs on. */
export function Toolbox() {
  const [picked, setPicked] = useState<ProjectId | null>(null);
  const project = projects.find((option) => option.id === picked);
  const used = tools.filter((tool) => picked && tool.usedIn.includes(picked)).map((tool) => tool.name);

  return (
    <section id="stack" aria-labelledby="stack-title" className="gutter py-[clamp(5rem,13vh,9rem)]">
      <SplitReveal id="stack-title" className="display text-[clamp(2.3rem,5.4vw,5.6rem)] font-bold">
        What I code with
      </SplitReveal>
      <p className="mt-6 text-[clamp(1.08rem,1.35vw,1.25rem)] text-bone/80">Pick a project to see what it runs on.</p>
      <div role="group" aria-label="Projects" className="mt-6 flex flex-wrap gap-2.5">
        {projects.map((option, index) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === picked}
            onClick={() => {
              sound.chime(index);
              setPicked(option.id === picked ? null : option.id);
            }}
            className="h-12 rounded-full border border-white/20 px-5 text-[16px] font-medium transition-[background-color,border-color,color,transform] duration-300 hover:border-white/50 active:scale-[0.97] aria-pressed:border-transparent aria-pressed:text-void"
            style={option.id === picked ? { background: option.color } : undefined}
          >
            {option.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {project ? `${project.name} runs on ${used.join(", ")}` : ""}
      </p>
      <ul className="mt-10 flex flex-wrap gap-x-[0.5em] gap-y-[0.12em] text-[clamp(1.85rem,5vw,5.2rem)] leading-[1.08] font-medium tracking-[-0.045em]">
        {tools.map((tool) => {
          const on = !picked || tool.usedIn.includes(picked);
          return (
            <li
              key={tool.name}
              className={`transition-[color,opacity] duration-500 ${on ? "" : "opacity-[0.14]"}`}
              style={on && project ? { color: project.color } : undefined}
            >
              {tool.name}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
