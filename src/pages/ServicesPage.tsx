import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { Button } from "../components/ui/Button";
import { ServiceCard } from "../components/ui/ServiceCard";
import { Icon } from "../components/ui/Icons";
import { CTASection } from "../components/ui/CTASection";
import { serviceCategories, servicesByCategory } from "../data/services";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

export function ServicesPage() {
  usePageMeta(
    "Services",
    "Website design, development, content systems and post-launch support from V64 Digital.",
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="We build and improve websites."
        description="From information architecture and interface design to development, deployment and ongoing improvement, V64 Digital covers the work that makes a website useful."
        crumbs={[{ label: "Services" }]}
        actions={<Button to="/connect/">Start a service enquiry</Button>}
      >
        <div className="hero-visual-panel">
          <img src="/images/blog/blog-design-system.svg" alt="V64 Digital service system" />
          <p>One system. Clear service paths. Dependable releases.</p>
        </div>
      </PageHero>

      <section className="section intro-section">
        <div className="container intro-grid">
          <Reveal>
            <SectionHeading
              eyebrow="A joined-up service list"
              title="The right work, in the right order."
              description="A website is not a single task. It is a set of connected decisions: what the site needs to say, how it should work, how it will be built and how it will be cared for afterwards."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="intro-copy">
              <p>
                V64 Digital keeps the service list deliberately focused. Each service has a clear output and a clear
                place in the wider build, so projects stay understandable from the first conversation to the final
                release.
              </p>
              <Link to="/framework/" className="text-link">
                See the Plan, Build, Improve framework <Icon name="arrow-right" size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {serviceCategories.map((category, categoryIndex) => (
        <section className={`section service-category-section${categoryIndex % 2 ? " section-alt" : ""}`} key={category.slug}>
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Service area {String(categoryIndex + 1).padStart(2, "0")}</p>
                <h2>{category.title}</h2>
                <p className="section-description">{category.description}</p>
              </div>
              <Link to={`/services/category/${category.slug}/`} className="text-link desktop-only">
                View this area <Icon name="arrow-right" size={17} />
              </Link>
            </div>
            <div className="service-card-grid">
              {servicesByCategory(category.slug).map((service, index) => (
                <ServiceCard service={service} index={index} key={service.slug} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTASection
        eyebrow="Not sure where to start?"
        title="Describe the outcome. V64 Digital will map the services around it."
        description="Send a short note about the website, the business and what needs to improve."
      />
    </>
  );
}
