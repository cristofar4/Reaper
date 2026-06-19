import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { SectionLabel } from "@/components/common/SectionLabel";
import { AnimatedText } from "@/components/common/AnimatedText";
import { Reveal } from "@/components/common/Reveal";
import { TechShowcase } from "@/components/sections/TechShowcase";
import { CTASection } from "@/components/sections/CTASection";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "The Reaper technology stack — from neuromorphic edge AI and coherent sensor fusion to REAPER OS, hybrid-electric propulsion, and adaptive metamaterials.",
};

const ARCHITECTURE = [
  {
    id: "edge",
    label: "Edge & Hardware",
    title: "Sense at the source.",
    description:
      "Radiation-hardened compute, multispectral sensors, and adaptive aerostructures form the physical foundation of every Reaper platform.",
    modules: [
      { name: "Neuromorphic Compute Node", spec: "80 TOPS / W" },
      { name: "Multispectral Sensor Skin", spec: "8-band fusion" },
      { name: "Adaptive Metamaterial Surface", spec: "−40 dB RCS" },
      { name: "Hybrid-Electric Powerplant", spec: "Mach 6 class" },
    ],
  },
  {
    id: "core",
    label: "Autonomy Core",
    title: "Decide at machine speed.",
    description:
      "REAPER OS unifies perception, planning, and control into a deterministic, certifiable core that runs identically on every platform.",
    modules: [
      { name: "Coherent Fusion Engine", spec: "12k tracks/s" },
      { name: "Behavior & Planning Kernel", spec: "<10 ms loop" },
      { name: "Runtime Assurance Monitor", spec: "Formally verified" },
      { name: "On-Device Foundation Model", spec: "Offline inference" },
    ],
  },
  {
    id: "mission",
    label: "Mission & C2",
    title: "Act as one.",
    description:
      "ORACLE orchestrates fleets across domains, turning thousands of feeds into ranked, explainable courses of action under human command.",
    modules: [
      { name: "Multi-Domain C2 Mesh", spec: "5 domains" },
      { name: "Resilient Comms Fabric", spec: "100 Gb/s optical" },
      { name: "Decision Support Engine", spec: "<40 ms" },
      { name: "Swarm Coordination Layer", spec: "200+ agents" },
    ],
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologies"
        index="03"
        title="One stack. Air, ground, and orbit."
        description="Reaper is vertically integrated by design. We engineer the silicon, the sensors, the airframes, and the autonomy software — then fuse them into systems that operate as a single intelligent organism."
        meta="6 CORE PLATFORMS"
      />

      <Section className="pb-0 pt-8 md:pt-12" full>
        <div className="mx-auto mb-4 max-w-[1440px] px-6">
          <SectionLabel index="01" className="mb-6">
            Core Platforms
          </SectionLabel>
          <AnimatedText
            text="The technologies behind the edge."
            className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>
        <TechShowcase />
      </Section>

      {/* Architecture explorer */}
      <Section className="py-28 md:py-36">
        <div className="mb-12 max-w-2xl">
          <SectionLabel index="02" className="mb-6">
            System Architecture
          </SectionLabel>
          <AnimatedText
            text="Four layers, fully integrated."
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          />
        </div>

        <Tabs defaultValue="edge">
          <TabsList>
            {ARCHITECTURE.map((a) => (
              <TabsTrigger key={a.id} value={a.id}>
                {a.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {ARCHITECTURE.map((a) => (
            <TabsContent key={a.id} value={a.id}>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                    {a.title}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                    {a.description}
                  </p>
                </div>
                <div className="grid gap-px overflow-hidden border border-white/10 sm:grid-cols-2">
                  {a.modules.map((m) => (
                    <div
                      key={m.name}
                      className="group bg-ink-900/40 p-6 transition-colors hover:bg-plasma/[0.04]"
                    >
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-plasma">
                        {m.spec}
                      </p>
                      <p className="mt-3 font-display text-lg font-medium tracking-tight">
                        {m.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      {/* Spec strip */}
      <Section className="py-16">
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 md:grid-cols-4">
            {[
              { v: "<10 ms", l: "Control loop" },
              { v: "100 Gb/s", l: "Optical mesh" },
              { v: "80 TOPS/W", l: "Edge inference" },
              { v: "−40 dB", l: "Signature reduction" },
            ].map((s) => (
              <div
                key={s.l}
                className="bg-ink-900/40 px-6 py-10 text-center"
              >
                <div className="font-display text-3xl font-bold text-gradient-plasma md:text-4xl">
                  {s.v}
                </div>
                <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <CTASection />
    </>
  );
}
