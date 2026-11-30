import type { Project } from "@/lib/types";

/** "Live Preview" (only when the project is deployed) and "GitHub" links for a project. */
export default function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) return null;

  return (
    <div className="project-actions">
      {project.liveUrl && (
        <a className="proj-btn fill" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Live Preview ↗
        </a>
      )}
      {project.githubUrl && (
        <a
          className={`proj-btn ${project.liveUrl ? "outline" : "fill"}`}
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub ↗
        </a>
      )}
    </div>
  );
}
