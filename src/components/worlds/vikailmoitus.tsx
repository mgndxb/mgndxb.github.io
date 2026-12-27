import { CaseLink } from "@/components/case-link";

import { WaitDemo } from "./wait-demo";

export function Vikailmoitus() {
  return (
    <section id="vikailmoitus" aria-labelledby="vikailmoitus-title" className="world bg-plaster text-dusk">
      <div className="gutter mx-auto max-w-[100rem]">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]">
          <h2 id="vikailmoitus-title" className="world-title">
            Who can&rsquo;t
            <br />
            wait?
          </h2>
          <p className="max-w-[34rem] text-[clamp(18px,1.5vw,21px)] leading-[1.45]">
            Tenants write to their landlord all day, in every language. I built a fault desk where AI reads the message
            and code decides how urgent it is, who comes and when. The AI can&rsquo;t overrule it.
          </p>
        </div>
        <WaitDemo />
        <div className="mt-[clamp(3rem,8vh,5rem)]">
          <CaseLink
            href="https://magnus.is-a.dev/vikailmoitus/?lang=en"
            action="Open the fault desk"
            title="Now write to the real AI"
            image="/work/vikailmoitus.webp"
            alt="The fault desk: a flood in one flat, the flat below marked, and a repair van outside"
            width={1600}
            height={1000}
            className="bg-white [--panel:#ffffff]"
          />
        </div>
        <p className="mt-5 text-[17px]">
          Vikailmoitus is Finnish for a fault report. The building, its tenants and the repair team are made up.
        </p>
      </div>
    </section>
  );
}
