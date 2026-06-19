"use client";

import { useEffect, useState } from "react";

const LOG_LINES = [
  "AUTONOMY CORE ......... NOMINAL",
  "SENSOR FUSION ......... 12,408 trk",
  "LINK MESH ............. ENCRYPTED",
  "ORBITAL UPLINK ........ LOCKED",
  "THREAT ENGINE ......... 0 CRITICAL",
  "POWER BUDGET .......... 94.2%",
  "NAV (GPS-DENIED) ...... CONVERGED",
];

const METERS = [
  { label: "Compute", value: 82 },
  { label: "Bandwidth", value: 67 },
  { label: "Confidence", value: 96 },
];

export function TelemetryConsole() {
  const [logIndex, setLogIndex] = useState(3);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setLogIndex((i) => (i + 1) % LOG_LINES.length);
      setTick((t) => t + 1);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass relative overflow-hidden rounded-lg p-6">
      <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-30" />

      {/* Header */}
      <div className="relative mb-6 flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse-glow rounded-full bg-plasma" />
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-foreground">
            REAPER OS // CORE
          </span>
        </div>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
          LIVE
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-6">
        {/* Radar */}
        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[180px]">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              {[30, 60, 90].map((r) => (
                <circle
                  key={r}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="none"
                  stroke="rgba(61,240,228,0.18)"
                  strokeWidth="1"
                />
              ))}
              <line x1="100" y1="10" x2="100" y2="190" stroke="rgba(61,240,228,0.12)" />
              <line x1="10" y1="100" x2="190" y2="100" stroke="rgba(61,240,228,0.12)" />
              {/* blips */}
              <circle cx="135" cy="72" r="2.5" fill="#3DF0E4" className="animate-pulse-glow" />
              <circle cx="78" cy="130" r="2" fill="#FF4D4D" className="animate-pulse-glow" />
              <circle cx="120" cy="125" r="2" fill="#3DF0E4" />
            </svg>
            {/* sweep */}
            <div
              className="absolute inset-0 animate-spin-slow rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(61,240,228,0.25) 35deg, transparent 60deg)",
                animationDuration: "4s",
              }}
            />
          </div>
          <p className="mt-2 text-center font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
            Sector Scan · 360°
          </p>
        </div>

        {/* Meters + log */}
        <div className="flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {METERS.map((m) => (
              <div key={m.label}>
                <div className="mb-1 flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.15em] text-muted-foreground">
                  <span>{m.label}</span>
                  <span className="text-plasma">{m.value}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-plasma-700 to-plasma transition-all duration-1000"
                    style={{ width: `${m.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Log ticker */}
      <div className="relative mt-6 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.15em]">
          <span className="text-plasma">›</span>
          <span key={tick} className="animate-[pulse-glow_1.8s_ease-in-out] text-muted-foreground">
            {LOG_LINES[logIndex]}
          </span>
        </div>
      </div>
    </div>
  );
}
