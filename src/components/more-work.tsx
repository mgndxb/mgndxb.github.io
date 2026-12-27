import { LoopVideo } from "./loop-video";
import { Stack } from "./stack";

const projects = [
  {
    name: "Helsinki Live",
    video: "helsinki-live",
    text: "Every bus, tram and metro in the city, moving live on a 3D map. I wrote the part that reads the raw feed myself.",
    open: "https://magnus.is-a.dev/helsinki-live/",
    code: "https://github.com/mgndxb/helsinki-live",
  },
  {
    name: "AI Receptionist",
    video: "ai-receptionist",
    text: "It books appointments in any language. Prices and opening hours are checked in code, so you can't talk it into a discount.",
    open: "https://magnus.is-a.dev/ai-receptionist/",
    code: "https://github.com/mgndxb/ai-receptionist",
  },
];

export function MoreWork() {
  return (
    <section aria-labelledby="more-title" className="relative bg-mist py-[clamp(5rem,13vh,9rem)]">
      <div className="gutter mx-auto max-w-[100rem]">
        <h2 id="more-title" className="text-[clamp(2.2rem,4.4vw,4.4rem)] leading-none font-semibold tracking-[-0.05em]">
          Two more you can open
        </h2>
        <div className="mt-10 grid gap-x-8 gap-y-14 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.name}>
              <a href={project.open} className="block overflow-hidden rounded-[22px] border border-[#c3c8d1] bg-ink" tabIndex={-1} aria-hidden>
                <LoopVideo name={project.video} className="aspect-[16/10] w-full object-cover" />
              </a>
              <h3 className="mt-5 text-[28px] font-semibold tracking-[-0.03em]">{project.name}</h3>
              <p className="mt-1 max-w-[34rem]">{project.text}</p>
              <p className="mt-3 flex gap-6">
                <a href={project.open} className="text-link">
                  Open it<span className="sr-only">: {project.name}</span>
                </a>
                <a href={project.code} className="text-link">
                  Read the code<span className="sr-only">: {project.name}</span>
                </a>
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[clamp(6rem,16vh,11rem)]">
          <Stack />
        </div>

        <div className="mt-[clamp(5rem,13vh,9rem)] grid gap-x-12 gap-y-10 border-t-2 border-ink pt-10 lg:grid-cols-3">
          <div>
            <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">What you can give me first</h3>
            <p className="mt-3">
              Bookings and payments. Internal tools people really use. Databases that refuse bad data. Maps and live
              data. AI features that can&apos;t talk their way around the rules. I can take any of them from the first
              talk with a user to a live product.
            </p>
          </div>
          <div>
            <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">How I use AI</h3>
            <p className="mt-3">
              AI agents write much of my code. I decide what gets built, how it looks, where the rules live and when
              it&apos;s good enough to ship. I test it, and I answer for it when it breaks.
            </p>
          </div>
          <div>
            <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">What I want to get better at</h3>
            <p className="mt-3">
              I&apos;ve mostly worked alone. I want code review, people who know more than me and one product to go deep
              on. I&apos;m also taking the University of Helsinki&apos;s Full Stack Open course to fill the gaps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
