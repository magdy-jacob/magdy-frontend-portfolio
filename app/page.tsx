import ScrollExpand from "../components/3d/ScrollExpand";
import Marquee3D from "../components/3d/Marquee3D";
import Hero from "../components/home/Hero";
import LogoLoop from "../components/3d/LogoLoop";
import Capabilities from "../components/home/Capabilities";
import FeaturedWorks from "../components/home/FeaturedWorks";
import Process from "../components/home/Process";
import TeamProject from "../components/home/TeamProject";
import FigmaSection from "../components/home/FigmaSection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <ScrollExpand />
      <Marquee3D />
      <Hero />
      <LogoLoop />
      <Capabilities />
      <FeaturedWorks />
      <Process />
      <TeamProject />
      <FigmaSection />
    </div>
  );
}
