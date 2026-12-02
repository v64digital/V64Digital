import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon, type IconName } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { siteConfig } from "../data/siteConfig";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

type Resource = {
  title: string;
  text: string;
  href: string;
  icon: IconName;
  external?: boolean;
  cta: string;
};

const guides: Resource[] = [
  { title: "Plan, Build, Improve", text: "The V64 Digital working framework in three clear stages.", href: "/framework/", icon: "layout", cta: "Read the framework" },
  { title: "Pre-launch checklist", text: "The checks used before a V64 Digital site goes live.", href: "/blog/pre-launch-checklist/", icon: "check", cta: "Read the article" },
  { title: "Service page structure", text: "How local service pages are mapped around real customer questions.", href: "/blog/structure-service-pages/", icon: "map", cta: "Read the article" },
  { title: "Client experience", text: "What happens from first brief to post-launch improvement.", href: "/client-experience/", icon: "users", cta: "See the process" },
  { title: "Developer CV", text: "The current CV for Mr Damilare, senior web developer.", href: siteConfig.cv, icon: "external", external: true, cta: "Open PDF" },
  { title: "Developer portfolio", text: "The separate Node-hosted V64 Digital portfolio site.", href: siteConfig.portfolio, icon: "external", external: true, cta: "Visit portfolio" },
];

const downloads: Resource[] = [
  { title: "V64 Digital wordmark", text: "The light-blue and deep-blue SVG wordmark used across this site.", href: "/images/brand/V64Digital-logo.svg", icon: "external", external: true, cta: "Open SVG" },
  { title: "V64 Digital icon", text: "The preserved circular V64 symbol in light blue and deep blue.", href: "/images/brand/logo.svg", icon: "external", external: true, cta: "Open SVG" },
];

export function ResourcesPage() {
  usePageMeta("Resources", "V64 Digital guides, brand assets, CV, portfolio and useful project links.");

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Useful links, guides and assets."
        description="Everything here comes from the same V64 Digital system: working notes, process guides, brand files and live project links."
        crumbs={[{ label: "Resources" }]}
        actions={<Button to="/blog/">Go to the blog</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="tools" size={44} /></span>
          <p>Practical material from real website work.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Guides & links" title="Start here." />
          <div className="resource-grid">
            {guides.map((resource) => (
              <ResourceCard resource={resource} key={resource.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="Brand files" title="The V64 Digital mark." description="The updated light-blue #38BDF8 and deep-blue #174A8B logo assets." />
          <div className="resource-grid resource-grid-two">
            {downloads.map((resource) => (
              <ResourceCard resource={resource} key={resource.title} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Need something specific?"
        title="Ask V64 Digital for the right file, guide or next step."
      />
    </>
  );
}

function ResourceCard({ resource }: { resource: Resource }) {
  const content = (
    <>
      <span className="resource-icon"><Icon name={resource.icon} size={24} /></span>
      <strong>{resource.title}</strong>
      <span>{resource.text}</span>
      <span className="text-link">{resource.cta} <Icon name="arrow-right" size={16} /></span>
    </>
  );

  if (resource.external) {
    return <a href={resource.href} target="_blank" rel="noreferrer" className="resource-card">{content}</a>;
  }

  return <Link to={resource.href} className="resource-card">{content}</Link>;
}
