import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import { getMailtoHref } from "../../data/siteConfig";

export function CTASection({
  eyebrow = "Ready when you are",
  title = "Let’s build something clear, useful and dependable.",
  description = "Tell V64 Digital what the website needs to do. You will get a practical next step, not a sales script.",
  primaryLabel = "Start a project",
  primaryTo = "/connect/",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-glow" aria-hidden="true" />
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="cta-actions">
            <Button to={primaryTo}>{primaryLabel}</Button>
            <Button to={getMailtoHref("V64 Digital project enquiry")} variant="light" icon="mail">
              Email directly
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
