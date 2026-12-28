import Link from "next/link";

import { site } from "@/content/site";

import { SoundToggle } from "./sound";

/** The top bar of the longer project stories: home on the left, sound on the right. */
export function CaseHeader() {
  return (
    <header className="gutter absolute inset-x-0 top-0 z-50 flex h-[68px] items-center justify-between gap-4">
      <Link href="/" className="flex items-center gap-3" aria-label={`MK ${site.name}, home`}>
        <span className="display grid size-9 place-items-center rounded-full bg-bone text-[12px] font-bold tracking-[-0.04em] text-void">
          MK
        </span>
        <span className="text-[15px] font-medium whitespace-nowrap">{site.name}</span>
      </Link>
      <SoundToggle />
    </header>
  );
}
