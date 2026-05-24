"use client";

import { useState, useTransition } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { ProjectImage } from "@/components/ui/project-image";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/types/project";
import { ProjectForm } from "@/components/admin/project-form";
import { deleteProject } from "@/app/actions/projects";

interface ProjectListProps {
  projects: Project[];
}

export function ProjectList({ projects }: ProjectListProps) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        await deleteProject(id);
        toast.success("Projet supprimé");
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to delete project"
        );
      }
    });
  };

  if (projects.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center">
        Aucun projet. Utilisez le formulaire à gauche pour ajouter votre premier
        travail.
      </p>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="glass-card flex items-center gap-4 p-4"
          >
            {project.image && (
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                <ProjectImage
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold">{project.title}</h3>
              {project.category && (
                <Badge variant="secondary" className="mt-1 text-xs">
                  {project.category}
                </Badge>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setEditing(project)}
              >
                <Pencil size={16} />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-red-400 transition-colors hover:bg-white/5 hover:text-red-300 disabled:opacity-50"
                  disabled={isPending}
                >
                  <Trash2 size={16} />
                </AlertDialogTrigger>
                <AlertDialogContent className="border-white/10 bg-bg-secondary">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Project</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete &quot;{project.title}
                      &quot;? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleDelete(project.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!editing} onOpenChange={() => setEditing(null)}>
        <DialogContent className="max-w-lg border-white/10 bg-bg-secondary">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
          </DialogHeader>
          {editing && (
            <ProjectForm
              project={editing}
              onSuccess={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
