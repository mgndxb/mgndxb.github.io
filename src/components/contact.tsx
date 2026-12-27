import { site } from "@/content/site";

import { CopyEmailButton } from "./copy-email-button";

export function Contact() {
  return (
    <footer id="contact" className="relative bg-ink pt-[clamp(5rem,13vh,9rem)] pb-28 text-white lg:pb-10">
      <div className="gutter mx-auto max-w-[100rem]">
        <h2 className="display text-[clamp(2.7rem,8.4vw,9rem)] leading-[1.02]!">
          Hire me.
          <br />I can start now.
        </h2>
        <div className="mt-10 grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1fr_auto]">
          <p className="max-w-[36rem] text-[clamp(18px,1.6vw,23px)] leading-[1.4]">
            I&apos;m looking for a junior developer job in Helsinki or remote, in Finnish or English. Coded for Beauty
            stays a small side project. The part I love is building, and I want to do that all day with a team.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="pill border-white bg-white text-ink">
              Email me
            </a>
            <CopyEmailButton email={site.email} />
          </div>
        </div>
        <p className="mt-8 text-[clamp(18px,1.6vw,23px)] [overflow-wrap:anywhere]">{site.email}</p>

        <div className="mt-[clamp(4rem,10vh,7rem)] flex flex-wrap gap-x-8 gap-y-3 border-t border-white/25 pt-6 text-[16px]">
          <a href={site.cv.en} download="Magnus-Kaur-CV.pdf" className="text-link">
            Download CV
          </a>
          <a href={site.cv.fi} download="Magnus-Kaur-CV-suomi.pdf" lang="fi" className="text-link">
            Lataa CV suomeksi
          </a>
          <a href={site.github} className="text-link">
            GitHub
          </a>
          <a href={site.sourceRepo} className="text-link">
            This site&apos;s code
          </a>
          <p className="text-white/75 lg:ml-auto">
            No cookies. I get a small notice of each visit, with a rough city and the site that linked here.
          </p>
        </div>
      </div>
    </footer>
  );
}
