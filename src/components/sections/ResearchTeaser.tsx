import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { RESEARCH_AREAS } from "@/lib/data";

export function ResearchTeaser() {
  return (
    <Section className="py-28 md:py-40">
      <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="04" className="mb-6">
            Frontier Research
          </SectionLabel>
          <AnimatedText
            text="Inventing what doesn't exist yet."
            className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <Link
          href="/research"
          className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-plasma"
        >
          <span className="link-underline">Research lab</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {RESEARCH_AREAS.map((r, i) => (
          <Reveal key={r.id} delay={(i % 3) * 0.08}>
            <div className="group relative h-full overflow-hidden border border-white/10 bg-ink-900/40 p-7 transition-colors duration-500 hover:border-plasma/30">
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-plasma/5 blur-2xl transition-opacity duration-500 group-hover:bg-plasma/10" />
              <div className="relative flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center border border-white/10 text-plasma transition-colors group-hover:border-plasma/40">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {r.horizon}
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight">
                {r.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                {r.description}
              </p>
              <div className="relative mt-6">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-foreground">
                  <span>Maturity</span>
                  <span className="text-plasma">{r.progress}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-plasma-700 to-plasma"
                    style={{ width: `${r.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
