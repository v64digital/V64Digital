import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { usePageMeta } from "../utils/seo";

const stages = [
  {
    number: "01",
    title: "Plan",
    lead: "Decide what the site must achieve before deciding how it should look.",
    text: "Planning turns a broad request into a usable map: what pages exist, what each page answers, where proof belongs and how a visitor makes an enquiry.",
    outputs: ["Project brief", "Site map", "Service structure", "Enquiry routes"],
    icon: "layout" as const,
  },
  {
    number: "02",
    title: "Build",
    lead: "Turn the plan into a responsive, accessible and maintainable website.",
    text: "The build uses a component system so that navigation, cards, buttons and contact paths behave consistently. Content, imagery and metadata are added as part of the build, not left to the last day.",
    outputs: ["Responsive UI", "React components", "CMS or static pages", "Deployment setup"],
    icon: "code" as const,
  },
  {
    number: "03",
    title: "Improve",
    lead: "Use real feedback and simple measurement to make focused changes.",
    text: "After launch, V64 Digital checks performance, fixes issues, updates content and reviews what visitors actually use. Improvement stays small, practical and continuous.",
    outputs: ["Maintenance", "Analytics review", "Performance fixes", "Content updates"],
    icon: "chart" as const,
  },
];

export function FrameworkPage() {
  usePageMeta("Framework", "The V64 Digital Plan, Build, Improve framework for websites and web products.");

  return (
    <>
      <PageHero
        eyebrow="Framework"
        title="Plan. Build. Improve."
        description="A three-stage framework that keeps V64 Digital projects focused, understandable and easy to maintain after launch."
        crumbs={[{ label: "Framework" }]}
        actions={<Button to="/services/">See the services</Button>}
      >
        <div className="framework-hero-mark" aria-hidden="true">
          <span>P</span><span>B</span><span>I</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container framework-detail-grid">
          {stages.map((stage) => (
            <article className="framework-detail-card" key={stage.title}>
              <div className="framework-detail-head">
                <span className="framework-number">{stage.number}</span>
                <span className="framework-icon"><Icon name={stage.icon} size={26} /></span>
              </div>
              <h2>{stage.title}</h2>
              <p className="lead-paragraph">{stage.lead}</p>
              <p>{stage.text}</p>
              <p className="outputs-label">Typical outputs</p>
              <ul className="check-list compact">
                {stage.outputs.map((output) => (
                  <li key={output}><Icon name="check" size={16} /> {output}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container standards-panel">
          <div className="standards-copy">
            <p className="eyebrow">Why it works</p>
            <h2>A simple framework makes quality repeatable.</h2>
            <p>The same stages support a single service page and a network of nine websites. The scale changes; the thinking does not.</p>
            <Button to="/work/">See it in practice</Button>
          </div>
          <div className="standards-grid">
            {[
              "Decisions are made in the right order",
              "Every stage has a visible output",
              "Components stay reusable",
              "Launch checks are consistent",
              "Post-launch work has a place",
              "Future changes stay manageable",
            ].map((item) => (
              <div className="standard-item" key={item}>
                <Icon name="check" size={18} /> <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The framework in use" title="One structure, adapted to each project." align="center" />
          <div className="simple-link-grid">
            <a href="https://tiling.v64digital.com/" target="_blank" rel="noreferrer" className="simple-link-card">
              <Icon name="external" size={24} /><strong>Home service sites</strong><span>Structured around urgent questions and direct enquiry routes.</span>
            </a>
            <a href="https://catering.v64digital.com/" target="_blank" rel="noreferrer" className="simple-link-card">
              <Icon name="external" size={24} /><strong>Image-led sites</strong><span>Built around local photography and clear event enquiries.</span>
            </a>
            <a href="https://portfolio.v64digital.com/" target="_blank" rel="noreferrer" className="simple-link-card">
              <Icon name="external" size={24} /><strong>Developer portfolio</strong><span>A detailed Node-hosted portfolio with the same V64 identity.</span>
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
