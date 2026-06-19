"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { TIMELINE } from "@/lib/data";

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 82%", once: true },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <Section className="py-28 md:py-36">
      <div className="mb-16">
        <SectionLabel index="02" className="mb-6">
          Trajectory
        </SectionLabel>
        <AnimatedText
          text="From a hangar to the high frontier."
          className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
        />
      </div>

      <div ref={ref} className="relative ml-2 md:ml-0">
        {/* track */}
        <div className="absolute left-[7px] top-2 h-full w-px bg-white/10 md:left-1/2" />
        <div
          ref={lineRef}
          className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-plasma to-plasma-700 md:left-1/2"
        />

        <div className="space-y-12">
          {TIMELINE.map((m, i) => (
            <div
              key={m.year}
              className={`tl-item relative pl-10 md:grid md:grid-cols-2 md:gap-12 md:pl-0 ${
                i % 2 === 0 ? "" : "md:[direction:rtl]"
              }`}
            >
              {/* node */}
              <span className="absolute left-0 top-1.5 z-10 flex h-3.5 w-3.5 items-center justify-center md:left-1/2 md:-translate-x-1/2">
                <span className="h-3.5 w-3.5 rounded-full border border-plasma bg-ink" />
                <span className="absolute h-3.5 w-3.5 animate-ping rounded-full bg-plasma/40" />
              </span>

              <div
                className={`[direction:ltr] ${
                  i % 2 === 0
                    ? "md:pr-12 md:text-right"
                    : "md:col-start-2 md:pl-12"
                }`}
              >
                <span className="font-display text-3xl font-bold text-gradient-plasma">
                  {m.year}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
