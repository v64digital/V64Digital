import { useState } from "react";
import type { FormEvent } from "react";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Icon } from "../components/ui/Icons";
import { CTASection } from "../components/ui/CTASection";
import { posts } from "../data/posts";
import { getMailtoHref } from "../data/siteConfig";
import { formatDate } from "../utils/format";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";

export function NewsletterPage() {
  usePageMeta("Newsletter", "Get short V64 Digital notes on web design, development and improvement.");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");
    const topic = String(data.get("topic") ?? "General website notes");
    window.location.href = getMailtoHref("V64 Digital newsletter request", `Email: ${email}\nInterest: ${topic}`);
  };

  return (
    <>
      <PageHero
        eyebrow="Newsletter"
        title="Short notes on building better websites."
        description="A simple email list concept for V64 Digital updates, new articles and practical website notes. This static site opens your email app to send the request."
        crumbs={[{ label: "Newsletter" }]}
      >
        <div className="hero-visual-panel hero-visual-panel-simple">
          <span className="hero-visual-icon"><Icon name="mail" size={44} /></span>
          <p>Useful notes, not noise.</p>
        </div>
      </PageHero>

      <section className="section">
        <div className="container newsletter-grid">
          <div>
            <SectionHeading
              eyebrow="Join the list"
              title="What you would receive."
              description="This page is ready to connect to a mailing service later. For now, the form prepares an email to V64 Digital."
            />
            <div className="check-list">
              <div><Icon name="check" size={18} /> <span>New V64 Digital articles</span></div>
              <div><Icon name="check" size={18} /> <span>Website launch and performance notes</span></div>
              <div><Icon name="check" size={18} /> <span>Practical design and development tips</span></div>
              <div><Icon name="check" size={18} /> <span>Occasional updates about the nine service sites</span></div>
            </div>
          </div>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <h2>Request updates</h2>
            <label htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" name="email" type="email" placeholder="you@example.com" required />
            <label htmlFor="newsletter-topic">Main interest</label>
            <select id="newsletter-topic" name="topic" defaultValue="General website notes">
              <option>General website notes</option>
              <option>Web design</option>
              <option>Development</option>
              <option>Performance</option>
              <option>Post-launch support</option>
            </select>
            <button type="submit" className="btn btn-primary">
              <span>Request updates</span>
              <Icon name="arrow-right" size={18} />
            </button>
            {submitted ? <p className="form-note">Your email app should open. If it does not, use the contact page.</p> : null}
            <p className="form-note">No backend is connected on this static build.</p>
          </form>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading eyebrow="Recent articles" title="What has been published so far." />
          <div className="newsletter-post-list">
            {posts.slice(0, 4).map((post) => (
              <Link to={`/blog/${post.slug}/`} key={post.slug} className="newsletter-post-row">
                <span>{formatDate(post.date)}</span>
                <strong>{post.title}</strong>
                <Icon name="arrow-right" size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection eyebrow="Prefer one-to-one?" title="Ask V64 Digital directly." primaryLabel="Contact V64 Digital" />
    </>
  );
}
