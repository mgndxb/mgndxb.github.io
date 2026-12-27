import { CaseLink } from "@/components/case-link";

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
          Many artists work from home, so the map must never give away an address.
        </p>
      </PinDemo>
    </section>
  );
}

export function FavesdayCaseLink() {
  return (
    <div className="bg-white pb-[clamp(5rem,13vh,9rem)] text-plum">
      <div className="gutter mx-auto max-w-[100rem]">
        <CaseLink
          href="/favesday"
          title="The five looks it took to get it right"
          image="/favesday/explore.webp"
          alt="Favesday's search and map, with sample artists"
          width={1800}
          height={1125}
          className="bg-petal [--panel:#f7e4e8]"
        />
      </div>
    </div>
  );
}
