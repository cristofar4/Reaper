"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ROLES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function RolesList() {
  const teams = useMemo(
    () => ["All", ...Array.from(new Set(ROLES.map((r) => r.team)))],
    [],
  );
  const [team, setTeam] = useState("All");

  const visible = useMemo(
    () => (team === "All" ? ROLES : ROLES.filter((r) => r.team === team)),
    [team],
  );

  return (
    <div>
      {/* Team filter */}
      <div className="mb-10 flex flex-wrap gap-2">
        {teams.map((t) => (
          <button
            key={t}
            onClick={() => setTeam(t)}
            className={cn(
              "border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] transition-all duration-300",
              team === t
                ? "border-plasma/50 bg-plasma/10 text-plasma"
                : "border-white/10 text-muted-foreground hover:border-white/20 hover:text-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="border-t border-white/10">
        <AnimatePresence mode="popLayout">
          {visible.map((r) => (
            <motion.a
              key={r.title}
              href="/contact"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 items-center gap-2 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.02] md:grid-cols-[1fr_auto_auto_auto] md:gap-8"
            >
              <h3 className="font-display text-xl font-medium tracking-tight transition-colors group-hover:text-plasma md:text-2xl">
                {r.title}
              </h3>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-plasma">
                {r.team}
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {r.location}
              </span>
              <span className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-muted-foreground transition-colors group-hover:text-plasma">
                {r.type}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
