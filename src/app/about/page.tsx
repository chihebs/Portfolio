import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { AboutSection } from "@/sections/about-section";
import { ServicesSection } from "@/sections/services-section";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about my creative journey, skills, and design philosophy.",
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-8">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              label="About"
              title="The Creative Mind"
              description="Passionate about pushing the boundaries of visual storytelling and brand experiences."
            />
          </Reveal>
        </div>
      </div>
      <AboutSection />
      <ServicesSection />
    </PageWrapper>
  );
}
