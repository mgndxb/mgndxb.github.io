"use client";

import { useEffect, useRef, useState } from "react";

import type { Loop } from "@/content/projects";
import { prefersReducedMotion } from "@/lib/motion";

/** A recorded loop. It only plays while it's on screen, and never for reduced motion. */
export function LoopVideo({ loop, className = "" }: { loop: Loop; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  // Even the poster waits until it's a screen or so away, so it never competes with the top of the page.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        approach.disconnect();
      },
      { rootMargin: "1200px" },
    );
    approach.observe(video);
    if (prefersReducedMotion()) return () => approach.disconnect();

    video.muted = true;
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.05 },
    );
    visible.observe(video);

    // A browser sometimes gives up on the very first frame. One more try, in the other format, is enough.
    const tryOther = () => {
      if (!video.error || video.dataset.retried) return;
      video.dataset.retried = "true";
      video.src = video.currentSrc.endsWith(".mp4") ? loop.webm : loop.mp4;
      if (video.getBoundingClientRect().top < innerHeight && video.getBoundingClientRect().bottom > 0) video.play().catch(() => undefined);
    };
    video.addEventListener("error", tryOther);
    return () => {
      approach.disconnect();
      visible.disconnect();
      video.removeEventListener("error", tryOther);
    };
  }, [loop]);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={near ? loop.poster : undefined} aria-hidden className={className}>
      <source src={loop.mp4} type="video/mp4" />
      <source src={loop.webm} type="video/webm" />
    </video>
  );
}
