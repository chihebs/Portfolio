import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Project } from "@/types/project";
import { mockProjects } from "@/data/projects";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function getServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createSupabaseClient(url, key);
}

/** Portfolio: Supabase when configured, mock data only in local dev without .env */
export async function getProjects(): Promise<Project[]> {
  const supabase = getServerClient();

  if (!supabase) {
    return mockProjects;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[Supabase] getProjects:", error.message);
    return [];
  }

  return (data ?? []) as Project[];
}

export async function getProjectById(id: string): Promise<Project | null> {
  const supabase = getServerClient();

  if (!supabase) {
    return mockProjects.find((p) => p.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return data as Project;
}
