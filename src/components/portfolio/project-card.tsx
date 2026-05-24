"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProjectImage } from "@/components/ui/project-image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  project: Project;
  index?: number;
  onPreview?: (project: Project) => void;
}

export function ProjectCard({ project, index = 0, onPreview }: ProjectCardProps) {
  const router = useRouter();
  const heights = ["h-72", "h-80", "h-64", "h-96"];
  const heightClass = heights[index % heights.length];
  const projectHref = `/portfolio/${project.id}`;

  const openProject = () => router.push(projectHref);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group relative ${heightClass} break-inside-avoid`}
    >
      <div
        className="glass-card relative h-full cursor-pointer overflow-hidden"
        onClick={openProject}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProject();
          }
        }}
        role="link"
        tabIndex={0}
        aria-label={`Voir le projet ${project.title}`}
      >
        {project.image && (
          <ProjectImage
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {project.category && (
            <Badge
              variant="secondary"
              className="mb-3 w-fit border-white/10 bg-white/10 text-xs"
            >
              {project.category}
            </Badge>
          )}
          <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
          <p className="text-muted-foreground mb-4 line-clamp-2 text-sm">
            {project.description}
          </p>
          <div
            className="flex flex-wrap gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              href={projectHref}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-brand-purple"
            >
              Voir le projet <ArrowUpRight size={16} />
            </Link>
            {onPreview && (
              <button
                type="button"
                onClick={() => onPreview(project)}
                className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                Aperçu rapide
              </button>
            )}
          </div>
        </div>

        <div
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-all group-hover:bg-brand-purple"
          onClick={(e) => {
            e.stopPropagation();
            openProject();
          }}
        >
          <ArrowUpRight size={18} />
        </div>
      </div>
    </motion.article>
  );
}
