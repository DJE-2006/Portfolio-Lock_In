import type { Project } from "@/lib/types";

/** "Live site" (only when the project is deployed) and "Source" links for a project. */
export default function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) return null;

  return (
    <div className="project-actions">
      {project.liveUrl && (
        <a className="link-arrow" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Live site <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.githubUrl && (
        <a
          className={project.liveUrl ? "link-plain" : "link-arrow"}
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code for ${project.name} on GitHub`}
        >
          Source on GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
