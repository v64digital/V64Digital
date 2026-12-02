import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { getMailtoHref, siteConfig } from "../data/siteConfig";
import { usePageMeta } from "../utils/seo";

type LegalKind = "privacy" | "terms";

const content: Record<LegalKind, { title: string; description: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    description: "How this static V64 Digital website handles the limited information it receives.",
    sections: [
      { heading: "Information you send", body: "This site does not store form submissions on a server. The contact form turns your details into a WhatsApp message that you choose to send, and the newsletter form opens your email app with a prepared message. If you send that message, the information is handled through WhatsApp or your email provider and the relevant V64 Digital account." },
      { heading: "Analytics", body: "This static build does not load third-party analytics by default. If analytics are added later, the purpose and provider should be stated here before release." },
      { heading: "Cookies and local storage", body: "V64 Digital uses a first-party consent cookie and browser storage to remember your privacy choices. Optional preference, analytics and marketing storage stays off unless you allow it. You can review or change your choices at any time using Cookie settings in the footer." },
      { heading: "External links", body: "Links to social platforms, live client sites, the developer portfolio and other external pages are governed by those sites' own policies." },
      { heading: "Contact", body: `Questions about this policy can be sent to ${siteConfig.email}.` },
    ],
  },
  terms: {
    title: "Terms of Use",
    description: "Basic terms for using the V64 Digital website and its materials.",
    sections: [
      { heading: "Website content", body: "Text, design, code and brand assets on this site belong to V64 Digital unless otherwise stated. You may read and reference the material, but should not copy it as your own." },
      { heading: "Project information", body: "Case studies describe work from the V64 service network. Live project links may change if those sites are updated or retired." },
      { heading: "Forms and messaging", body: "Forms on this static site prepare a message; they do not submit data to a server. The contact form prepares a WhatsApp message and the newsletter form prepares an email. Sending either message does not create a contract by itself. Project scope, timing and fees are agreed separately in writing." },
      { heading: "Contact", body: `For questions about these terms, email ${getMailtoHref("Question about V64 Digital terms").replace("mailto:", "")}.` },
    ],
  },
};

export function LegalPage({ kind }: { kind: LegalKind }) {
  const page = content[kind];
  usePageMeta(page.title, page.description);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={page.title}
        description={page.description}
        crumbs={[{ label: page.title }]}
        compact
      />
      <section className="section">
        <div className="container legal-grid">
          <SectionHeading eyebrow="Last updated" title="November 2026" />
          <div className="legal-content">
            {page.sections.map((section) => (
              <div className="legal-section" key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
