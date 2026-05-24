"use client";

import Link from "next/link";
import { ProjectImage } from "@/components/ui/project-image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { GradientButton } from "@/components/ui/gradient-button";
import type { Project } from "@/types/project";

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectModal({
  project,
  open,
  onOpenChange,
}: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl border-white/10 bg-bg-secondary p-0 overflow-hidden">
        {project.image && (
          <div className="relative aspect-video w-full">
            <ProjectImage
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="p-6">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              {project.category && (
                <Badge variant="secondary">{project.category}</Badge>
              )}
            </div>
            <DialogTitle className="text-2xl font-bold">
              {project.title}
            </DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            {project.description}
          </p>
          <div className="mt-6">
            <GradientButton href={`/portfolio/${project.id}`}>
              View Full Project
            </GradientButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
