"use client";

import { useState } from "react";
import { projectFilters, projects, stagger } from "@/lib/data";
import type { ProjectFilter } from "@/lib/types";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  return (
    <section id="projects">
      <div className="section-head tight reveal">
        <div className="section-label">Portfolio</div>
        <h2 className="section-title">Featured Projects</h2>
      </div>
      <div className="filter-bar centered reveal" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <button
            key={f.value}
            type="button"
            className={`filter-btn${filter === f.value ? " active" : ""}`}
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="projects-grid" id="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            staggerClass={stagger(i)}
            show={filter === "all" || project.category === filter}
          />
        ))}
      </div>
    </section>
  );
}
