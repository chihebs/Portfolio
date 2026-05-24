/** Extract direct image URL (e.g. from Google Images imgres links) */
export function normalizeImageUrl(url: string): string {
  try {
    const parsed = new URL(url.trim());

    if (
      (parsed.hostname.includes("google.") ||
        parsed.hostname.includes("gstatic.")) &&
      parsed.searchParams.has("imgurl")
    ) {
      return decodeURIComponent(parsed.searchParams.get("imgurl")!);
    }

    return url.trim();
  } catch {
    return url;
  }
}

const NEXT_IMAGE_HOSTS = [
  "images.unsplash.com",
  "supabase.co",
  "supabase.in",
  "media.about.nike.com",
  "about.nike.com",
  "i.imgur.com",
  "res.cloudinary.com",
  "images.pexels.com",
  "cdn.dribbble.com",
];

export function canUseNextImage(src: string): boolean {
  try {
    const { hostname, protocol } = new URL(src);
    if (protocol !== "https:" && protocol !== "http:") return false;
    return NEXT_IMAGE_HOSTS.some(
      (allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`)
    );
  } catch {
    return false;
  }
}
