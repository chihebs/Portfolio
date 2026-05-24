import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getProjects } from "@/lib/supabase/server";
import { mockProjects } from "@/data/projects";

export async function GET() {
  const configured = isSupabaseConfigured();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const urlLooksValid =
    url.startsWith("https://") &&
    url.includes(".supabase.co") &&
    !url.includes("/rest/v1");

  if (!configured) {
    return NextResponse.json({
      ok: false,
      source: "mock",
      message:
        "Fichier .env.local manquant ou clés vides. Le site utilise les données de démo.",
      projectsCount: mockProjects.length,
      sampleTitles: mockProjects.slice(0, 3).map((p) => p.title),
    });
  }

  if (!urlLooksValid) {
    return NextResponse.json({
      ok: false,
      source: "error",
      message:
        "URL Supabase incorrecte. Utilisez https://xxx.supabase.co (sans /rest/v1 à la fin).",
      urlHint: url.replace(/\/rest\/v1\/?$/, ""),
    });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data, error } = await supabase
    .from("projects")
    .select("id, title, category, created_at")
    .order("created_at", { ascending: false });

  const projects = await getProjects();

  if (error) {
    return NextResponse.json({
      ok: false,
      source: "supabase",
      message: "Connexion Supabase mais erreur sur la table projects.",
      error: error.message,
      hint:
        error.message.includes("does not exist") ||
        error.message.includes("relation")
          ? "Exécutez supabase/schema.sql dans le SQL Editor."
          : "Vérifiez les politiques RLS (lecture publique sur projects).",
    });
  }

  return NextResponse.json({
    ok: true,
    source: "supabase",
    message: "Le portfolio est bien chargé depuis Supabase.",
    projectsCount: data?.length ?? 0,
    projects: data ?? [],
    viaGetProjects: projects.length,
  });
}
