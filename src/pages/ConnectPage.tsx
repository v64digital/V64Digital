import { useState } from "react";
import type { FormEvent } from "react";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon, type IconName } from "../components/ui/Icons";
import { siteConfig, getMailtoHref, getTelHref, getWhatsAppHref } from "../data/siteConfig";
import { usePageMeta } from "../utils/seo";

const socials: { label: string; href: string; icon: IconName }[] = [
  { label: "TikTok", href: siteConfig.social.tiktok, icon: "tiktok" },
  { label: "GitHub", href: siteConfig.social.github, icon: "github" },
  { label: "Facebook", href: siteConfig.social.facebook, icon: "facebook" },
  { label: "Telegram", href: siteConfig.social.telegram, icon: "telegram" },
  { label: "YouTube", href: siteConfig.social.youtube, icon: "youtube" },
];

const contactCards = [
  { icon: "mail" as const, label: "Email", value: siteConfig.email, href: getMailtoHref(), note: "Best for detailed briefs" },
  { icon: "phone" as const, label: "Phone", value: siteConfig.phoneDisplay, href: getTelHref(), note: "Calls and quick questions" },
  { icon: "whatsapp" as const, label: "WhatsApp", value: "Message V64 Digital", href: getWhatsAppHref(), note: "Fastest informal route" },
  { icon: "location" as const, label: "Location", value: siteConfig.location, href: "/about/", note: siteConfig.timezone },
];

export function ConnectPage() {
  usePageMeta("Connect", "Contact V64 Digital by email, phone or WhatsApp. Start a website project or ask a question.");
  const [sent, setSent] = useState(false);
  const [whatsappHref, setWhatsappHref] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const lines = [
      "Hello V64 Digital, I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
    ];
    if (service) lines.push(`Service interest: ${service}`);
    lines.push("", "Message:", message);

    setWhatsappHref(getWhatsAppHref(lines.join("\n")));
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Connect"
        title="Tell V64 Digital what you need."
        description="Use the form to prepare a WhatsApp message for V64 Digital, or choose a direct contact route. This static site does not store form data; your details are turned into a WhatsApp message that you send yourself."
        crumbs={[{ label: "Connect" }]}
      >
        <div className="contact-hero-panel">
          <img src="/images/v64-photo.png" alt={siteConfig.developer} />
          <div>
            <strong>{siteConfig.developer}</strong>
            <span>{siteConfig.role}</span>
            <span>{siteConfig.location}</span>
          </div>
        </div>
      </PageHero>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <SectionHeading
              eyebrow="Project enquiry"
              title="Send a short brief."
              description="The more concrete the brief, the more useful the first reply. A few sentences are enough to start."
            />
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="name" type="text" placeholder="Full name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="contact-service">What do you need?</label>
                <select id="contact-service" name="service" defaultValue="Website design & development">
                  <option>Website design & development</option>
                  <option>React front-end</option>
                  <option>Laravel & APIs</option>
                  <option>Content & visuals</option>
                  <option>Performance optimisation</option>
                  <option>Maintenance & management</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={7}
                  placeholder="Tell me about the website, the business and what needs to happen next."
                  required
                />
              </div>
              <button type="submit" className="btn btn-whatsapp">
                <Icon name="whatsapp" size={20} />
                <span>Submit and prepare WhatsApp</span>
              </button>
              {sent ? (
                <div className="form-success" role="status" aria-live="polite">
                  <span className="form-success__icon" aria-hidden="true">
                    <Icon name="check" size={18} />
                  </span>
                  <div className="form-success__body">
                    <strong>Form submitted successfully.</strong>
                    <p>
                      Your name, email and message are ready. Message V64 Digital on WhatsApp to send
                      them and continue the conversation.
                    </p>
                    <a
                      className="btn btn-whatsapp form-success__action"
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Icon name="whatsapp" size={20} />
                      <span>Message V64 Digital on WhatsApp</span>
                    </a>
                    <span className="form-success__note">
                      If the link does not open, message {siteConfig.phoneDisplay} directly.
                    </span>
                  </div>
                </div>
              ) : null}
            </form>
          </div>

          <aside className="contact-aside">
            <div className="contact-card-list">
              {contactCards.map((card) => {
                const content = (
                  <>
                    <span className="contact-icon"><Icon name={card.icon} size={23} /></span>
                    <div>
                      <span className="contact-label">{card.label}</span>
                      <strong>{card.value}</strong>
                      <span>{card.note}</span>
                    </div>
                    <Icon name="arrow-up-right" size={18} />
                  </>
                );
                return card.href.startsWith("/") ? (
                  <a key={card.label} href={card.href} className="contact-card">{content}</a>
                ) : (
                  <a
                    key={card.label}
                    href={card.href}
                    className="contact-card"
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {content}
                  </a>
                );
              })}
            </div>
            <div className="sidebar-card social-card">
              <p className="eyebrow">Social</p>
              <h3>Find V64 Digital elsewhere</h3>
              <div className="social-row">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <Icon name={social.icon} size={19} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Before you write"
            title="Useful things to include."
            description="These details make the first conversation faster."
            align="center"
          />
          <div className="promise-grid">
            {[
              { title: "The website goal", text: "Enquiries, bookings, information, product sales or internal workflows." },
              { title: "Current pages", text: "A link to the existing site, or a note that this is a new build." },
              { title: "Services and content", text: "What needs to be explained and what proof is available." },
              { title: "Timing", text: "Any launch date or constraint that matters." },
            ].map((item) => (
              <div className="promise-card" key={item.title}>
                <span className="promise-icon"><Icon name="check" size={22} /></span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
