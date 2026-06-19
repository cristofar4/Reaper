"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

/**
 * Reveals a paragraph word-by-word as the user scrolls through it,
 * brightening each word from dim to full (GSAP scrub). A signature
 * editorial effect used for the manifesto.
 */
export function ScrollText({
  text,
  className,
  highlights = [],
}: {
  text: string;
  className?: string;
  highlights?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const spans = el.querySelectorAll<HTMLElement>(".sw");
      gsap.to(spans, {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [text]);

  return (
    <p ref={ref} className={cn("text-pretty", className)}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,]/g, "");
        const isHighlight = highlights.includes(clean);
        return (
          <span
            key={i}
            className={cn(
              "sw inline-block opacity-20",
              isHighlight ? "text-plasma" : "text-foreground",
            )}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
