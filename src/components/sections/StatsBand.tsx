import { Section } from "@/components/common/Section";
import { StatCounter } from "@/components/common/StatCounter";
import { Reveal } from "@/components/common/Reveal";
import { STATS } from "@/lib/data";

export function StatsBand() {
  return (
    <Section className="py-20" containerClassName="">
      <div className="relative overflow-hidden border border-white/10 bg-ink-900/40">
        <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-plasma/50 to-transparent" />
        <div className="relative grid grid-cols-2 gap-px md:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.05}
              className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center"
            >
              <StatCounter
                value={s.value}
                suffix={s.suffix}
                prefix={s.prefix}
                decimals={s.decimals}
                className="font-display text-4xl font-bold text-gradient-plasma md:text-5xl"
              />
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                {s.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
