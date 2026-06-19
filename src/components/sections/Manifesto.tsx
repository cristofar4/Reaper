import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { Marquee } from "@/components/common/Marquee";
import { ScrollText } from "@/components/common/ScrollText";
import { PARTNERS } from "@/lib/data";

export function Manifesto() {
  return (
    <>
      {/* Partner marquee */}
      <div className="relative border-y border-white/10 bg-ink-900/50 py-8">
        <div className="mx-auto mb-6 max-w-[1440px] px-6">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground/60">
            Trusted across the defense &amp; space enterprise
          </p>
        </div>
        <Marquee items={PARTNERS} />
      </div>

      <Section className="py-28 md:py-40">
        <div className="mx-auto max-w-5xl">
          <SectionLabel index="//" className="mb-10 justify-center">
            Doctrine
          </SectionLabel>
          <ScrollText
            text="We believe the decisive edge of the next century belongs to those who can sense, decide, and act faster than the threat. Reaper builds the autonomous systems that close that loop — intelligent machines that operate at the edge of air, orbit, and reason, so that people stay further from harm."
            highlights={[
              "sense",
              "decide",
              "act",
              "autonomous",
              "intelligent",
              "edge",
            ]}
            className="text-center font-display text-3xl font-medium leading-[1.25] tracking-tight md:text-5xl md:leading-[1.2]"
          />
        </div>
      </Section>
    </>
  );
}
