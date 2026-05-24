import { isDirectVideoFile, isEmbeddableVideo, normalizeVideoEmbedUrl } from "@/lib/video-url";

interface ProjectVideoProps {
  url: string;
  title: string;
}

export function ProjectVideo({ url, title }: ProjectVideoProps) {
  if (isDirectVideoFile(url)) {
    return (
      <div className="glass-card mb-12 aspect-video overflow-hidden">
        <video
          src={url}
          controls
          playsInline
          className="h-full w-full bg-black object-contain"
          preload="metadata"
        >
          Votre navigateur ne supporte pas la lecture vidéo.
        </video>
      </div>
    );
  }

  const embedUrl = normalizeVideoEmbedUrl(url);

  if (embedUrl && isEmbeddableVideo(url)) {
    return (
      <div className="glass-card mb-12 aspect-video overflow-hidden">
        <iframe
          src={embedUrl}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return null;
}
