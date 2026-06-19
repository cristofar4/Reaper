import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { Section } from "@/components/common/Section";
import { GalleryMasonry } from "@/components/sections/GalleryMasonry";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual record of Reaper — flight tests, orbital assembly, sensor labs, and the systems operating at the edge of air and space.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        index="06"
        title="The edge, in frame."
        description="A glimpse inside Reaper — from autonomous flight tests over the Mojave to constellation assembly and the labs where the future is built."
        meta="CLASSIFIED ITEMS REDACTED"
      />

      <Section className="py-12 md:py-16">
        <GalleryMasonry />
      </Section>

      <CTASection />
    </>
  );
}
