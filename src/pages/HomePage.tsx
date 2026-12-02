import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { Typewriter } from "../components/ui/Typewriter";
import { Tabs } from "../components/ui/Tabs";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { ServiceCard } from "../components/ui/ServiceCard";
import { ProjectCard } from "../components/ui/ProjectCard";
import { PostCard } from "../components/ui/PostCard";
import { Accordion } from "../components/ui/Accordion";
import { CTASection } from "../components/ui/CTASection";
import { serviceCategories, servicesByCategory } from "../data/services";
import { projects } from "../data/projects";
import { posts } from "../data/posts";
import { faqs } from "../data/faqs";
import { siteConfig, getMailtoHref } from "../data/siteConfig";
import { Link } from "../utils/router";
import { usePageMeta } from "../utils/seo";

const heroPhrases = ["clear decisions.", "reliable launches.", "real improvements."];

const principles = [
  {
    icon: "layout" as const,
    title: "Structure before polish",
    text: "Every page starts with the question a visitor is trying to answer. Layout, copy and visuals follow that structure.",
  },
  {
    icon: "code" as const,
    title: "Built to be maintained",
    text: "Reusable components, readable code and documented releases make the next change easier than the first build.",
  },
  {
    icon: "shield" as const,
    title: "Launch is not the finish",
    text: "Performance, analytics, fixes and content updates are part of the work after the site goes live.",
  },
  {
    icon: "chart" as const,
    title: "Improvement over guesswork",
    text: "Simple measurement and real feedback guide the next round of changes instead of assumptions.",
  },
];

const frameworkSteps = [
  {
    number: "01",
    title: "Plan",
    text: "Define the job of the site, map the service structure and decide what each page must answer.",
    points: ["Site map", "Page briefs", "Enquiry routes"],
  },
  {
    number: "02",
    title: "Build",
    text: "Turn the plan into a responsive, accessible website with a component system that can grow.",
    points: ["UI design", "Development", "Deployment"],
  },
  {
    number: "03",
    title: "Improve",
    text: "Review performance and real usage, then make focused changes that improve the experience.",
    points: ["Maintenance", "Analytics", "Optimisation"],
  },
];

