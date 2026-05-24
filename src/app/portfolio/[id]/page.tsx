import type { Metadata } from "next";
import Link from "next/link";
import { ProjectImage } from "@/components/ui/project-image";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Badge } from "@/components/ui/badge";
import { GradientButton } from "@/components/ui/gradient-button";
import { ProjectVideo } from "@/components/portfolio/project-video";
import { getProjectById, getProjects } from "@/lib/supabase/server";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description ?? undefined,
    openGraph: {
      title: project.title,
      description: project.description ?? undefined,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  const embedUrl = project.video_url;

  return (
    <PageWrapper>
      <article className="pt-28 pb-20">
        <div className="container-custom">
          <Link
            href="/portfolio"
            className="mb-8 inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Portfolio
          </Link>

          {project.category && (
            <Badge className="mb-4" variant="secondary">
              {project.category}
            </Badge>
          )}

          <h1 className="font-heading mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          <p className="text-muted-foreground mb-12 max-w-3xl text-lg leading-relaxed">
            {project.description}
          </p>

          {project.image && (
            <div className="glass-card relative mb-12 aspect-video overflow-hidden">
              <ProjectImage
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          )}

          {embedUrl && <ProjectVideo url={embedUrl} title={project.title} />}

          <div className="flex gap-4">
            <GradientButton href="/contact">Start a Project</GradientButton>
            <GradientButton href="/portfolio" variant="outline">
              <ExternalLink size={16} />
              More Projects
            </GradientButton>
          </div>
        </div>
      </article>
    </PageWrapper>
  );
}
