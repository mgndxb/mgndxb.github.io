import { Contact } from "@/components/contact";
import { MoreWork } from "@/components/more-work";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Nav } from "@/components/nav";
import { Opening } from "@/components/opening";
import { Story } from "@/components/story";
import { CodedForBeauty } from "@/components/worlds/coded-for-beauty";
import { Favesday, FavesdayCaseLink } from "@/components/worlds/favesday";
import { Vikailmoitus } from "@/components/worlds/vikailmoitus";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <a href="#work" className="pill pill-solid sr-only fixed top-4 left-4 z-[300] focus:not-sr-only">
        Skip to the work
      </a>
      <Nav home />
      <main>
        <Opening />
        <div id="work">
          <CodedForBeauty />
          <Favesday />
          <FavesdayCaseLink />
          <Vikailmoitus />
        </div>
        <MoreWork />
        <Story />
      </main>
      <Contact />
    </>
  );
}