export function HomePage() {
  usePageMeta(
    "V64 Digital | Nigeria",
    siteConfig.description,
  );

  return (
    <>
      <section className="home-hero">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <div className="hero-badge">
              <img src="/images/brand/V64Digital-logo.svg" alt="V64 Digital" width="230" height="32" />
            </div>
            <h1>
              Your partner for websites built around <Typewriter phrases={heroPhrases} />
            </h1>
            <p className="hero-description">
              V64 Digital designs, develops and improves dependable websites and web products for real businesses. One
              senior developer, a clear process and a build you can keep using.
            </p>
            <div className="hero-actions">
              <Button to="/work/">Explore our work</Button>
              <Button to="/connect/" variant="outline" icon="arrow-up-right">
                Start a project
              </Button>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack" aria-hidden="true">
                <span>V</span>
                <span>64</span>
                <Icon name="check" size={16} />
              </div>
              <p>
                <strong>Nine live service sites.</strong> One consistent V64 Digital standard.
              </p>
            </div>
          </div>

          <div className="home-hero-visual" aria-label="V64 Digital developer and project preview">
            <div className="hero-visual-card">
              <img className="hero-portrait" src="/images/v64-photo.png" alt={siteConfig.developer} />
              <div className="hero-portrait-caption">
                <span className="caption-label">Built by</span>
                <strong>{siteConfig.developer}</strong>
                <span>{siteConfig.role} · Nigeria</span>
              </div>
            </div>
            <div className="floating-card floating-card-top">
              <span className="floating-icon"><Icon name="layout" size={20} /></span>
              <div>
                <strong>15 services</strong>
                <span>Design to deployment</span>
              </div>
            </div>
            <div className="floating-card floating-card-bottom">
              <span className="floating-icon"><Icon name="check" size={20} /></span>
              <div>
                <strong>9 live sites</strong>
                <span>Built and maintained</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container">
          <p className="trust-label">A web system proven across nine live service brands</p>
          <div className="trust-logos">
            {projects.map((project) => (
              <Link to={`/work/${project.id}/`} key={project.id}>
                {project.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section difference-section">
        <div className="container difference-grid">
          <Reveal>
            <SectionHeading
              eyebrow="Discover the V64 Digital difference"
              title="One clear standard across every page, project and launch."
              description="The V64 network is built on reuse, clarity and follow-through. Each service site has its own identity and content, but the same dependable foundation underneath."
            />
            <div className="inline-actions">
              <Link to="/about/" className="text-link">
                About V64 Digital <Icon name="arrow-right" size={17} />
              </Link>
              <Link to="/client-experience/" className="text-link">
                How the work runs <Icon name="arrow-right" size={17} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="difference-list">
              {principles.map((principle) => (
                <div className="difference-item" key={principle.title}>
                  <span className="difference-icon"><Icon name={principle.icon} size={22} /></span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section services-tabs-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="What V64 Digital does"
              title="Websites, content and post-launch support."
              description="Choose a service area to see how the work fits together."
            />
            <Link to="/services/" className="text-link desktop-only">
              View all services <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <Tabs
            items={serviceCategories.map((category) => ({
              id: category.slug,
              label: category.shortTitle,
              content: (
                <div className="tab-content">
                  <div className="tab-intro">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <Link to={`/services/category/${category.slug}/`} className="text-link">
                      See this service area <Icon name="arrow-right" size={16} />
                    </Link>
                  </div>
                  <div className="service-card-grid">
                    {servicesByCategory(category.slug).map((service, index) => (
                      <ServiceCard service={service} index={index} key={service.slug} />
                    ))}
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-item"><strong>9</strong><span>live service websites</span></div>
          <div className="stat-item"><strong>15</strong><span>focused services</span></div>
          <div className="stat-item"><strong>3</strong><span>clear working stages</span></div>
          <div className="stat-item"><strong>1</strong><span>senior point of contact</span></div>
        </div>
      </section>

      <section className="section framework-section">
        <div className="container">
          <SectionHeading
            eyebrow="The V64 Digital framework"
            title="Plan. Build. Improve."
            description="A simple framework keeps each project focused and makes the result easier to maintain."
            align="center"
          />
          <div className="framework-grid">
            {frameworkSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <article className="framework-card">
                  <span className="framework-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <ul>
                    {step.points.map((point) => (
                      <li key={point}><Icon name="check" size={15} /> {point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="framework-link-row">
            <Link to="/framework/" className="text-link">
              Read the full framework <Icon name="arrow-right" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="Selected work"
              title="Nine websites. One reusable web foundation."
              description="Real service businesses, each with a clear structure, local imagery and direct enquiry routes."
            />
            <Link to="/work/" className="text-link desktop-only">
              See all work <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 6).map((project, index) => (
              <ProjectCard project={project} index={index} key={project.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section standards-section">
        <div className="container standards-panel">
          <div className="standards-copy">
            <p className="eyebrow">Standards, not slogans</p>
            <h2>What every V64 Digital build includes.</h2>
            <p>
              These are the basics that make a site useful long after launch. They are built into the process, not
              added as an afterthought.
            </p>
            <Button to="/services/">See all services</Button>
          </div>
          <div className="standards-grid">
            {[
              "Mobile-first responsive layouts",
              "Clear heading and page structure",
              "Accessible focus states and alt text",
              "Fast, sensible image delivery",
              "Metadata and social sharing setup",
              "Documented deployment handover",
            ].map((item) => (
              <div className="standard-item" key={item}>
                <Icon name="check" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section blog-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="From the blog"
              title="Practical notes on building better websites."
              description="Short, useful guides from the V64 Digital workflow."
            />
            <Link to="/blog/" className="text-link desktop-only">
              Visit the blog <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className="post-grid post-grid-three">
            {posts.slice(0, 3).map((post) => (
              <PostCard post={post} key={post.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <SectionHeading
            eyebrow="Good questions"
            title="Frequently asked questions."
            description="A few quick answers. Ask anything else through the contact page."
          />
          <Accordion items={faqs.slice(0, 6)} initialOpen={0} />
        </div>
      </section>

      <section className="direct-contact-section">
        <div className="container direct-contact-panel">
          <div>
            <p className="eyebrow">Direct line</p>
            <h2>Prefer to talk it through?</h2>
            <p>Call, email or message V64 Digital on WhatsApp. No forms required.</p>
          </div>
          <div className="direct-contact-links">
            <a href={`tel:${siteConfig.phoneTel}`}><Icon name="phone" size={19} /> {siteConfig.phoneDisplay}</a>
            <a href={getMailtoHref()}><Icon name="mail" size={19} /> {siteConfig.email}</a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
