import type { Project } from "../../data/projects";
import { Icon } from "./Icons";
import { Link } from "../../utils/router";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="project-card" style={{ animationDelay: `${index * 70}ms` }}>
      <Link to={`/work/${project.id}/`} className="project-image-link" aria-label={`View the ${project.title} project`}>
        <img src={project.image} alt={`${project.title} website project`} loading="lazy" />
        <span className="project-overlay">
          <span className="project-overlay-label">{project.coverLine}</span>
          <span className="project-overlay-icon">
            <Icon name="arrow-up-right" size={20} />
          </span>
        </span>
      </Link>
      <div className="project-body">
        <p className="project-kind">{project.kind}</p>
        <h3>
          <Link to={`/work/${project.id}/`}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <div className="project-links">
          <Link to={`/work/${project.id}/`} className="text-link">
            View case study <Icon name="arrow-right" size={16} />
          </Link>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link muted">
            Live site <Icon name="external" size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectTile({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.id}/`} className="project-tile">
      <img src={project.image} alt={`${project.title} website project`} loading="lazy" />
      <span className="project-tile-caption">
        <strong>{project.title}</strong>
        <Icon name="arrow-up-right" size={18} />
      </span>
    </Link>
  );
}
