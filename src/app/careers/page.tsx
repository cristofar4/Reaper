import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/common/Reveal";
import { Icon } from "@/components/common/Icon";
import { RolesList } from "@/components/sections/RolesList";
import { CTASection } from "@/components/sections/CTASection";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PERKS, FAQS, ROLES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Reaper. Build autonomous aerospace and defense systems alongside the best engineers and scientists in the field. Open roles across our teams.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        index="07"
        title="Build the systems that defend what matters."
        description="We're assembling the most ambitious team in aerospace and defense. If you want your work to fly, orbit, and operate in the real world — start here."
        meta={`${ROLES.length} OPEN ROLES`}
      />

      {/* Why Reaper */}
      <Section className="py-24 md:py-32">
        <div className="mb-16 max-w-2xl">
          <SectionLabel index="01" className="mb-6">
            Why Reaper
          </SectionLabel>
          <AnimatedText
            text="Work that matters, with people who set the bar."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <StaggerGroup className="grid gap-px overflow-hidden border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((p) => (
            <StaggerItem
              key={p.title}
              className="group relative bg-ink-900/40 p-8 transition-colors duration-500 hover:bg-plasma/[0.04]"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-white/10 text-plasma transition-colors group-hover:border-plasma/40">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Open roles */}
      <Section className="py-24 md:py-32">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02" className="mb-6">
              Open Positions
            </SectionLabel>
            <AnimatedText
              text="Find your mission."
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Don&apos;t see the right role? We&apos;re always looking for
            exceptional people.{" "}
            <a href="/contact" className="text-plasma link-underline">
              Reach out directly.
            </a>
          </p>
        </div>
        <RolesList />
      </Section>

      {/* FAQ */}
      <Section className="py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionLabel index="03" className="mb-6">
              FAQ
            </SectionLabel>
            <AnimatedText
              text="Questions, answered."
              className="font-display text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Everything you need to know about joining Reaper. Still curious?
                Our recruiting team is one message away.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible defaultValue="item-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>
                    <p className="max-w-xl text-sm leading-relaxed">{f.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
