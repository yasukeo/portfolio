"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/content";
import { ProjectVisual } from "./project-visual";
import { Reveal } from "./reveal";

const filters = ["Tous", "Web & produit", "IA & Data"] as const;

export function ProjectGrid({
  projects,
  archive = false,
}: {
  projects: Project[];
  archive?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tous");
  const visible = projects.filter(
    (project) => filter === "Tous" || project.category === filter,
  );
  return (
    <>
      <div className="project-toolbar">
        <div
          className="filter-group"
          role="group"
          aria-label="Filtrer les projets"
        >
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
              <span>
                {item === "Tous"
                  ? projects.length
                  : projects.filter((p) => p.category === item).length}
              </span>
            </button>
          ))}
        </div>
        <span className="project-count" aria-live="polite">
          {visible.length} projets à explorer <ArrowDown size={14} />
        </span>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <Reveal key={project.slug} className="project-card">
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Découvrir le projet ${project.title}`}
              className="project-link"
            >
              <div className="project-preview">
                <ProjectVisual visual={project.visual} title={project.title} />
                <span className="preview-open">
                  <ArrowUpRight size={22} />
                </span>
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <ArrowUpRight size={19} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      {!archive && (
        <div className="projects-more">
          <Link className="button button-outline" href="/projects">
            Tous les projets <span className="button-count">12</span>
            <ArrowUpRight size={17} />
          </Link>
          <span>Produits web, expérimentations et projets de recherche.</span>
        </div>
      )}
    </>
  );
}
