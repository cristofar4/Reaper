import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { RingProgress } from "@/components/common/RingProgress";
import { CTASection } from "@/components/sections/CTASection";
import { RESEARCH_AREAS, PUBLICATIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Reaper's research lab advances swarm intelligence, hypersonics, quantum sensing, neuromorphic compute, trustworthy autonomy, and space domain awareness.",
};

const HORIZONS = ["Near-term", "Mid-term", "Long-term"] as const;

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research Lab"
        index="04"
        title="Inventing the technology that doesn't exist yet."
        description="Reaper Research is where frontier science becomes deployable capability. We pursue the hard problems — autonomy, hypersonics, quantum, and trust — that will define the next era of defense."
        meta="6 ACTIVE PROGRAMS"
      />

      {/* Horizons */}
      <Section className="py-24 md:py-32">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel index="01" className="mb-6">
              Research Horizons
            </SectionLabel>
            <AnimatedText
              text="From near-term wins to long-shot breakthroughs."
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            We balance a portfolio across three time horizons — shipping today
            while investing in the science of tomorrow.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {HORIZONS.map((horizon, hi) => (
            <div key={horizon} className="space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-plasma">
                  H{hi + 1}
                </span>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-foreground">
                  {horizon}
                </span>
              </div>
              {RESEARCH_AREAS.filter((r) => r.horizon === horizon).map(
                (r, i) => (
                  <Reveal key={r.id} delay={i * 0.08}>
                    <div className="group relative overflow-hidden border border-white/10 bg-ink-900/40 p-6 transition-colors duration-500 hover:border-plasma/30">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-plasma/5 blur-2xl" />
                      <div className="relative flex items-start justify-between gap-4">
                        <span className="flex h-11 w-11 items-center justify-center border border-white/10 text-plasma transition-colors group-hover:border-plasma/40">
                          <Icon name={r.icon} className="h-5 w-5" />
                        </span>
                        <RingProgress value={r.progress} size={68} />
                      </div>
                      <h3 className="relative mt-5 font-display text-xl font-semibold tracking-tight">
                        {r.title}
                      </h3>
                      <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                        {r.description}
                      </p>
                    </div>
                  </Reveal>
                ),
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Publications */}
      <Section className="py-24 md:py-32">
        <div className="mb-12 max-w-2xl">
          <SectionLabel index="02" className="mb-6">
            Selected Publications
          </SectionLabel>
          <AnimatedText
            text="Peer-reviewed and field-proven."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>

        <div className="border-t border-white/10">
          {PUBLICATIONS.map((p, i) => (
            <Reveal key={p.title}>
              <a
                href="#"
                className="group grid grid-cols-[auto_1fr] items-center gap-6 border-b border-white/10 py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-[auto_1fr_auto_auto]"
              >
                <span className="font-mono text-xs text-plasma/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-medium leading-snug tracking-tight transition-colors group-hover:text-plasma md:text-xl">
                  {p.title}
                </h3>
                <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground md:block">
                  {p.venue}
                </span>
                <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.15em] text-plasma md:block">
                  {p.year}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
