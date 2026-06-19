"use client";

import { motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Blade-wipe overlay that sweeps away to reveal the new page */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-0 z-[200] origin-top bg-gradient-to-b from-plasma-700 to-ink"
      />
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.06 }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-0 z-[199] origin-top bg-ink"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
      >
        {children}
      </motion.div>
    </>
  );
}
