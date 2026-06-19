"use client";

import { useRef, type ElementType } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

type AnimatedTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Stagger delay between words. */
  stagger?: number;
  /** Trigger on scroll into view (true) or on mount (false). */
  onScroll?: boolean;
  delay?: number;
};

/**
 * Splits text into words and reveals each with a masked upward slide,
 * driven by GSAP (+ ScrollTrigger when onScroll is true).
 */
export function AnimatedText({
  text,
  as: Tag = "h2",
  className,
  stagger = 0.06,
  onScroll = true,
  delay = 0,
}: AnimatedTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll<HTMLElement>(".word-inner");
      gsap.set(targets, { yPercent: 120 });

      const animate = () =>
        gsap.to(targets, {
          yPercent: 0,
          duration: 1,
          ease: "expo.out",
          stagger,
          delay,
        });

      if (onScroll) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: animate,
        });
      } else {
        animate();
      }
    }, ref);

    return () => ctx.revert();
  }, [text]);

  return (
    <Tag ref={ref} className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.06em" }}
        >
          <span className="word-inner inline-block will-change-transform">
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
