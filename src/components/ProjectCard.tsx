"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  show: boolean;
  staggerClass: string;
}

/** A project card with 3D hover tilt and fade in/out when the active filter changes. */
export default function ProjectCard({ project, show, staggerClass }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isFirstRun = useRef(true);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    if (show) {
      card.style.display = "";
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      const frame = requestAnimationFrame(() => {
        card.style.transition = "opacity 0.4s, transform 0.4s";
        card.style.opacity = "1";
        card.style.transform = "none";
      });
      return () => cancelAnimationFrame(frame);
    }

    card.style.opacity = "0";
    card.style.transform = "scale(0.95)";
    const timer = setTimeout(() => {
      card.style.display = "none";
    }, 300);
    return () => clearTimeout(timer);
  }, [show]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  };

  const openLink = (url?: string) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      ref={ref}
      className={`project-card reveal ${staggerClass}`}
      data-cat={project.category}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-thumb" style={{ background: project.thumbGradient }}>
        <div className="project-thumb-inner">{project.icon}</div>
      </div>
      <div className="project-body">
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag.label} className={`tag ${tag.accent}`}>
              {tag.label}
            </span>
          ))}
        </div>
        <div className="project-name">{project.name}</div>
        <div className="project-desc">{project.desc}</div>
        <div className="project-actions">
          <button type="button" className="proj-btn fill" onClick={() => openLink(project.liveUrl)}>
            Live Preview ↗
          </button>
          <button type="button" className="proj-btn outline" onClick={() => openLink(project.githubUrl)}>
            GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
