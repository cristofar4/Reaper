"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { ProjectCard } from "@/components/common/ProjectCard";
import { PROJECTS } from "@/lib/data";

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isDesktop) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getScroll = () => track.scrollWidth - window.innerWidth + 96;
      gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-ink-950 py-24 md:py-0"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative flex min-h-screen flex-col justify-center">
        {/* Header */}
        <div className="mx-auto mb-12 flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-end md:pt-12">
          <div>
            <SectionLabel index="02" className="mb-6">
              Programs
            </SectionLabel>
            <AnimatedText
              text="Systems in the field."
              className="font-display text-4xl font-bold tracking-tight md:text-6xl"
            />
          </div>
          <Link
            href="/projects"
            className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-plasma"
          >
            <span className="link-underline">All programs</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Track */}
        <div
          className={
            isDesktop
              ? "overflow-hidden"
              : "overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          <div
            ref={trackRef}
            className="flex gap-6 px-6 md:w-max md:pl-[max(1.5rem,calc((100vw-1440px)/2+1.5rem))]"
          >
            {PROJECTS.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                className="w-[82vw] shrink-0 sm:w-[60vw] md:w-[420px]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
