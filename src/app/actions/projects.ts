"use server";

import { revalidatePath } from "next/cache";
import type { ProjectCategory } from "@/types/project";
import { createServerSupabaseClient } from "@/lib/supabase/server-auth";
import { normalizeImageUrl } from "@/lib/image-url";
import { normalizeVideoEmbedUrl, isDirectVideoFile } from "@/lib/video-url";

async function getAdminClient() {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local"
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("You must be logged in to manage projects");
  }

  return supabase;
}

export async function createProject(formData: FormData) {
  const supabase = await getAdminClient();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageRaw = (formData.get("image") as string) || "";
  const image = imageRaw.startsWith("http")
    ? imageRaw.includes("supabase.co")
      ? imageRaw
      : normalizeImageUrl(imageRaw)
    : imageRaw;
  const rawVideo = (formData.get("video_url") as string) || "";
  const video_url = rawVideo
    ? isDirectVideoFile(rawVideo)
      ? rawVideo
      : normalizeVideoEmbedUrl(rawVideo) ?? rawVideo
    : null;
  const category = formData.get("category") as ProjectCategory;

  const { error } = await supabase.from("projects").insert({
    title,
    description,
    image,
    video_url,
    category,
  });

  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath("/admin");

  return { success: true };
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await getAdminClient();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const imageRaw = (formData.get("image") as string) || "";
  const image = imageRaw.startsWith("http")
    ? imageRaw.includes("supabase.co")
      ? imageRaw
      : normalizeImageUrl(imageRaw)
    : imageRaw;
  const rawVideo = (formData.get("video_url") as string) || "";
  const video_url = rawVideo
    ? isDirectVideoFile(rawVideo)
      ? rawVideo
      : normalizeVideoEmbedUrl(rawVideo) ?? rawVideo
    : null;
  const category = formData.get("category") as ProjectCategory;

  const { error } = await supabase
    .from("projects")
    .update({ title, description, image, video_url, category })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath(`/portfolio/${id}`);
  revalidatePath("/admin");

  return { success: true };
}

export async function deleteProject(id: string) {
  const supabase = await getAdminClient();

  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath("/admin");

  return { success: true };
}
