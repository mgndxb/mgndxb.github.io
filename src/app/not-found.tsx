import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Page not found, ${site.name}`,
};

export default function NotFound() {
  return (
    <main className="gutter flex min-h-[100svh] flex-col justify-center gap-8 bg-flame py-24 text-soot">
      <h1 className="world-title">No page here.</h1>
      <p className="max-w-[34rem] text-[clamp(18px,1.6vw,22px)]">The link has a typo, or I moved the page.</p>
      <p>
        <Link href="/" className="pill border-soot bg-soot text-white">
          Go to my work
        </Link>
      </p>
    </main>
  );
}
