"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { GALLERY } from "@/lib/data";
import { cn } from "@/lib/utils";

const SPAN: Record<string, string> = {
  tall: "row-span-2",
  wide: "md:col-span-2",
  normal: "",
};

export function GalleryMasonry() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % GALLERY.length)),
    [],
  );
  const prev = useCallback(
    () =>
      setOpen((i) =>
        i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length,
      ),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, next, prev]);

  const active = open !== null ? GALLERY[open] : null;

  return (
    <>
      <div className="grid auto-rows-[240px] grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {GALLERY.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
              delay: (i % 4) * 0.06,
            }}
            className={cn(
              "group relative overflow-hidden border border-white/10 bg-ink-900/40 text-left transition-colors duration-500 hover:border-plasma/40",
              SPAN[item.span],
            )}
          >
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br",
                item.gradient,
              )}
            />
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover opacity-60 mix-blend-luminosity transition-all duration-700 group-hover:scale-110 group-hover:opacity-90 group-hover:mix-blend-normal"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />

            {/* expand icon */}
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-ink/40 text-plasma opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
              <Plus className="h-4 w-4" />
            </span>

            <div className="absolute bottom-0 left-0 p-4">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.25em] text-plasma/80">
                {item.category}
              </p>
              <h3 className="mt-1 font-display text-base font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-xl md:p-12"
          >
            <button
              onClick={close}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-white/15 text-foreground transition-colors hover:border-plasma/50 hover:text-plasma"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/15 text-foreground transition-colors hover:border-plasma/50 hover:text-plasma md:left-8"
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/15 text-foreground transition-colors hover:border-plasma/50 hover:text-plasma md:right-8"
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-plasma-700/20 to-ink" />
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-plasma">
                    {active.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">
                    {active.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {String((open ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
