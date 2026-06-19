"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { TelemetryConsole } from "@/components/common/TelemetryConsole";

const FEATURES = [
  "Deterministic real-time control loop under 10 ms",
  "Multi-agent planning across air, ground, and orbit",
  "Runtime assurance with auditable decision logic",
  "Over-the-air mission updates, even under jamming",
];

export function TechHighlight() {
  return (
    <Section className="py-28 md:py-40">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Text */}
        <div>
          <SectionLabel index="03" className="mb-6">
            Flagship Platform
          </SectionLabel>
          <AnimatedText
            text="REAPER OS — the operating system for autonomy."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              One stack runs every machine we build — from a stealth UCAV to a
              logistics robot to an entire satellite constellation. REAPER OS
              fuses perception, planning, and control into a single, certifiable
              core that operates at machine speed and earns human trust.
            </p>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f} delay={0.15 + i * 0.07}>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-plasma/40 bg-plasma/10 text-plasma">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-foreground/90">{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.4}>
            <Link
              href="/technologies"
              className="group mt-10 inline-flex items-center gap-3 border border-plasma/40 bg-plasma/5 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-plasma transition-all duration-300 hover:bg-plasma hover:text-ink"
            >
              Inside the platform
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Console */}
        <Reveal delay={0.15} y={40}>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-xl bg-plasma/5 blur-2xl" />
            <div className="relative animate-float">
              <TelemetryConsole />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
