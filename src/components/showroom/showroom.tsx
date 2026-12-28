"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";

import { showroom, type ShowroomProject } from "@/content/projects";
import { gsap, motionState, ScrollTrigger, useGSAP } from "@/lib/motion";
import { sound } from "@/lib/sound";

import { LoopVideo } from "../loop-video";
import { Magnetic } from "../motion/magnetic";
import { BrowserFrame, PagePicture, PhoneFrame } from "./devices";

const VOID = "#060607";

/**
 * The room's clock on large screens, in scroll steps. Each project stands still for `HOLD`
 * while its real page scrolls inside the browser window, then the room slides to the next one.
 */
const HOLD = 0.8;
const SLIDE = 1;
const STEP = HOLD + SLIDE;
const LENGTH = STEP * (showroom.length - 1) + HOLD;

/** Every product as a full-screen scene, lit in its own brand colour. */
export function Showroom() {
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const goTo = useRef<(index: number) => void>(() => {});

  useGSAP(
    () => {
      const section = root.current!;
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", section);
      const tabs = gsap.utils.toArray<HTMLElement>("[data-tab]", section);
      const fills = gsap.utils.toArray<HTMLElement>("[data-tab-fill]", section);
      let current = -1;

      // Scenes on the track sit off to the side, where native lazy loading starts too late.
      ScrollTrigger.create({
        trigger: section,
        start: () => `top bottom+=${window.innerHeight * 0.5}`,
        once: true,
        onEnter: () => section.querySelectorAll("img").forEach((img) => (img.loading = "eager")),
      });

      function light(index: number) {
        if (index === current) return;
        current = index;
        const bg = index < 0 ? VOID : showroom[index].theme.bg;
        gsap.to(section, { backgroundColor: bg, duration: 1.1, ease: "power2.out", overwrite: "auto" });
        tabs.forEach((tab, i) => (tab.dataset.on = String(i === index)));
        if (index >= 0) sound.chime(index);
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          // matchMedia only runs when a listed condition matches, so phones need their own entry.
          // rem, like Tailwind's lg breakpoint, so the CSS layout and this code always agree.
          desktop: "(width >= 64rem)",
          mobile: "(width < 64rem)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, reduce } = context.conditions as { desktop: boolean; reduce: boolean };
          // Every breakpoint change starts fresh, so the first scene in view always gets its light.
          current = -1;

          if (desktop && !reduce) {
            const room = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: pinRef.current,
                start: "top top",
                end: () => `+=${window.innerHeight * 0.9 * LENGTH}`,
                pin: true,
                refreshPriority: 1,
                scrub: 0.7,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onLeave: () => light(-1),
                onEnterBack: () => light(panels.length - 1),
              },
              onUpdate: () => {
                const time = room.time();
                light(gsap.utils.clamp(0, panels.length - 1, Math.round((time - HOLD / 2) / STEP)));
                fills.forEach((fill, i) => {
                  gsap.set(fill, { scaleX: gsap.utils.clamp(0, 1, (time - i * STEP + SLIDE / 2) / STEP) });
                });
              },
            });

            panels.forEach((panel, index) => {
              const arrive = index * STEP - SLIDE;
              const still = index * STEP;
              const leave = still + HOLD;
              const first = index === 0;
              const last = index === panels.length - 1;
              const device = panel.querySelector("[data-device]");
              const phone = panel.querySelector("[data-phone]");

              if (!first) {
                room.to(trackRef.current, { x: () => -index * window.innerWidth, duration: SLIDE, ease: "sine.inOut" }, arrive);
                room.fromTo(device, { rotateY: -30, rotateX: 7, xPercent: 22, scale: 0.86 }, { rotateY: -9, rotateX: 2, xPercent: 0, scale: 1, duration: SLIDE, ease: "sine.out" }, arrive);
                room.fromTo(phone, { yPercent: 34, rotate: -7 }, { yPercent: 0, rotate: -2, duration: SLIDE, ease: "sine.out" }, arrive);
                room.fromTo(
                  panel.querySelectorAll("[data-copy] > *"),
                  { x: 150, opacity: 0 },
                  { x: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" },
                  still - 0.62,
                );
              } else {
                gsap.set(device, { rotateY: -9, rotateX: 2 });
                gsap.set(phone, { rotate: -2 });
              }

              // Standing still: the real page scrolls in its window, and the devices barely turn.
              const img = panel.querySelector<HTMLElement>("[data-scroll-img]");
              const viewport = panel.querySelector<HTMLElement>("[data-viewport]")!;
              if (img) {
                room.fromTo(img, { y: 0 }, { y: () => -(img.offsetHeight - viewport.offsetHeight), duration: HOLD + (last ? 0 : 0.35), ease: "sine.inOut" }, still + 0.02);
              }
              room.to(device, { rotateY: -3, duration: HOLD }, still);
              room.to(phone, { yPercent: -5, duration: HOLD }, still);

              if (!last) {
                room.to(device, { rotateY: 16, xPercent: -12, scale: 0.94, duration: SLIDE, ease: "sine.in" }, leave);
                room.to(phone, { yPercent: -22, rotate: 3, duration: SLIDE, ease: "sine.in" }, leave);
              }
              room.fromTo(panel.querySelector("[data-ghost]"), { xPercent: 14 }, { xPercent: -20, duration: STEP + SLIDE }, arrive);
            });

            // The first scene rises out of the dark while the name blows apart above it.
            gsap.fromTo(
              panels[0].querySelector("[data-enter]"),
              { y: 170, rotateX: 26, scale: 0.88 },
              { y: 0, rotateX: 0, scale: 1, ease: "power1.out", scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: 0.5 } },
            );
            ScrollTrigger.create({
              trigger: section,
              start: "top 62%",
              onEnter: () => light(0),
              onLeaveBack: () => light(-1),
            });

            const st = room.scrollTrigger!;
            const place = (index: number) => st.start + ((st.end - st.start) * (index * STEP + 0.04)) / LENGTH;
            goTo.current = (index) => {
              if (motionState.lenis) motionState.lenis.scrollTo(place(index), { duration: 1.6 });
              else window.scrollTo({ top: place(index) });
            };

            // Keyboard users tabbing into a scene that is off to the side get taken to it.
            const track = trackRef.current!;
            const onFocus = (event: FocusEvent) => {
              // The browser may also scroll the clipped container sideways to reveal focus; undo that.
              pinRef.current!.scrollLeft = 0;
              const index = panels.findIndex((panel) => panel.contains(event.target as Node));
              if (index >= 0 && index !== current) window.scrollTo({ top: place(index) });
            };
            track.addEventListener("focusin", onFocus);

            // The devices lean toward the pointer, on top of the scroll-driven rotation.
            const cleanups = panels.map((panel) => {
              const tilt = panel.querySelector<HTMLElement>("[data-tilt]")!;
              const rotateX = gsap.quickTo(tilt, "rotateX", { duration: 0.9, ease: "power3" });
              const rotateY = gsap.quickTo(tilt, "rotateY", { duration: 0.9, ease: "power3" });
              const onMove = (event: PointerEvent) => {
                const rect = panel.getBoundingClientRect();
                rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 9);
                rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * 7);
              };
              const onLeave = () => {
                rotateX(0);
                rotateY(0);
              };
              panel.addEventListener("pointermove", onMove);
              panel.addEventListener("pointerleave", onLeave);
              return () => {
                panel.removeEventListener("pointermove", onMove);
                panel.removeEventListener("pointerleave", onLeave);
              };
            });

            // Pins re-created after a breakpoint change land at the end of ScrollTrigger's list;
            // sorting puts them back in page order so everything below accounts for them.
            ScrollTrigger.sort();

            return () => {
              track.removeEventListener("focusin", onFocus);
              cleanups.forEach((cleanup) => cleanup());
            };
          }

          // Stacked scenes on smaller screens (and for reduced motion).
          panels.forEach((panel, index) => {
            ScrollTrigger.create({
              trigger: panel,
              start: "top 55%",
              end: "bottom 55%",
              onToggle: (self) => self.isActive && light(index),
              onLeaveBack: () => index === 0 && light(-1),
              onLeave: () => index === panels.length - 1 && light(-1),
            });
            if (reduce) return;

            const img = panel.querySelector<HTMLElement>("[data-scroll-img]");
            const viewport = panel.querySelector<HTMLElement>("[data-viewport]")!;
            const frame = panel.querySelector<HTMLElement>("[data-tilt]")!;
            if (img) {
              gsap.to(img, {
                y: () => -(img.offsetHeight - viewport.offsetHeight) * 0.8,
                ease: "none",
                // It holds the top of the page until the window is well on screen.
                scrollTrigger: { trigger: frame, start: "center 58%", end: "bottom top", scrub: true, invalidateOnRefresh: true },
              });
            }
            gsap.fromTo(
              panel.querySelector("[data-device]"),
              { rotateX: 16, y: 60, scale: 0.93 },
              { rotateX: 0, y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "center 62%", scrub: true } },
            );
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative" style={{ backgroundColor: VOID }}>
      <h2 id="work-title" className="sr-only">
        Work
      </h2>
      <div ref={pinRef} className="relative motion-safe:lg:h-screen motion-safe:lg:overflow-clip">
        <div ref={trackRef} className="flex flex-col motion-safe:lg:h-full motion-safe:lg:w-max motion-safe:lg:flex-row">
          {showroom.map((project) => (
            <Scene key={project.slug} project={project} />
          ))}
        </div>

        {/* Where you are in the room, and a way to jump. */}
        <ol className="gutter absolute inset-x-0 bottom-0 hidden grid-cols-4 gap-5 pb-6 motion-safe:lg:grid">
          {showroom.map((project, index) => (
            <li key={project.slug}>
              <button
                type="button"
                data-tab
                data-on={index === 0}
                onClick={() => goTo.current(index)}
                className="group/tab block w-full py-2 text-left text-[15px] text-bone/55 transition-colors duration-300 hover:text-bone data-[on=true]:text-bone"
              >
                <span className="relative mb-3 block h-[2px] overflow-hidden rounded-full bg-white/15">
                  <span data-tab-fill className="absolute inset-0 origin-left scale-x-0 bg-bone" />
                </span>
                {project.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Scene({ project }: { project: ShowroomProject }) {
  const external = project.url.startsWith("http");
  const { screen, backdrop, theme } = project;

  return (
    <article
      data-panel
      aria-labelledby={`${project.slug}-title`}
      className="relative flex w-full shrink-0 items-center overflow-hidden motion-safe:lg:h-full motion-safe:lg:w-screen"
      style={{ "--accent": theme.accent } as CSSProperties}
    >
      {backdrop ? (
        <div aria-hidden className="absolute inset-0">
          <LoopVideo loop={backdrop} className="h-full w-full object-cover object-[70%_50%]" />
          <div className="absolute inset-0 bg-linear-to-r from-[#070a14] from-4% via-[#070a14]/62 via-38% to-[#070a14]/0 max-lg:bg-linear-to-b max-lg:from-[#070a14]/88 max-lg:via-[#070a14]/70 max-lg:to-[#070a14]/92" />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-[#070a14]/90 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-[#070a14] to-transparent lg:hidden" />
        </div>
      ) : (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-[-6%] size-[min(120vw,1250px)] -translate-y-1/2 rounded-full opacity-30"
            style={{ background: `radial-gradient(closest-side, ${theme.accent} 0%, color-mix(in oklab, ${theme.accent} 32%, transparent) 42%, transparent 100%)` }}
          />
          <span
            data-ghost
            aria-hidden
            className="display pointer-events-none absolute bottom-[-0.1em] left-0 text-[24vw] whitespace-nowrap text-white/[0.035] select-none max-lg:hidden"
          >
            {project.name}
          </span>
        </>
      )}

      <div className="gutter relative grid w-full grid-cols-1 gap-x-10 gap-y-8 py-20 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-center lg:gap-y-0 motion-safe:lg:py-0 motion-safe:lg:pb-10 motion-safe:short:pb-16">
        <div data-copy className="lg:col-span-5 lg:self-end lg:pr-6">
          <h3
            id={`${project.slug}-title`}
            className="display text-[clamp(2.3rem,10.4vw,3.4rem)] font-bold text-balance lg:text-[clamp(2.7rem,min(5vw,9.4vh),5.6rem)]"
          >
            {project.name}
          </h3>
          <p className="mt-5 max-w-[38ch] text-[clamp(1.08rem,1.35vw,1.3rem)] leading-[1.5] text-bone/90 lg:mt-6">{project.tagline}</p>
        </div>

        <div className="relative [perspective:1800px] lg:col-span-7 lg:row-span-2 lg:self-center">
          <div data-enter className="[transform-style:preserve-3d]">
            <div data-tilt className="[transform-style:preserve-3d]">
              <div data-device className="relative [transform-style:preserve-3d]">
                <a
                  href={project.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  tabIndex={-1}
                  aria-hidden
                  data-cursor="Open it"
                  className="block"
                >
                  <BrowserFrame url={project.urlLabel}>
                    {"picture" in screen ? (
                      <PagePicture src={screen.picture} height={screen.height} />
                    ) : (
                      <LoopVideo loop={screen.loop} className="absolute inset-0 h-full w-full object-cover" />
                    )}
                  </BrowserFrame>
                </a>
                <div
                  data-phone
                  className="absolute -bottom-[9%] left-[4%] w-[25%] min-w-[92px] [transform:translateZ(90px)] lg:-left-[3%] lg:w-[23%]"
                >
                  <PhoneFrame src={project.phone} alt={`${project.name} on a phone`} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-copy className="max-lg:mt-10 lg:col-span-5 lg:self-start lg:pr-14">
          <ul className="space-y-2 lg:mt-6">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3 text-[16px] text-bone/72">
                <span aria-hidden className="mt-[0.62em] size-1.5 shrink-0 rounded-full" style={{ background: theme.accent }} />
                {point}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5 short:hidden" aria-label="Built with">
            {project.stack.map((tool) => (
              <li key={tool} className="chip">
                {tool}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 short:mt-5 short:gap-y-2">
            <Magnetic>
              <a
                href={project.url}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="pill pill-solid"
                style={{ "--pill-fill": theme.accent } as CSSProperties}
              >
                {project.action}
              </a>
            </Magnetic>
            {project.extra &&
              (project.extra.href.startsWith("/") ? (
                <Link href={project.extra.href} className="link text-[16px]">
                  {project.extra.label}
                </Link>
              ) : (
                <a href={project.extra.href} target="_blank" rel="noreferrer" className="link text-[16px]">
                  {project.extra.label}
                </a>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
}
