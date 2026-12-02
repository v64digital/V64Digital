import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { ServiceCard } from "../components/ui/ServiceCard";
import { CTASection } from "../components/ui/CTASection";
import { getService, getCategory, services } from "../data/services";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getService(slug);
  const category = service ? getCategory(service.category) : undefined;
  usePageMeta(service?.title ?? "Service not found", service?.summary ?? "This service does not exist.");

  if (!service) return <NotFoundPage />;

  const related = services.filter((item) => item.category === service.category && item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={category?.shortTitle ?? "Service"}
        title={service.title}
        description={service.summary}
        crumbs={[
          { label: "Services", href: "/services/" },
          { label: category?.title ?? "Services", href: `/services/category/${service.category}/` },
          { label: service.title },
        ]}
        actions={<Button to="/connect/">Enquire about this service</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name={category?.icon ?? "layout"} size={44} /></span>
          <p>{category?.title ?? "V64 Digital service"}</p>
        </div>
      </PageHero>

      <section className="section service-detail-section">
        <div className="container detail-grid">
          <Reveal>
            <SectionHeading eyebrow="What this covers" title="The work in plain language." />
            <p className="lead-paragraph">{service.detail}</p>
            <div className="check-list">
              {service.points.map((point) => (
                <div key={point}><Icon name="check" size={18} /> <span>{point}</span></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="deliverables-panel">
              <p className="eyebrow">Typical outputs</p>
              <h3>What you receive</h3>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}><Icon name="check" size={17} /> {item}</li>
                ))}
              </ul>
              <Link to="/client-experience/" className="text-link">
                See how the work runs <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section className="section section-alt">
          <div className="container">
            <SectionHeading eyebrow="Related services" title="Often used together." />
            <div className="service-card-grid">
              {related.map((item, index) => (
                <ServiceCard service={item} index={index} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection
        eyebrow={`Service · ${service.title}`}
        title={`Ready to discuss ${service.title.toLowerCase()}?`}
        description="Send the brief as it stands. V64 Digital will suggest the most direct next step."
      />
    </>
  );
}
