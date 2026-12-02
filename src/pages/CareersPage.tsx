import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { siteConfig } from "../data/siteConfig";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

const collaborationAreas = [
  { icon: "layout" as const, title: "UI design", text: "Component-led interface work for responsive websites and web products." },
  { icon: "code" as const, title: "Front-end development", text: "React and TypeScript builds that follow an existing design system." },
  { icon: "tools" as const, title: "Back-end support", text: "Laravel, PHP, SQL and REST API work tied to clear business needs." },
  { icon: "chart" as const, title: "Performance & SEO", text: "Post-launch measurement, page-speed fixes and search foundations." },
];

export function CareersPage() {
  usePageMeta("Careers", "Collaboration opportunities with V64 Digital in design, development and post-launch support.");

  return (
    <>
      <PageHero
        eyebrow="Careers & collaboration"
        title="Work with a small team that values clear, dependable output."
        description="V64 Digital is a senior web development practice, not a large agency. Collaboration is welcome where the work is focused, practical and well documented."
        crumbs={[{ label: "Careers" }]}
        actions={<Button to="/connect/">Introduce your work</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="users" size={44} /></span>
          <p>Small team. Clear work. High standards.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="No open roles invented"
            title="This page is an open invitation, not a job board."
            description="If your strengths fit the areas below, send a short introduction. V64 Digital will reply if there is a useful project to collaborate on."
          />
          <div className="promise-grid">
            {collaborationAreas.map((area) => (
              <div className="promise-card" key={area.title}>
                <span className="promise-icon"><Icon name={area.icon} size={24} /></span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container standards-panel">
          <div className="standards-copy">
            <p className="eyebrow">How to apply</p>
            <h2>Send a short, useful introduction.</h2>
            <p>Include what you do best, one or two examples of relevant work and how you prefer to collaborate.</p>
            <Link to="/connect/" className="text-link">
              Use the contact page <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className="standards-grid">
            {[
              "React and TypeScript",
              "Laravel or PHP",
              "Responsive UI design",
              "Accessibility awareness",
              "Performance-minded builds",
              "Clear written communication",
            ].map((item) => (
              <div className="standard-item" key={item}>
                <Icon name="check" size={18} /> <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-direct-strip">
          <div>
            <p className="eyebrow">Direct</p>
            <h2>{siteConfig.developer}</h2>
            <p>{siteConfig.role} · {siteConfig.location}</p>
          </div>
          <a href={`mailto:${siteConfig.email}?subject=Collaboration%20with%20V64%20Digital`} className="btn btn-primary">
            <span>Email a collaboration note</span>
            <Icon name="mail" size={18} />
          </a>
        </div>
      </section>

      <CTASection eyebrow="Project enquiries" title="Have a website project instead? Start there." />
    </>
  );
}
