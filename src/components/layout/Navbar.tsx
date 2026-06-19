"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { Logo } from "@/components/common/Logo";
import { MagneticButton } from "@/components/common/MagneticButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the body when the mobile menu is open.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled
            ? "border-b border-white/10 bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6">
          <Link
            href="/"
            className="group flex items-center gap-3"
            data-cursor
          >
            <span className="text-plasma transition-transform duration-500 group-hover:rotate-180">
              <Logo />
            </span>
            <span className="font-display text-xl font-bold tracking-[0.25em] text-foreground">
              REAPER
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.slice(0, 7).map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "link-underline group relative flex items-center gap-1.5 text-sm transition-colors duration-300",
                      active
                        ? "text-plasma"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span className="font-mono text-[0.6rem] text-plasma/50">
                      {link.index}
                    </span>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <MagneticButton className="hidden md:inline-block">
              <Link
                href="/contact"
                className="group flex h-10 items-center gap-2 border border-plasma/40 bg-plasma/5 px-5 font-mono text-xs uppercase tracking-[0.2em] text-plasma transition-all duration-300 hover:bg-plasma hover:text-ink"
              >
                Request Access
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </MagneticButton>

            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.02] text-foreground transition-colors hover:border-plasma/40 hover:text-plasma lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-center bg-ink/95 px-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
            <ul className="relative space-y-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{
                    delay: 0.15 + i * 0.05,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-1"
                  >
                    <span className="font-mono text-xs text-plasma/50">
                      {link.index}
                    </span>
                    <span
                      className={cn(
                        "font-display text-4xl font-semibold tracking-tight transition-colors duration-300 sm:text-5xl",
                        pathname === link.href
                          ? "text-plasma"
                          : "text-foreground/80 group-hover:text-plasma",
                      )}
                    >
                      {link.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-12 flex flex-col gap-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span>{SITE.email}</span>
              <span>{SITE.hq}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
