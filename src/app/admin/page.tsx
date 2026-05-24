import Link from "next/link";
import { FolderOpen, Layers, ExternalLink, Mail } from "lucide-react";
import { getProjects, isSupabaseConfigured } from "@/lib/supabase/server";
import { getContactMessages } from "@/lib/supabase/messages";
import { siteConfig } from "@/data/site";
import { ProjectForm } from "@/components/admin/project-form";
import { ProjectList } from "@/components/admin/project-list";
import { MessagesList } from "@/components/admin/messages-list";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="glass-card max-w-lg p-8 text-center">
          <h1 className="mb-4 text-2xl font-bold">Supabase requis</h1>
          <p className="text-muted-foreground mb-4">
            Ajoutez vos clés Supabase dans{" "}
            <code className="text-brand-purple">.env.local</code> pour gérer le
            portfolio. Le site public affichera alors vos projets depuis la base
            de données.
          </p>
          <pre className="text-muted-foreground mb-6 rounded-lg bg-black/40 p-4 text-left text-xs">
            {`NEXT_PUBLIC_SUPABASE_URL=...\nNEXT_PUBLIC_SUPABASE_ANON_KEY=...`}
          </pre>
          <Link href="/login" className="text-brand-purple hover:underline">
            Aller à la connexion →
          </Link>
        </div>
      </div>
    );
  }

  const [projects, messages] = await Promise.all([
    getProjects(),
    getContactMessages(),
  ]);

  const unreadMessages = messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen p-6 pt-20 lg:p-10 lg:pt-10">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-brand-purple mb-1 text-sm font-medium uppercase tracking-widest">
            Espace propriétaire
          </p>
          <h1 className="text-3xl font-bold">Bonjour, {siteConfig.name.split(" ")[0]}</h1>
          <p className="text-muted-foreground mt-1 max-w-xl">
            Ajoutez, modifiez ou supprimez vos travaux ici. Ils apparaissent
            automatiquement sur le portfolio public (chargé depuis Supabase).
          </p>
        </div>
        <Link
          href="/portfolio"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm transition-colors hover:border-brand-purple/50 hover:text-white"
        >
          <ExternalLink size={16} />
          Voir le portfolio
        </Link>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="glass-card flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-purple/20 text-brand-purple">
            <FolderOpen size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold">{projects.length}</div>
            <div className="text-muted-foreground text-sm">Projets en ligne</div>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/20 text-brand-blue">
            <Layers size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold">
              {new Set(projects.map((p) => p.category).filter(Boolean)).size}
            </div>
            <div className="text-muted-foreground text-sm">Catégories</div>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <Mail size={24} />
          </div>
          <div>
            <div className="text-3xl font-bold">{messages.length}</div>
            <div className="text-muted-foreground text-sm">
              Messages
              {unreadMessages > 0 && (
                <span className="text-brand-purple ml-1">
                  ({unreadMessages} non lu{unreadMessages > 1 ? "s" : ""})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <section id="messages" className="mb-10">
        <MessagesList messages={messages} />
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="mb-2 text-xl font-semibold">Ajouter un projet</h2>
          <p className="text-muted-foreground mb-6 text-sm">
            Titre, description, image (URL), catégorie — enregistré dans
            Supabase.
          </p>
          <ProjectForm />
        </div>

        <div className="glass-card p-6">
          <h2 className="mb-2 text-xl font-semibold">Mes projets</h2>
          <p className="text-muted-foreground mb-6 text-sm">
            Cliquez sur modifier ou supprimer pour gérer un travail existant.
          </p>
          <ProjectList projects={projects} />
        </div>
      </div>
    </div>
  );
}
