"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Film, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadFieldProps {
  label: string;
  accept: string;
  type: "image" | "video";
  currentUrl?: string | null;
  onFileSelect: (file: File | null) => void;
  hint?: string;
}

export function FileUploadField({
  label,
  accept,
  type,
  currentUrl,
  onFileSelect,
  hint,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onFileSelect(file);

    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    if (file) {
      setFileName(file.name);
      if (type === "image") {
        setPreview(URL.createObjectURL(file));
      } else {
        setPreview(null);
      }
    } else {
      setFileName(null);
      setPreview(null);
    }
  };

  const clear = () => {
    onFileSelect(null);
    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileName(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const displayUrl = preview ?? (type === "image" ? currentUrl : null);
  const Icon = type === "image" ? ImageIcon : Film;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>

      <div
        className={cn(
          "relative rounded-xl border border-dashed border-white/15 bg-white/5 p-4 transition-colors",
          "hover:border-brand-purple/40"
        )}
      >
        {displayUrl && type === "image" && (
          <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={displayUrl}
              alt="Aperçu"
              fill
              className="object-cover"
              unoptimized={displayUrl.startsWith("blob:")}
            />
          </div>
        )}

        {fileName && (
          <p className="text-muted-foreground mb-3 truncate text-sm">{fileName}</p>
        )}

        {!fileName && currentUrl && type === "video" && (
          <p className="text-muted-foreground mb-3 truncate text-xs">
            Vidéo actuelle : {currentUrl.split("/").pop()}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-purple/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-purple/30"
          >
            <Upload size={16} />
            {type === "image" ? "Choisir une photo" : "Choisir une vidéo"}
          </button>

          {(fileName || preview) && (
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-sm text-muted-foreground hover:text-white"
            >
              <X size={14} />
              Retirer
            </button>
          )}
        </div>

        <input
          title="Fichier"
          placeholder="Fichier"
          ref={inputRef}
          type="file"
          accept={accept}
          capture={type === "image" ? "environment" : undefined}
          className="hidden"
          onChange={handleChange}
        />

        <p className="text-muted-foreground mt-3 flex items-start gap-2 text-xs">
          <Icon size={14} className="mt-0.5 shrink-0" />
          {hint}
        </p>
      </div>
    </div>
  );
}
