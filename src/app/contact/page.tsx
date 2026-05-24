import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { ContactSection } from "@/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss your next creative project.",
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <div className="pt-20" />
      <ContactSection />
    </PageWrapper>
  );
}
