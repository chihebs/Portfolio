/** Convert YouTube watch links to embed URLs for iframes */
export function normalizeVideoEmbedUrl(url: string | null): string | null {
  if (!url?.trim()) return null;

  try {
    const parsed = new URL(url.trim());

    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.toString();
      }
      const id = parsed.searchParams.get("v");
      if (id) {
        return `https://www.youtube.com/embed/${id}`;
      }
      const shortsMatch = parsed.pathname.match(/\/shorts\/([^/?]+)/);
      if (shortsMatch) {
        return `https://www.youtube.com/embed/${shortsMatch[1]}`;
      }
    }

    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.replace("/", "");
      if (id) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }

    if (parsed.hostname.includes("vimeo.com")) {
      const vimeoId = parsed.pathname.split("/").filter(Boolean).pop();
      if (vimeoId && !parsed.pathname.includes("/video/")) {
        return `https://player.vimeo.com/video/${vimeoId}`;
      }
      if (parsed.pathname.includes("/video/")) {
        return `https://player.vimeo.com/video/${vimeoId}`;
      }
    }

    return url.trim();
  } catch {
    return null;
  }
}

/** Direct video file (Supabase storage, mp4, etc.) — use <video> not iframe */
export function isDirectVideoFile(url: string | null): boolean {
  if (!url?.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

export function isEmbeddableVideo(url: string | null): boolean {
  if (!url || isDirectVideoFile(url)) return false;
  const embed = normalizeVideoEmbedUrl(url);
  if (!embed) return false;
  return (
    embed.includes("youtube.com/embed") ||
    embed.includes("player.vimeo.com")
  );
}
