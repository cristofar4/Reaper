import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Capabilities } from "@/components/sections/Capabilities";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { StatsBand } from "@/components/sections/StatsBand";
import { TechHighlight } from "@/components/sections/TechHighlight";
import { ResearchTeaser } from "@/components/sections/ResearchTeaser";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Capabilities />
      <FeaturedProjects />
      <StatsBand />
      <TechHighlight />
      <ResearchTeaser />
      <CTASection />
    </>
  );
}
