import { PageHero } from "../components/ui/PageHero";
import { Accordion } from "../components/ui/Accordion";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { faqs } from "../data/faqs";
import { usePageMeta } from "../utils/seo";

export function FAQPage() {
  usePageMeta("FAQs", "Answers to common questions about V64 Digital, the work, technology and contact routes.");

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Common questions, answered plainly."
        description="A quick reference for the work V64 Digital does, where the practice is based and how projects begin."
        crumbs={[{ label: "FAQs" }]}
        actions={<Button to="/connect/">Ask another question</Button>}
      />

      <section className="section">
        <div className="container faq-page-grid">
          <div className="faq-intro">
            <p className="eyebrow">Quick answers</p>
            <h2>Start with these.</h2>
            <p>If the answer you need is not here, send a direct question through the contact page.</p>
            <Button to="/connect/" variant="outline">Contact V64 Digital</Button>
          </div>
          <Accordion items={faqs} initialOpen={0} />
        </div>
      </section>

      <CTASection eyebrow="One more question?" title="Ask V64 Digital directly." />
    </>
  );
}
