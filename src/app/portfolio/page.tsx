import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { PortfolioSection } from "@/sections/portfolio-section";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProjects } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore my curated collection of branding, motion design, and digital projects.",
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <PageWrapper>
      <div className="pt-32">
        <div className="container-custom">
          <Reveal>
            <SectionHeading
              label="Work"
              title="Creative Portfolio"
              description="A showcase of selected projects spanning brand identity, motion graphics, UI/UX, and more."
              align="center"
            />
          </Reveal>
        </div>
      </div>
      <PortfolioSection projects={projects} />
    </PageWrapper>
  );
}
