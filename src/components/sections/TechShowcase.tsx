"use client";

import { Reveal } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { TECHNOLOGIES } from "@/lib/data";
import { cn } from "@/lib/utils";

function TechVisual({
  icon,
  metric,
}: {
  icon: Parameters<typeof Icon>[0]["name"];
  metric: { value: string; label: string };
}) {
  return (
    <div className="glass relative aspect-[4/3] w-full overflow-hidden rounded-lg">
      <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-plasma/10 blur-3xl" />

      {/* concentric HUD rings */}
      <svg
        viewBox="0 0 200 200"
        className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2"
      >
        {[40, 65, 90].map((r, i) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="rgba(61,240,228,0.2)"
            strokeWidth="1"
            strokeDasharray={i === 1 ? "4 6" : undefined}
          />
        ))}
      </svg>
      <div
        className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, rgba(61,240,228,0.18) 40deg, transparent 80deg)",
        }}
      />

      {/* center icon */}
      <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-plasma/30 bg-ink/60 text-plasma backdrop-blur">
        <Icon name={icon} className="h-9 w-9" />
      </div>

      {/* metric */}
      <div className="absolute bottom-5 left-5">
        <div className="font-display text-3xl font-bold text-gradient-plasma">
          {metric.value}
        </div>
        <div className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
          {metric.label}
        </div>
      </div>

      {/* corner ticks */}
      <div className="absolute left-3 top-3 h-4 w-4 border-l border-t border-plasma/40" />
      <div className="absolute right-3 top-3 h-4 w-4 border-r border-t border-plasma/40" />
      <div className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-plasma/40" />
    </div>
  );
}

export function TechShowcase() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-24 px-6 py-8 md:space-y-32">
      {TECHNOLOGIES.map((t, i) => {
        const flip = i % 2 === 1;
        return (
          <div
            key={t.id}
            className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
          >
            <Reveal
              y={40}
              className={cn(flip && "lg:order-2")}
            >
              <TechVisual icon={t.icon} metric={t.metric} />
            </Reveal>

            <div className={cn(flip && "lg:order-1")}>
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-plasma/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-plasma">
                    {t.category}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
                  {t.name}
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                  {t.description}
                </p>
              </Reveal>
              <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {t.capabilities.map((c, j) => (
                  <Reveal key={c} delay={0.15 + j * 0.05}>
                    <div className="flex items-center gap-3 border border-white/10 bg-white/[0.02] px-4 py-3">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-plasma" />
                      <span className="text-sm text-foreground/90">{c}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
