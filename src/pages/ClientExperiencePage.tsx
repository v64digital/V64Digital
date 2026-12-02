import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { usePageMeta } from "../utils/seo";

const steps = [
  {
    number: "01",
    title: "Start with a short brief",
    text: "Send the business, the website goal and anything already in place. The first reply confirms the practical next step.",
  },
  {
    number: "02",
    title: "Map the structure",
    text: "Pages, services, navigation and enquiry routes are mapped before visual design begins.",
  },
  {
    number: "03",
    title: "Build in clear stages",
    text: "The interface and development work progress through reusable components, with regular checks on mobile and desktop.",
  },
  {
    number: "04",
    title: "Launch and verify",
    text: "Routes, metadata, images, forms, analytics and hosting are checked before the site goes live.",
  },
  {
    number: "05",
    title: "Improve with feedback",
    text: "After release, small focused changes keep the site safe, fast and useful.",
  },
];

const promises = [
  { icon: "mail" as const, title: "Direct communication", text: "One senior point of contact, with written summaries at each stage." },
  { icon: "layout" as const, title: "No mystery structure", text: "You can see what each page is for and why it is there." },
  { icon: "shield" as const, title: "Documented handover", text: "Build notes, hosting details and next steps are written down." },
  { icon: "chart" as const, title: "Practical measurement", text: "Simple analytics and real feedback guide later changes." },
];

export function ClientExperiencePage() {
  usePageMeta("Client Experience", "What it is like to work with V64 Digital, from the first brief to post-launch improvement.");

  return (
    <>
      <PageHero
        eyebrow="Client experience"
        title="A calm, clear path from brief to launch."
        description="The process is designed to remove guesswork. You know what is happening, what comes next and what the finished site needs to do."
        crumbs={[{ label: "Client Experience" }]}
        actions={<Button to="/connect/">Begin the conversation</Button>}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="users" size={44} /></span>
          <p>One senior point of contact from start to finish.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How the work runs"
            title="Five stages, no unnecessary theatre."
            description="Each stage has a clear output so the project keeps moving without confusion."
          />
          <div className="process-timeline">
            {steps.map((step) => (
              <div className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="What to expect"
            title="Working standards that stay consistent."
            align="center"
          />
          <div className="promise-grid">
            {promises.map((promise) => (
              <div className="promise-card" key={promise.title}>
                <span className="promise-icon"><Icon name={promise.icon} size={24} /></span>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="A clear first step"
        title="Tell V64 Digital what the website needs to do."
        description="A short message is enough to begin."
      />
    </>
  );
}
