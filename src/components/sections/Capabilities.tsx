"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Icon } from "@/components/common/Icon";
import { DOMAINS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Capabilities() {
  const [active, setActive] = useState(0);
  const domain = DOMAINS[active];

  return (
    <Section id="capabilities" className="py-28 md:py-40">
      <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel index="01" className="mb-6">
            Capabilities
          </SectionLabel>
          <AnimatedText
            text="Seven domains. One autonomous edge."
            className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          From airframe to orbit to algorithm, Reaper engineers across the full
          stack of modern defense technology — vertically integrated by design.
        </p>
      </div>

      <div className="grid gap-px overflow-hidden border border-white/10 lg:grid-cols-[1fr_1.1fr]">
        {/* Selector list */}
        <ul className="bg-ink-900/40">
          {DOMAINS.map((d, i) => (
            <li key={d.id}>
              <button
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "group flex w-full items-center gap-5 border-b border-white/5 px-6 py-5 text-left transition-colors duration-300 last:border-b-0",
                  active === i
                    ? "bg-plasma/[0.06]"
                    : "hover:bg-white/[0.02]",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs transition-colors",
                    active === i ? "text-plasma" : "text-muted-foreground/50",
                  )}
                >
                  {d.index}
                </span>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-300",
                    active === i
                      ? "border-plasma/40 bg-plasma/10 text-plasma"
                      : "border-white/10 text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  <Icon name={d.icon} className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span
                    className={cn(
                      "block font-display text-lg font-semibold transition-colors",
                      active === i ? "text-foreground" : "text-foreground/70",
                    )}
                  >
                    {d.title}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {d.subtitle}
                  </span>
                </span>
                <ArrowUpRight
                  className={cn(
                    "h-4 w-4 transition-all duration-300",
                    active === i
                      ? "translate-x-0 text-plasma opacity-100"
                      : "-translate-x-2 opacity-0",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Detail panel */}
        <div className="relative min-h-[420px] overflow-hidden bg-ink-900/20 p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-40" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-plasma/10 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center border border-plasma/30 bg-plasma/10 text-plasma">
                  <Icon name={domain.icon} className="h-8 w-8" />
                </span>
                <span className="font-mono text-7xl font-bold text-white/[0.04]">
                  {domain.index}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                {domain.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-plasma">
                {domain.subtitle}
              </p>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                {domain.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {domain.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/technologies"
          className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-plasma"
        >
          <span className="link-underline">Explore the full stack</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </Section>
  );
}
