"use client";

import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import type { Project } from "@/types/project";
import { PROJECT_CATEGORIES } from "@/types/project";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ProjectModal } from "@/components/portfolio/project-modal";
import { cn } from "@/lib/utils";

interface PortfolioSectionProps {
  projects: Project[];
}

const categories = ["All", ...PROJECT_CATEGORIES];

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const handlePreview = (project: Project) => {
    setPreviewProject(project);
    setModalOpen(true);
  };

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            label="Portfolio"
            title="Selected Works"
            description="A curated collection of brand identities, motion design, and digital experiences."
            align="center"
          />
        </Reveal>

        <Reveal>
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-lg shadow-brand-purple/20"
                    : "border border-white/10 bg-white/5 text-muted-foreground hover:border-white/20 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <div key={project.id} className="mb-6">
                <ProjectCard
                  project={project}
                  index={i}
                  onPreview={handlePreview}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-muted-foreground text-center py-12">
            {projects.length === 0
              ? "Aucun projet pour le moment. Ajoutez vos travaux depuis l'espace admin."
              : "Aucun projet dans cette catégorie."}
          </p>
        )}
      </div>

      <ProjectModal
        project={previewProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
