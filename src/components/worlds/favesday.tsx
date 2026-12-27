import Link from "next/link";

import { PinDemo } from "./pin-demo";

export function Favesday() {
  return (
    <section id="favesday" aria-labelledby="favesday-title" className="world overflow-clip bg-white text-plum">
      <PinDemo>
        <h2 id="favesday-title" className="world-title">
          Favesday
        </h2>
        <p className="mt-6 max-w-[30rem] text-[clamp(18px,1.5vw,22px)] leading-[1.45]">
          Choosing who tattoos your face should be about their work, not their star rating. I made a marketplace where
          you compare beauty artists by real results, on a map of London.
        </p>
        <p className="mt-4 max-w-[30rem] text-[clamp(18px,1.5vw,22px)] leading-[1.45]">
          Many artists work from home, so the map must never give away an address.{" "}
          <Link href="/favesday" className="text-link text-wine">
            See the design story
          </Link>
        </p>
      </PinDemo>
    </section>
  );
}
