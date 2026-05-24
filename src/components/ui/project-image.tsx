import Image from "next/image";
import { cn } from "@/lib/utils";
import { normalizeImageUrl, canUseNextImage } from "@/lib/image-url";

interface ProjectImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ProjectImage({
  src,
  alt,
  fill = false,
  className,
  sizes,
  priority,
}: ProjectImageProps) {
  const normalized = normalizeImageUrl(src);

  if (!normalized) return null;

  const useNext = canUseNextImage(normalized);

  if (useNext) {
    return (
      <Image
        src={normalized}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={normalized}
        alt={alt}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
        loading={priority ? "eager" : "lazy"}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={normalized}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
    />
  );
}
