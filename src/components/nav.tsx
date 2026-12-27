import Link from "next/link";

import { site } from "@/content/site";

import { SoundToggle } from "./sound";

const item = "flex h-11 items-center rounded-full px-3.5 sm:px-4 transition-colors duration-200 hover:bg-white/15";

/** One small bar that reads the same on every colour the page turns. Thumb-side on phones. */
export function Nav({ home = false }: { home?: boolean }) {
  return (
    <nav
      aria-label="Main"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center rounded-full bg-ink p-1 text-[15px] font-medium whitespace-nowrap text-white shadow-[0_12px_40px_rgb(0_0_0/0.28)] lg:top-4 lg:bottom-auto"
    >
      {!home && (
        <Link href="/" className={item}>
          Home
        </Link>
      )}
      <Link href="/#work" className={item}>
        Work
      </Link>
      <Link href="/#about" className={`${item} ${home ? "" : "max-sm:hidden"}`}>
        About
      </Link>
      <a href={site.cv.en} target="_blank" className={item}>
        CV
      </a>
      <a href="#contact" className={item}>
        Contact
      </a>
      <SoundToggle />
    </nav>
  );
}
