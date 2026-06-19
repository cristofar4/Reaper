"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export function RingProgress({
  value,
  size = 84,
  stroke = 4,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const target = circleRef.current;
      if (!target) return;
      gsap.set(target, { strokeDashoffset: circumference });
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(target, {
            strokeDashoffset: circumference * (1 - value / 100),
            duration: 1.6,
            ease: "power2.out",
          });
          gsap.to(obj, {
            v: value,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              if (numRef.current)
                numRef.current.textContent = `${Math.round(obj.v)}`;
            },
          });
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [value]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        ref={ref}
        width={size}
        height={size}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#3DF0E4"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-lg font-bold text-foreground">
          <span ref={numRef}>0</span>
          <span className="text-plasma">%</span>
        </span>
        {label && (
          <span className="font-mono text-[0.5rem] uppercase tracking-[0.15em] text-muted-foreground">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
