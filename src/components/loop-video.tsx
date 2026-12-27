"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

/** A recorded loop of the real app. It only plays while on screen, and never for reduced motion. */
export function LoopVideo({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || prefersReducedMotion()) return;
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={`/work/${name}-poster.webp`} aria-hidden className={className}>
      <source src={`/work/${name}.webm`} type="video/webm" />
      <source src={`/work/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
