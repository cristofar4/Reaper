import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { SectionLabel } from "@/components/common/SectionLabel";
import { MagneticButton } from "@/components/common/MagneticButton";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-plasma/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-plasma/40 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <SectionLabel index="//" className="mb-8 justify-center">
          Join the Mission
        </SectionLabel>
        <AnimatedText
          text="The future of defense is being engineered now."
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl"
        />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            We&apos;re assembling the most ambitious team in aerospace and
            defense. If you want to build systems that matter, we want to meet
            you.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton>
              <Link
                href="/careers"
                className="group flex h-14 items-center gap-3 bg-plasma px-8 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:shadow-[0_0_40px_-4px_rgba(61,240,228,0.7)]"
              >
                View Open Roles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/contact"
                className="flex h-14 items-center gap-3 border border-white/15 bg-white/[0.02] px-8 font-mono text-xs uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:border-plasma/50 hover:text-plasma"
              >
                Talk to Reaper
              </Link>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
