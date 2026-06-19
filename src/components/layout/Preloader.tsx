"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

const BOOT_LINES = [
  "INITIALIZING REAPER CORE",
  "CALIBRATING SENSOR ARRAY",
  "SYNCING ORBITAL CONSTELLATION",
  "AUTONOMY STACK ONLINE",
];

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const obj = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.set(wordRef.current, { yPercent: 110 });
      const signalLoaded = () => {
        (window as unknown as { __reaperLoaded?: boolean }).__reaperLoaded =
          true;
        window.dispatchEvent(new Event("reaper:loaded"));
      };

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.to(wordRef.current, {
        yPercent: 0,
        duration: 0.9,
        ease: "expo.out",
      })
        .to(
          obj,
          {
            value: 100,
            duration: 1.7,
            ease: "power2.inOut",
            onUpdate: () => setCount(Math.round(obj.value)),
          },
          0.1,
        )
        .to(
          barRef.current,
          { scaleX: 1, duration: 1.7, ease: "power2.inOut" },
          0.1,
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 1.1,
            ease: "expo.inOut",
            onStart: signalLoaded,
          },
          "+=0.2",
        )
        .to(
          counterRef.current,
          { opacity: 0, duration: 0.4 },
          "<",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Rotate boot status lines.
  useEffect(() => {
    const idx = Math.min(BOOT_LINES.length - 1, Math.floor(count / 25));
    if (lineRef.current) lineRef.current.textContent = BOOT_LINES[idx];
  }, [count]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9000] flex flex-col items-center justify-center overflow-hidden bg-ink"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(61,240,228,0.1),transparent_60%)]" />

      <div className="relative overflow-hidden">
        <div
          ref={wordRef}
          className="font-display text-[18vw] font-bold leading-none tracking-tighter text-gradient-plasma md:text-[12vw]"
        >
          REAPER
        </div>
      </div>

      <div ref={counterRef} className="mt-10 w-[min(80vw,460px)]">
        <div className="mb-3 flex items-end justify-between font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span ref={lineRef}>INITIALIZING REAPER CORE</span>
          <span className="text-plasma">{count}%</span>
        </div>
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-plasma-700 via-plasma to-plasma-300"
          />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground/60">
        Reaper Systems · Defense Autonomy Division
      </div>
    </div>
  );
}
