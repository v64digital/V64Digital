import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { industries } from "../data/industries";
import { projects } from "../data/projects";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

export function WhoWeServePage() {
  usePageMeta("Who We Serve", "Home service businesses, trades, local service companies and growing teams supported by V64 Digital.");

  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title="Built for real service businesses."
        description="One reusable web foundation, adapted to the way each trade and service team works. The goal is always the same: a clear website that turns questions into enquiries."
        crumbs={[{ label: "Who We Serve" }]}
        actions={<Button to="/connect/">Discuss your business</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="home" size={44} /></span>
          <p>From single-trade sites to growing service networks.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Industry focus"
            title="Four kinds of teams, one clear approach."
            description="Each group needs different content and proof, but the same care in structure, speed and enquiry design."
          />
          <div className="industry-grid">
            {industries.map((industry, index) => (
              <Link to={`/industry/${industry.slug}/`} className="industry-card" key={industry.slug}>
                <span className="industry-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="industry-icon"><Icon name={industry.icon} size={26} /></span>
                <h3>{industry.title}</h3>
                <p>{industry.summary}</p>
                <span className="text-link">Explore <Icon name="arrow-right" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Proof in the network"
            title="Nine live examples across the service trades."
            description="Every site has its own content and local imagery, supported by the same V64 Digital system."
          />
          <div className="network-grid">
            {projects.map((project) => (
              <Link to={`/work/${project.id}/`} key={project.id} className="network-card">
                <img src={project.image} alt="" loading="lazy" />
                <strong>{project.title}</strong>
                <Icon name="arrow-up-right" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your industry"
        title="Let’s shape the website around how your customers ask for help."
      />
    </>
  );
}
