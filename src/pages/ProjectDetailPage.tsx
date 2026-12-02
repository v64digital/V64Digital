import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { projects, getProject } from "../data/projects";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage({ id }: { id: string }) {
  const project = getProject(id);
  usePageMeta(project ? `${project.title} website` : "Project not found", project?.summary ?? "This project does not exist.");

  if (!project) return <NotFoundPage />;

  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHero
        eyebrow={project.kind}
        title={`${project.title} website`}
        description={project.summary}
        crumbs={[{ label: "Our Work", href: "/work/" }, { label: project.title }]}
        actions={
          <>
            <Button to={project.liveUrl} variant="outline" icon="external" external>
              View live site
            </Button>
            <Button to="/connect/">Start a similar build</Button>
          </>
        }
      >
        <div className="project-hero-image">
          <img src={project.image} alt={`${project.title} website project`} />
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <SectionHeading eyebrow="The brief" title={project.coverLine} />
            <p className="lead-paragraph">{project.summary}</p>
            <p>
              The {project.title} site is part of the V64digital service network. It applies the same responsive
              component foundation while keeping the content, imagery and enquiry language focused on the trade.
            </p>
          </div>
          <div className="deliverables-panel">
            <p className="eyebrow">Highlights</p>
            <h3>What the build focused on</h3>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}><Icon name="check" size={17} /> {item}</li>
              ))}
            </ul>
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">
              Visit {project.liveUrl.replace("https://", "")} <Icon name="external" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="Project gallery" title="A closer look." />
          <div className="project-gallery">
            {project.images.map((image, imageIndex) => (
              <figure key={image}>
                <img src={image} alt={`${project.title} project image ${imageIndex + 1}`} loading="lazy" />
                <figcaption>{project.title} · view {String(imageIndex + 1).padStart(2, "0")}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section next-project-section">
        <div className="container">
          <p className="eyebrow">Next project</p>
          <Link to={`/work/${next.id}/`} className="next-project-link">
            <span>{next.title}</span>
            <Icon name="arrow-right" size={34} />
          </Link>
        </div>
      </section>

      <CTASection
        eyebrow="Your project could be next"
        title={`Build a website as clear as the ${project.title} site.`}
      />
    </>
  );
}
