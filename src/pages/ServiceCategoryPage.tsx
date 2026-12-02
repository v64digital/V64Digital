import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ServiceCard } from "../components/ui/ServiceCard";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { serviceCategories, servicesByCategory, getCategory } from "../data/services";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceCategoryPage({ slug }: { slug: string }) {
  const category = getCategory(slug);
  usePageMeta(category?.title ?? "Service area not found", category?.description ?? "This service area does not exist.");

  if (!category) return <NotFoundPage />;

  const services = servicesByCategory(category.slug);

  return (
    <>
      <PageHero
        eyebrow="Service area"
        title={category.title}
        description={category.description}
        crumbs={[{ label: "Services", href: "/services/" }, { label: category.title }]}
        actions={<Button to="/connect/">Talk about this area</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name={category.icon} size={44} /></span>
          <p>{services.length} focused services in this area.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Included services"
            title={`Services inside ${category.shortTitle.toLowerCase()}.`}
            description="Each service has a specific output and fits into the wider website build."
          />
          <div className="service-card-grid">
            {services.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container other-categories">
          <h2>Explore the other service areas</h2>
          <div className="simple-link-grid">
            {serviceCategories.filter((item) => item.slug !== category.slug).map((item) => (
              <Link to={`/services/category/${item.slug}/`} key={item.slug} className="simple-link-card">
                <Icon name={item.icon} size={24} />
                <strong>{item.title}</strong>
                <span>{item.description}</span>
                <span className="text-link">Explore <Icon name="arrow-right" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={`Next step · ${category.shortTitle}`}
        title={`Let’s apply ${category.shortTitle.toLowerCase()} to your website.`}
      />
    </>
  );
}
