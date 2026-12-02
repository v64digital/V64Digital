import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { siteConfig } from "../data/siteConfig";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

const commitments = [
  { icon: "location" as const, title: "Local-first practice", text: "V64 Digital is based in Nigeria and builds websites that speak in the language of the businesses they serve." },
  { icon: "layout" as const, title: "Accessible by default", text: "Clear headings, keyboard focus states, alt text and readable contrast are treated as part of the build." },
  { icon: "code" as const, title: "Open, useful knowledge", text: "The blog shares practical notes that other small teams can use without needing a large agency budget." },
  { icon: "tools" as const, title: "Support after launch", text: "Reliable websites need maintenance. V64 Digital plans for fixes, updates and improvement after release." },
];

export function SocialResponsibilityPage() {
  usePageMeta("Social Responsibility", "V64 Digital commitments to local work, accessible websites, shared knowledge and long-term support.");

  return (
    <>
      <PageHero
        eyebrow="Social responsibility"
        title="Good websites should be useful to more people."
        description="The V64 Digital approach is practical: build clear, accessible websites, share what is learned and keep supporting the work after launch."
        crumbs={[{ label: "Social Responsibility" }]}
        actions={<Button to="/connect/">Start a conversation</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="users" size={44} /></span>
          <p>Useful work, shared knowledge, local focus.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What this means in practice" title="Four commitments that shape the work." />
          <div className="promise-grid">
            {commitments.map((item) => (
              <div className="promise-card" key={item.title}>
                <span className="promise-icon"><Icon name={item.icon} size={24} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container standards-panel">
          <div className="standards-copy">
            <p className="eyebrow">Based in Nigeria</p>
            <h2>{siteConfig.location}</h2>
            <p>
              V64 Digital works with local service businesses and remote teams. The same standards apply: clear structure,
              dependable builds and direct communication.
            </p>
            <Link to="/about/" className="text-link">
              More about V64 Digital <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className="standards-grid">
            {[
              "Plain language over jargon",
              "Mobile-first for real phone use",
              "Accessible components and focus states",
              "Local imagery instead of generic stock",
              "Performance-conscious delivery",
              "Written handover and next steps",
            ].map((item) => (
              <div className="standard-item" key={item}>
                <Icon name="check" size={18} /> <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work with purpose"
        title="Build a website that is clear, fast and useful to real people."
      />
    </>
  );
}
