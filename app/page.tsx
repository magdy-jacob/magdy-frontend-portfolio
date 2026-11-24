import Hero from "../components/home/Hero";
import Capabilities from "../components/home/Capabilities";
import FeaturedWorks from "../components/home/FeaturedWorks";
import Process from "../components/home/Process";
import TeamProject from "../components/home/TeamProject";
import FigmaSection from "../components/home/FigmaSection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Capabilities />
      <FeaturedWorks />
      <Process />
      <TeamProject />
      <FigmaSection />
    </div>
  );
}
