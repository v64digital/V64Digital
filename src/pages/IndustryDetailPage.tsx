import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { getIndustry } from "../data/industries";
import { getProject } from "../data/projects";
import { ProjectTile } from "../components/ui/ProjectCard";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { NotFoundPage } from "./NotFoundPage";

export function IndustryDetailPage({ slug }: { slug: string }) {
  const industry = getIndustry(slug);
  usePageMeta(industry?.title ?? "Industry not found", industry?.summary ?? "This industry page does not exist.");

  if (!industry) return <NotFoundPage />;

  const relatedProjects = industry.projectIds.map(getProject).filter((project) => Boolean(project));

  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title={industry.title}
        description={industry.summary}
        crumbs={[{ label: "Who We Serve", href: "/who-we-serve/" }, { label: industry.title }]}
        actions={<Button to="/connect/">Talk about your website</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name={industry.icon} size={44} /></span>
          <p>Web structure shaped around real customer questions.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <SectionHeading eyebrow="The need" title="What this kind of website has to do." />
            <p className="lead-paragraph">{industry.detail}</p>
            <p>
              V64 Digital starts with the questions visitors actually ask, then builds the page structure and enquiry
              paths around those answers. That keeps the site useful on a phone and easy to improve later.
            </p>
          </div>
          <div className="deliverables-panel">
            <p className="eyebrow">Focus areas</p>
            <h3>Built into the work</h3>
            <ul>
              {industry.points.map((point) => (
                <li key={point}><Icon name="check" size={17} /> {point}</li>
              ))}
            </ul>
            <Link to="/services/" className="text-link">
              Explore the services <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {relatedProjects.length ? (
        <section className="section section-alt">
          <div className="container">
            <SectionHeading eyebrow="Related work" title="Live examples from the V64 network." />
            <div className="tile-grid">
              {relatedProjects.map((project) => project ? <ProjectTile project={project} key={project.id} /> : null)}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        eyebrow={industry.title}
        title="Make your website answer the right questions."
      />
    </>
  );
}
