import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { Timeline } from "@/components/sections/Timeline";
import { StatsBand } from "@/components/sections/StatsBand";
import { CTASection } from "@/components/sections/CTASection";
import { VALUES, LEADERSHIP } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Reaper engineers the autonomous aerospace and defense systems that secure the next century. Learn about our mission, trajectory, and the team behind it.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Reaper"
        index="02"
        title="We build the machines that keep people safe."
        description="Reaper is an autonomous aerospace and defense company engineering the intelligent systems that operate at the edge of air, orbit, and reason — so that the people who depend on them never have to."
        meta="EST. 2019 · MOJAVE, CA"
      />

      {/* Story */}
      <Section className="py-24 md:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionLabel index="01" className="mb-6">
              Our Thesis
            </SectionLabel>
            <AnimatedText
              text="Autonomy will define the next century of defense."
              className="font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl"
            />
          </div>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
            <Reveal>
              <p>
                We started Reaper with a single conviction: the decisive
                advantage of the coming decades belongs to whoever can sense,
                decide, and act faster than the threat — and do it without
                putting people in harm&apos;s way.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                That meant building across the entire stack. Airframes and
                propulsion. Sensors and silicon. Satellites and the software
                that ties them together. We are vertically integrated not for
                its own sake, but because autonomy only works when every layer
                is designed to trust the next.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="border-l-2 border-plasma/50 pl-5 text-foreground">
                Today, {SITE.fullName} fields autonomous systems across air,
                ground, and orbit for {23} allied nations — engineered by{" "}
                {1400}+ people who believe technology should defend the things
                worth protecting.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex items-center gap-4 pt-2">
                <div className="font-display text-2xl font-bold text-gradient-plasma">
                  Dr. Elara Voss
                </div>
                <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                  Founder &amp; CEO
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Timeline />

      {/* Values */}
      <Section className="py-24 md:py-32">
        <div className="mb-16 max-w-2xl">
          <SectionLabel index="03" className="mb-6">
            Operating Principles
          </SectionLabel>
          <AnimatedText
            text="What we will not compromise."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <StaggerGroup className="grid gap-px overflow-hidden border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <StaggerItem
              key={v.title}
              className="group relative bg-ink-900/40 p-8 transition-colors duration-500 hover:bg-plasma/[0.04]"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-white/10 text-plasma transition-colors group-hover:border-plasma/40">
                <Icon name={v.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {v.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Leadership */}
      <Section className="py-24 md:py-32">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel index="04" className="mb-6">
              Command
            </SectionLabel>
            <AnimatedText
              text="The people steering Reaper."
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Veterans of DARPA, national space programs, and frontier robotics —
            united by a single mission.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.08}>
              <div className="group relative overflow-hidden border border-white/10 bg-ink-900/40 p-7 transition-colors duration-500 hover:border-plasma/30">
                <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-30" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-plasma/30 bg-gradient-to-br from-plasma/15 to-transparent font-display text-2xl font-bold text-plasma">
                  {l.initials}
                </div>
                <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight">
                  {l.name}
                </h3>
                <p className="relative mt-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-plasma">
                  {l.role}
                </p>
                <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
                  {l.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <StatsBand />
      <CTASection />
    </>
  );
}
