"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReaperLoaded } from "@/hooks/useReaperLoaded";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { MagneticButton } from "@/components/common/MagneticButton";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { HeroFallback } from "@/components/three/HeroFallback";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

const HERO_STATS = [
  { value: "47", label: "Patents Filed" },
  { value: "12", label: "Active Programs" },
  { value: "99.99%", label: "System Uptime" },
  { value: "6", label: "Orbital Assets" },
];

export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const loaded = useReaperLoaded();
  const webgl = useWebGLSupport();

  useIsomorphicLayoutEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
      });

      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8 })
        .from(
          ".hero-line-inner",
          { yPercent: 120, duration: 1.1, stagger: 0.12 },
          "-=0.4",
        )
        .from(
          ".hero-sub",
          { y: 24, opacity: 0, duration: 0.9 },
          "-=0.6",
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 },
          "-=0.5",
        )
        .from(
          ".hero-stat",
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 },
          "-=0.6",
        )
        .from(".hero-cue", { opacity: 0, duration: 0.6 }, "-=0.3");

      // Parallax the content out as we scroll past the hero.
      gsap.to(contentRef.current, {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [loaded]);

  return (
    <section
      ref={root}
      className="relative flex h-[100svh] min-h-[720px] w-full items-center justify-center overflow-hidden"
    >
      {/* 3D scene — degrades gracefully to a CSS fallback without WebGL */}
      <div className="absolute inset-0 z-0">
        {webgl === true ? (
          <ErrorBoundary fallback={<HeroFallback />}>
            <HeroScene />
          </ErrorBoundary>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* Legibility gradients */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink/60 via-transparent to-ink" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,transparent,rgba(6,7,10,0.55))]" />

      {/* HUD corner details */}
      <div className="pointer-events-none absolute inset-6 z-[2] hidden md:block">
        <div className="absolute left-0 top-0 h-6 w-6 border-l border-t border-plasma/40" />
        <div className="absolute right-0 top-0 h-6 w-6 border-r border-t border-plasma/40" />
        <div className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-plasma/40" />
        <div className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-plasma/40" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-plasma/50">
          34.5° N · 117.9° W · MOJAVE
        </div>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 text-center"
      >
        <p className="hero-eyebrow hud-label mb-8">
          // Autonomous Aerospace &amp; Defense
        </p>

        <h1 className="font-display text-[13vw] font-bold leading-[0.86] tracking-[-0.03em] sm:text-[12vw] lg:text-[9.5rem]">
          <span className="block overflow-hidden">
            <span className="hero-line-inner block">Beyond</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block text-gradient-plasma">
              the horizon
            </span>
          </span>
        </h1>

        <p className="hero-sub mt-8 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
          Reaper engineers intelligent aircraft, orbital constellations, and
          autonomous defense systems that operate at the very edge of human
          reach.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <MagneticButton className="hero-cta">
            <Link
              href="/technologies"
              className="group flex h-14 items-center gap-3 bg-plasma px-8 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:shadow-[0_0_40px_-4px_rgba(61,240,228,0.7)]"
            >
              Explore Technologies
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </MagneticButton>
          <MagneticButton className="hero-cta">
            <Link
              href="/projects"
              className="group flex h-14 items-center gap-3 border border-white/15 bg-white/[0.02] px-8 font-mono text-xs uppercase tracking-[0.2em] text-foreground backdrop-blur transition-all duration-300 hover:border-plasma/50 hover:text-plasma"
            >
              <Play className="h-3.5 w-3.5" />
              View Programs
            </Link>
          </MagneticButton>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur md:grid-cols-4">
          {HERO_STATS.map((s) => (
            <div
              key={s.label}
              className="hero-stat flex flex-col items-center gap-1 bg-ink/40 px-4 py-5"
            >
              <span className="font-display text-2xl font-bold text-plasma md:text-3xl">
                {s.value}
              </span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-cue absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-plasma" />
      </div>
    </section>
  );
}
