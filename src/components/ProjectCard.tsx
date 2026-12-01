import { CATEGORY_LABEL, pad2 } from "@/lib/data";
import type { Project } from "@/lib/types";
import ProjectLinks from "./ProjectLinks";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** One row of the project index: number, name, stack, description, links. */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <li className="project-row" data-cat={project.category}>
      <span className="project-num">{pad2(index + 1)}</span>
      <div className="project-head">
        <h3 className="project-name">{project.name}</h3>
        <div className="project-kind">{CATEGORY_LABEL[project.category]}</div>
      </div>
      <div className="project-body">
        <p className="project-desc">{project.desc}</p>
        <p className="project-tags">{project.tags.join(" · ")}</p>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}
