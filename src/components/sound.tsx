"use client";

import { useEffect, useSyncExternalStore } from "react";

import { isFinePointer } from "@/lib/motion";
import { sound } from "@/lib/sound";

const INTERACTIVE = "a, button, select, summary, [role='tab']";

function useSoundEnabled() {
  return useSyncExternalStore(
    (onChange) => sound.subscribe(onChange),
    () => sound.enabled,
    () => false,
  );
}

export function SoundToggle() {
  const enabled = useSoundEnabled();

  return (
    <button
      type="button"
      data-sound-toggle
      aria-pressed={enabled}
      aria-label="Sound"
      onClick={() => sound.toggle()}
      className="grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-white/15"
    >
      <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
        {enabled ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
      </svg>
    </button>
  );
}

/**
 * Wires the page to the sound engine: hover ticks and press sounds on anything interactive,
 * quiet while the tab is hidden, and back on after the first click for someone who left it on.
 */
export function SoundEffects() {
  useEffect(() => {
    let hovered: Element | null = null;

    function onOver(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as Element | null)?.closest(INTERACTIVE) ?? null;
      if (target && target !== hovered) sound.tick();
      hovered = target;
    }

    function onDown(event: PointerEvent) {
      if ((event.target as Element | null)?.closest(INTERACTIVE)) sound.press();
    }

    function onVisibility() {
      sound.setVisible(document.visibilityState === "visible");
    }

    // Sound is on by default, but browsers need a gesture before audio can start, so the score
    // blooms in on the first click, tap or key press (unless that click is the toggle itself).
    // A finger that only scrolls isn't a gesture, so keep listening until a real one arrives.
    const gestures = ["pointerdown", "pointerup", "touchend", "keydown"] as const;
    function resume(event: Event) {
      if ((event.target as Element | null)?.closest("[data-sound-toggle]")) return;
      if (navigator.userActivation?.isActive === false) return;
      gestures.forEach((type) => window.removeEventListener(type, resume, true));
      if (sound.wanted) void sound.enable({ bloom: true });
    }

    if (isFinePointer()) window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (sound.wanted) gestures.forEach((type) => window.addEventListener(type, resume, true));

    return () => {
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      gestures.forEach((type) => window.removeEventListener(type, resume, true));
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return null;
}
