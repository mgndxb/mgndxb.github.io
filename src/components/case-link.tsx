/* eslint-disable @next/next/no-img-element -- static export serves these images as-is */
import Link from "next/link";
import { ViewTransition } from "react";

/**
 * The big way into a case study or a demo. The picture carries the same transition name as the one at the
 * top of the case study, so the browser grows it into place instead of cutting to a new page.
 */
export function CaseLink({
  href,
  title,
  image,
  alt,
  width,
  height,
  className,
  action = "Read the case study",
}: {
  href: string;
  title: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  action?: string;
}) {
  const picture = (
    <img
      src={image}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className="absolute top-6 left-6 h-full w-[108%] max-w-none rounded-tl-[18px] object-cover object-top-left transition-transform duration-700 ease-(--ease-out-expo) group-hover:-translate-x-3 group-hover:-translate-y-2 motion-reduce:transition-none lg:top-10 lg:left-4"
    />
  );
  // A page on this site grows out of its picture. Anything else is an ordinary link.
  const here = href.startsWith("/");
  const Box = here ? Link : "a";
  return (
    <Box
      href={href}
      className={`group grid overflow-hidden rounded-[28px] lg:min-h-[23rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] ${className}`}
    >
      <span className="flex flex-col justify-between gap-10 p-6 sm:p-9">
        <span className="max-w-[13ch] text-[clamp(2rem,3.9vw,4rem)] leading-[0.98] font-semibold tracking-[-0.05em]">{title}</span>
        <span className="flex items-center gap-4 text-[clamp(18px,1.5vw,22px)] font-semibold">
          <span
            aria-hidden
            className="grid size-14 place-items-center rounded-full bg-current transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2 motion-reduce:transition-none"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-(--panel)">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          {action}
        </span>
      </span>
      <span className="relative min-h-[15rem] overflow-hidden">
        {here ? (
          <ViewTransition name={`case-${href.slice(1)}`} share="morph" default="none">
            {picture}
          </ViewTransition>
        ) : (
          picture
        )}
      </span>
    </Box>
  );
}
