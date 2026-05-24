import { PageWrapper } from "@/components/layout/page-wrapper";
import { HeroSection } from "@/sections/hero-section";
import { AboutSection } from "@/sections/about-section";
import { ServicesSection } from "@/sections/services-section";
import { PortfolioSection } from "@/sections/portfolio-section";
import { TestimonialsSection } from "@/sections/testimonials-section";
import { ContactSection } from "@/sections/contact-section";
import { getProjects } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <PageWrapper>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection projects={projects} />
      <TestimonialsSection />
      <ContactSection />
    </PageWrapper>
  );
}
