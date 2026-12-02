import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { siteConfig } from "../data/siteConfig";
import { projects } from "../data/projects";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

const stack = ["React", "TypeScript", "Tailwind CSS", "Laravel", "PostgreSQL", "PHP", "SQL", "Docker", "REST APIs"];

const facts = [
  { icon: "location" as const, label: "Based in", value: siteConfig.location },
  { icon: "clock" as const, label: "Timezone", value: siteConfig.timezone },
  { icon: "code" as const, label: "Role", value: siteConfig.role },
  { icon: "mail" as const, label: "Email", value: siteConfig.email },
];

export function AboutPage() {
  usePageMeta("About", "Meet V64 Digital: senior web development, design and post-launch support from Nigeria.");

  return (
    <>
      <PageHero
        eyebrow="About V64 Digital"
        title="Senior web development, with a clear process and a practical handover."
        description="V64 Digital is the web practice of Mr Damilare, a senior web developer based in Nigeria. The work covers design, development and the improvements that keep a website useful after launch."
        crumbs={[{ label: "About" }]}
        actions={<Button to="/connect/">Work with V64 Digital</Button>}
      >
        <div className="about-hero-photo">
          <img src="/images/v64-photo.png" alt={siteConfig.developer} />
          <p>{siteConfig.developer}<span>{siteConfig.role}</span></p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container about-grid">
          <Reveal>
            <SectionHeading
              eyebrow="The short version"
              title="One senior developer. A repeatable system. Nine live sites."
              description="V64 Digital was built around a simple idea: service businesses need websites that are clear to visitors and easy to maintain afterwards."
            />
            <p className="lead-paragraph">
              The V64 service network shows that approach in practice. Tiling, Roofing, Electrical, Plumbing, Landscape,
              Cleaning, Catering, Carpenters and Builders each have their own content and imagery, supported by one shared
              React and TypeScript foundation.
            </p>
            <p>
              Work is direct and documented. You know what is being built, why it is structured that way and what happens
              after release. The aim is not a one-off launch, but a website that can keep improving.
            </p>
            <Link to="/framework/" className="text-link">
              See the working framework <Icon name="arrow-right" size={17} />
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <div className="fact-grid">
              {facts.map((fact) => (
                <div className="fact-card" key={fact.label}>
                  <Icon name={fact.icon} size={22} />
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Core stack"
            title="Tools chosen for maintainable work."
            description="The stack supports responsive interfaces, server-side features and straightforward deployment."
            align="center"
          />
          <div className="stack-cloud">
            {stack.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The V64 service network"
            title="Nine sites built on the same standard."
            description="Open any project to see how the system adapts to a different service business."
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
          <div className="framework-link-row">
            <Link to="/work/" className="text-link">
              Read the case studies <Icon name="arrow-right" size={17} />
            </Link>
            <a href={siteConfig.cv} target="_blank" rel="noreferrer" className="text-link">
              Download CV <Icon name="external" size={16} />
            </a>
            <a href={siteConfig.portfolio} target="_blank" rel="noreferrer" className="text-link">
              Developer portfolio <Icon name="external" size={16} />
            </a>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work directly"
        title="Bring V64 Digital into your next website project."
        description="Remote collaboration is welcome. Projects in Nigeria and elsewhere start with the same clear conversation."
      />
    </>
  );
}
