"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { PROJECT_CATEGORIES } from "@/types/project";
import type { Project } from "@/types/project";
import { createProject, updateProject } from "@/app/actions/projects";
import {
  uploadProjectFile,
  MAX_IMAGE_SIZE,
  MAX_VIDEO_SIZE,
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_VIDEO_TYPES,
} from "@/lib/supabase/upload";

interface ProjectFormProps {
  project?: Project;
  onSuccess?: () => void;
}

export function ProjectForm({ project, onSuccess }: ProjectFormProps) {
  const [isPending, startTransition] = useTransition();
  const [category, setCategory] = useState(project?.category ?? "Branding");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.set("category", category);

    startTransition(async () => {
      try {
        setUploadProgress("");

        if (imageFile) {
          if (imageFile.size > MAX_IMAGE_SIZE) {
            throw new Error("Image trop lourde (max 10 Mo)");
          }
          if (!ACCEPTED_IMAGE_TYPES.includes(imageFile.type)) {
            throw new Error("Format image non supporté (jpg, png, webp)");
          }
          setUploadProgress("Upload de l'image…");
          const imageUrl = await uploadProjectFile(imageFile, "images");
          formData.set("image", imageUrl);
        } else if (!project?.image) {
          throw new Error("Ajoutez une photo pour le projet");
        } else {
          formData.set("image", project.image);
        }

        if (videoFile) {
          if (videoFile.size > MAX_VIDEO_SIZE) {
            throw new Error("Vidéo trop lourde (max 100 Mo)");
          }
          if (!ACCEPTED_VIDEO_TYPES.includes(videoFile.type)) {
            throw new Error("Format vidéo non supporté (mp4, webm, mov)");
          }
          setUploadProgress("Upload de la vidéo…");
          const videoUrl = await uploadProjectFile(videoFile, "videos");
          formData.set("video_url", videoUrl);
        } else if (project?.video_url) {
          formData.set("video_url", project.video_url);
        }

        setUploadProgress("Enregistrement…");

        if (project) {
          await updateProject(project.id, formData);
          toast.success("Projet mis à jour");
        } else {
          await createProject(formData);
          toast.success("Projet ajouté au portfolio");
          form.reset();
          setImageFile(null);
          setVideoFile(null);
        }
        onSuccess?.();
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Une erreur est survenue"
        );
      } finally {
        setUploadProgress("");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="title">Titre du projet</Label>
        <Input
          id="title"
          name="title"
          defaultValue={project?.title}
          required
          className="border-white/10 bg-white/5"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description ?? ""}
          rows={4}
          className="border-white/10 bg-white/5 resize-none"
        />
      </div>

      <FileUploadField
        label="Photo du projet *"
        type="image"
        accept="image/jpeg,image/png,image/webp,image/gif"
        currentUrl={project?.image}
        onFileSelect={setImageFile}
        hint="Depuis votre téléphone ou PC — JPG, PNG, WebP (max 10 Mo). Prendre une photo ou choisir dans la galerie."
      />

      <FileUploadField
        label="Vidéo du projet (optionnel)"
        type="video"
        accept="video/mp4,video/webm,video/quicktime"
        currentUrl={project?.video_url}
        onFileSelect={setVideoFile}
        hint="Fichier MP4, WebM ou MOV depuis votre appareil (max 100 Mo). Pas besoin de YouTube."
      />

      <div className="space-y-2">
        <Label>Catégorie</Label>
        <Select value={category} onValueChange={(v) => setCategory(v ?? "Branding")}>
          <SelectTrigger className="border-white/10 bg-white/5">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PROJECT_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-full bg-gradient-to-r from-brand-purple to-brand-blue"
      >
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {uploadProgress || "Enregistrement…"}
          </>
        ) : project ? (
          "Mettre à jour"
        ) : (
          "Publier le projet"
        )}
      </Button>
    </form>
  );
}
