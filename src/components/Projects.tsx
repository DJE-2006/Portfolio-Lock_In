"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, useSyncExternalStore } from "react";
import { projectFilters, projects, stagger } from "@/lib/data";
import type { ProjectFilter } from "@/lib/types";
import ProjectCard from "./ProjectCard";

// Three.js is only downloaded on screens that actually show the 3D carousel.
const ProjectsCarousel3D = dynamic(() => import("./ProjectsCarousel3D"), { ssr: false });

/** 3D needs a wide-enough screen, WebGL, and a visitor who hasn't asked for reduced motion. */
const QUERY_3D = "(min-width: 960px) and (prefers-reduced-motion: no-preference)";

let webglSupport: boolean | null = null;
function hasWebGL(): boolean {
  if (webglSupport === null) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY_3D);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getSnapshot = () => window.matchMedia(QUERY_3D).matches && hasWebGL();
const getServerSnapshot = () => false;

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const use3D = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const filtered = useMemo(
    () => projects.filter((p) => filter === "all" || p.category === filter),
    [filter],
  );

  return (
    <section id="projects" className={use3D ? "projects-3d" : undefined}>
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

      {use3D ? (
        // Re-mount per filter so the ring and its scroll length are rebuilt for the new set.
        <ProjectsCarousel3D key={filter} projects={filtered} />
      ) : (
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
      )}
    </section>
  );
}
