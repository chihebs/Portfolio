import { BackgroundEffects } from "@/components/effects/background-effects";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

interface PageWrapperProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

export function PageWrapper({ children, showFooter = true }: PageWrapperProps) {
  return (
    <div className="noise-overlay relative min-h-screen">
      <BackgroundEffects />
      <Navbar />
      <main className="relative z-10">{children}</main>
      {showFooter && <Footer />}
    </div>
  );
}
