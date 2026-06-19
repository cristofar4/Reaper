import type { Metadata } from "next";
import { Mail, Phone, MapPin, Lock } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { Reveal } from "@/components/common/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Reaper Systems. Partnerships, procurement, press, and careers — start a secure conversation with the team building autonomous defense.",
};

const FACILITIES = [
  { city: "Mojave, CA", role: "Headquarters · Flight Test" },
  { city: "Long Beach, CA", role: "Orbital Systems" },
  { city: "Huntsville, AL", role: "Sensing & Signals" },
  { city: "Colorado Springs, CO", role: "Mission Operations" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        index="08"
        title="Open a secure channel."
        description="Whether you're a government partner, a prime contractor, or a future Reaper engineer — this is where the conversation begins."
        meta="RESPONSE WITHIN 48 HRS"
        className="min-h-[56vh]"
      />

      <Section className="py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <div>
            <SectionLabel index="01" className="mb-8">
              Transmit
            </SectionLabel>
            <ContactForm />
          </div>

          {/* Info */}
          <div className="space-y-10">
            <Reveal>
              <div className="glass relative overflow-hidden rounded-lg p-8">
                <div className="pointer-events-none absolute inset-0 bg-grid-sm opacity-30" />
                <div className="relative flex items-center gap-2 text-plasma">
                  <Lock className="h-4 w-4" />
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em]">
                    Direct Channels
                  </span>
                </div>
                <ul className="relative mt-6 space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-plasma">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-foreground transition-colors hover:text-plasma"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-plasma">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                        Secure Line
                      </p>
                      <span className="text-foreground">{SITE.phone}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-plasma">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                        Headquarters
                      </p>
                      <span className="text-foreground">{SITE.hq}</span>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <p className="hud-label mb-5">Facilities</p>
                <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/10 sm:grid-cols-2">
                  {FACILITIES.map((f) => (
                    <div key={f.city} className="bg-ink-900/40 p-5">
                      <p className="font-display text-base font-semibold tracking-tight">
                        {f.city}
                      </p>
                      <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground">
                        {f.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
