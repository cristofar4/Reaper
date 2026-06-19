import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { CTASection } from "@/components/sections/CTASection";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Reaper's programs — autonomous stealth aircraft, ISR satellite constellations, AI command meshes, counter-UAS grids, and more.",
};

export default function ProjectsPage() {
  const featured = PROJECTS[0];

  return (
    <>
      <PageHero
        eyebrow="Programs"
        index="05"
        title="Systems engineered for the real world."
        description="Not concepts. Not slideware. These are the programs Reaper has flown, launched, and fielded — operating across air, ground, and orbit today."
        meta={`${PROJECTS.length} PROGRAMS`}
      />

      {/* Featured */}
      <Section className="py-16 md:py-24">
        <SectionLabel index="01" className="mb-8">
          Featured Program
        </SectionLabel>
        <Reveal y={40}>
          <div className="group relative grid overflow-hidden border border-white/10 lg:grid-cols-2">
            <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-plasma-700/30 to-ink" />
              <Image
                src={featured.image}
                alt={featured.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-70 mix-blend-luminosity transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>

            <div className="relative flex flex-col justify-center bg-ink-900/40 p-8 md:p-14">
              <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-30" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 border border-amber-glow/40 bg-amber-glow/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-amber-glow">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {featured.status}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {featured.year} · {featured.category}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-6xl font-bold tracking-tight md:text-7xl">
                  {featured.codename}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-plasma">
                  {featured.name}
                </p>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                  {featured.stats.map((s) => (
                    <div key={s.label}>
                      <div className="font-display text-2xl font-bold text-gradient-plasma">
                        {s.value}
                      </div>
                      <div className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-foreground">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* All programs grid */}
      <Section className="py-16 md:py-24">
        <div className="mb-12">
          <SectionLabel index="02" className="mb-6">
            All Programs
          </SectionLabel>
          <AnimatedText
            text="The full portfolio."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <ProjectsGrid />
      </Section>

      <CTASection />
    </>
  );
}
