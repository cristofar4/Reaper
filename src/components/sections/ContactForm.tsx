"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const INTERESTS = [
  "Partnerships",
  "Procurement",
  "Press & Media",
  "Careers",
  "General Inquiry",
];

type Status = "idle" | "sending" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    interest: INTERESTS[0],
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, boolean> = {};
    if (!form.name.trim()) next.name = true;
    if (!form.email.trim() || !form.email.includes("@")) next.email = true;
    if (!form.message.trim()) next.message = true;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    // Simulated encrypted transmission.
    setTimeout(() => setStatus("sent"), 1800);
  };

  const inputClass = (field: string) =>
    cn(
      "w-full border-b bg-transparent px-0 py-3 font-sans text-base text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300 focus:outline-none",
      errors[field]
        ? "border-signal focus:border-signal"
        : "border-white/15 focus:border-plasma",
    );

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              className="flex h-16 w-16 items-center justify-center rounded-full border border-plasma/40 bg-plasma/10 text-plasma"
            >
              <Check className="h-8 w-8" />
            </motion.span>
            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
              Transmission received.
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your message has been securely logged. A member of the Reaper team
              will respond within two business days.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setForm({
                  name: "",
                  org: "",
                  email: "",
                  interest: INTERESTS[0],
                  message: "",
                });
              }}
              className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-plasma link-underline"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label className="hud-label mb-2 block">Full Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Jane Sterling"
                  className={inputClass("name")}
                />
              </div>
              <div>
                <label className="hud-label mb-2 block">Organization</label>
                <input
                  value={form.org}
                  onChange={(e) => update("org", e.target.value)}
                  placeholder="Agency / Company"
                  className={inputClass("org")}
                />
              </div>
            </div>

            <div>
              <label className="hud-label mb-2 block">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@organization.gov"
                className={inputClass("email")}
              />
            </div>

            <div>
              <label className="hud-label mb-3 block">Area of Interest</label>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((it) => (
                  <button
                    key={it}
                    type="button"
                    onClick={() => update("interest", it)}
                    className={cn(
                      "border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.15em] transition-all duration-300",
                      form.interest === it
                        ? "border-plasma/50 bg-plasma/10 text-plasma"
                        : "border-white/10 text-muted-foreground hover:border-white/20",
                    )}
                  >
                    {it}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="hud-label mb-2 block">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Tell us about your mission…"
                rows={4}
                className={cn(inputClass("message"), "resize-none")}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group flex h-14 w-full items-center justify-center gap-3 bg-plasma px-8 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:shadow-[0_0_40px_-4px_rgba(61,240,228,0.7)] disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Encrypting &amp; Transmitting…
                </>
              ) : (
                <>
                  Transmit Message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
