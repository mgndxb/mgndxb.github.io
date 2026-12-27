"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { gsap, motionState, prefersReducedMotion, ScrollTrigger } from "@/lib/motion";
import { sound } from "@/lib/sound";

/** Inertial scrolling, driven by GSAP's ticker so scroll and ScrollTrigger stay in the same frame. */
export function SmoothScroll() {
  useEffect(() => {
    // Fonts can still be swapping in after load, and they change heading heights.
    if (document.fonts && document.fonts.status !== "loaded") {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    motionState.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", () => sound.setMotion(lenis.velocity));

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      motionState.lenis = null;
    };
  }, []);

  return null;
}
