import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Engine } from "@/components/engine";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero/hero";
import { Honest } from "@/components/honest";
import { Intro } from "@/components/intro";
import { Lab } from "@/components/lab";
import { Marquee } from "@/components/marquee";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Showroom } from "@/components/showroom/showroom";
import { SiteHeader } from "@/components/site-header";
import { Toolbox } from "@/components/toolbox";

export default function Home() {
  // The intro and smooth scrolling belong to full pages; the 404 loads plainly.
  return (
    <>
      <Intro />
      <SmoothScroll />
      <a href="#main" className="pill pill-solid sr-only fixed top-4 left-4 z-[300] focus:not-sr-only">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Showroom />
        <About />
        <Engine />
        <Marquee words={["Bookings", "Payments", "Databases", "Live maps", "AI"]} />
        <Lab />
        <Toolbox />
        <Honest />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
