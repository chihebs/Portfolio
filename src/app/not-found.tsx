import Link from "next/link";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { GradientButton } from "@/components/ui/gradient-button";

export default function NotFound() {
  return (
    <PageWrapper showFooter={false}>
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-brand-purple/10 blur-3xl" />
        </div>

        <p className="gradient-text relative mb-4 text-8xl font-bold md:text-[12rem]">
          404
        </p>
        <h1 className="relative mb-4 text-3xl font-bold md:text-5xl">
          Page Not Found
        </h1>
        <p className="text-muted-foreground relative mb-10 max-w-md text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <GradientButton href="/">Back to Home</GradientButton>
        <Link
          href="/portfolio"
          className="text-muted-foreground relative mt-6 text-sm hover:text-white transition-colors"
        >
          Browse Portfolio →
        </Link>
      </div>
    </PageWrapper>
  );
}
