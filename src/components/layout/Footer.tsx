"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { Logo } from "@/components/common/Logo";

const SOCIALS = [
  { label: "X / Twitter", href: SITE.social.x },
  { label: "LinkedIn", href: SITE.social.linkedin },
  { label: "GitHub", href: SITE.social.github },
  { label: "YouTube", href: SITE.social.youtube },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-white/10 bg-ink-900">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      {/* CTA band */}
      <div className="relative mx-auto max-w-[1440px] px-6 py-24">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-20 lg:flex-row lg:items-end">
          <div>
            <p className="hud-label mb-5">// Begin Transmission</p>
            <h2 className="max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-tight text-balance md:text-7xl">
              Let&apos;s engineer
              <br />
              <span className="text-gradient-plasma">what comes next.</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="group flex items-center gap-4 whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em] text-plasma"
          >
            <span className="link-underline">Start a mission</span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-plasma/40 transition-all duration-300 group-hover:bg-plasma group-hover:text-ink">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </div>

        {/* Columns */}
        <div className="relative grid grid-cols-2 gap-10 pt-16 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 text-plasma">
              <Logo />
              <span className="font-display text-xl font-bold tracking-[0.25em] text-foreground">
                REAPER
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.description}
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
              {SITE.hq}
            </p>
          </div>

          <div>
            <h3 className="hud-label mb-5">Navigate</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-plasma"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="hud-label mb-5">Connect</h3>
            <ul className="space-y-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-plasma"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="hud-label mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-plasma"
                >
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.phone}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-6 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground/60 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE.fullName}. All systems reserved.
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-plasma" />
            All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
