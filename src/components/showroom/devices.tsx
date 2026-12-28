/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import type { ReactNode } from "react";

/** A browser window. What it shows goes inside `data-viewport`. */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="browser">
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.06] bg-[#141417] px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto flex h-6 min-w-0 items-center rounded-md bg-white/[0.06] px-3 text-[12px] text-ash">
          <span className="truncate">{url}</span>
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      <div data-viewport className="relative aspect-[16/10] overflow-hidden bg-black">
        {children}
      </div>
    </div>
  );
}

/**
 * A tall picture of a real page, scrolled inside its window by GSAP (`data-scroll-img`).
 * Images start lazy; the showroom switches them to eager shortly before they come into view.
 */
export function PagePicture({ src, height }: { src: string; height: number }) {
  return (
    <img
      data-scroll-img
      src={src}
      srcSet={`${src.replace(/\.webp$/, "-640.webp")} 640w, ${src} 1440w`}
      sizes="(min-width: 1024px) 58vw, 92vw"
      width={1440}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-x-0 top-0 h-auto w-full will-change-transform"
    />
  );
}

export function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-body">
        <div className="phone-screen">
          <img
            src={src}
            width={400}
            height={866}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
