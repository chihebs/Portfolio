"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, Loader2, Database } from "lucide-react";

interface TestResult {
  ok: boolean;
  source: string;
  message: string;
  projectsCount?: number;
  projects?: { id: string; title: string; category: string | null }[];
  error?: string;
  hint?: string;
  sampleTitles?: string[];
}

export default function TestDbPage() {
  const [result, setResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/supabase-test")
      .then((r) => r.json())
      .then((data: TestResult) => {
        setResult(data);
        setLoading(false);
      })
      .catch(() => {
        setResult({
          ok: false,
          source: "error",
          message: "Impossible de contacter l'API de test.",
        });
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary px-4 py-16 text-foreground">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 flex items-center gap-3">
          <Database className="h-8 w-8 text-brand-purple" />
          <h1 className="text-2xl font-bold">Test Supabase</h1>
        </div>

        {loading && (
          <div className="glass-card flex items-center gap-3 p-6">
            <Loader2 className="h-5 w-5 animate-spin text-brand-purple" />
            <span className="text-muted-foreground">Vérification en cours…</span>
          </div>
        )}

        {!loading && result && (
          <div className="space-y-6">
            <div
              className={`glass-card p-6 ${
                result.ok ? "border-green-500/30" : "border-red-500/30"
              }`}
            >
              <div className="mb-3 flex items-center gap-2">
                {result.ok ? (
                  <CheckCircle2 className="h-6 w-6 text-green-400" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-400" />
                )}
                <span className="font-semibold">
                  {result.ok ? "Connecté à Supabase" : "Pas connecté à Supabase"}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">{result.message}</p>
              <p className="mt-2 text-xs">
                Source :{" "}
                <code className="rounded bg-white/10 px-2 py-0.5">
                  {result.source}
                </code>
              </p>
              {result.error && (
                <p className="mt-2 text-sm text-red-400">{result.error}</p>
              )}
              {result.hint && (
                <p className="mt-2 text-sm text-amber-400">{result.hint}</p>
              )}
            </div>

            {result.ok && result.projects && (
              <div className="glass-card p-6">
                <h2 className="mb-3 font-semibold">
                  {result.projectsCount} projet(s) dans la base
                </h2>
                <ul className="space-y-2 text-sm">
                  {result.projects.map((p) => (
                    <li
                      key={p.id}
                      className="flex justify-between border-b border-white/5 py-2"
                    >
                      <span>{p.title}</span>
                      <span className="text-muted-foreground">{p.category}</span>
                    </li>
                  ))}
                </ul>
                {result.projectsCount === 0 && (
                  <p className="text-muted-foreground mt-2 text-sm">
                    Table vide → ajoutez un projet sur{" "}
                    <Link href="/admin" className="text-brand-purple hover:underline">
                      /admin
                    </Link>
                  </p>
                )}
              </div>
            )}

            {!result.ok && result.sampleTitles && (
              <div className="glass-card p-6">
                <h2 className="mb-2 font-semibold text-amber-400">Mode démo actif</h2>
                <p className="text-muted-foreground mb-3 text-sm">
                  Exemples affichés (pas depuis la base) :
                </p>
                <ul className="list-inside list-disc text-sm">
                  {result.sampleTitles.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {!result.ok && (
              <div className="glass-card space-y-2 p-6 text-sm">
                <p className="font-medium">À faire :</p>
                <ol className="text-muted-foreground list-inside list-decimal space-y-1">
                  <li>
                    Créez{" "}
                    <code className="text-white">creative-portfolio/.env.local</code>
                  </li>
                  <li>Ajoutez NEXT_PUBLIC_SUPABASE_URL et ANON_KEY</li>
                  <li>
                    URL sans <code>/rest/v1</code> — ex.{" "}
                    <code>https://xxx.supabase.co</code>
                  </li>
                  <li>Exécutez schema.sql dans Supabase</li>
                  <li>Redémarrez : npm run dev</li>
                  <li>Rafraîchissez cette page</li>
                </ol>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex gap-4 text-sm">
          <Link href="/" className="text-brand-purple hover:underline">
            ← Accueil
          </Link>
          <Link href="/portfolio" className="text-muted-foreground hover:text-white">
            Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
