import { useEffect, useMemo, useState } from "react";
import { Icon } from "../ui/Icons";
import { Link } from "../../utils/router";
import { services } from "../../data/services";
import { projects } from "../../data/projects";
import { posts } from "../../data/posts";
import { industries } from "../../data/industries";
import { faqs } from "../../data/faqs";

type SearchEntry = {
  title: string;
  description: string;
  href: string;
  group: string;
};

const staticPages: SearchEntry[] = [
  { title: "About V64 Digital", description: "Who builds the sites and how the work is approached.", href: "/about/", group: "Pages" },
  { title: "Our Work", description: "Nine live service websites built by V64 Digital.", href: "/work/", group: "Pages" },
  { title: "Framework", description: "The Plan, Build, Improve working framework.", href: "/framework/", group: "Pages" },
  { title: "Client Experience", description: "What it is like to work with V64 Digital.", href: "/client-experience/", group: "Pages" },
  { title: "Blog", description: "Practical notes on design, development and launch.", href: "/blog/", group: "Pages" },
  { title: "Resources", description: "Useful V64 Digital links, guides and downloads.", href: "/resources/", group: "Pages" },
  { title: "Connect", description: "Start a project or ask a question.", href: "/connect/", group: "Pages" },
  { title: "FAQs", description: "Answers to common V64 Digital questions.", href: "/faq/", group: "Pages" },
];

const entries: SearchEntry[] = [
  ...staticPages,
  ...services.map((service) => ({
    title: service.title,
    description: service.summary,
    href: `/services/${service.slug}/`,
    group: "Services",
  })),
  ...projects.map((project) => ({
    title: `${project.title} website`,
    description: project.summary,
    href: `/work/${project.id}/`,
    group: "Work",
  })),
  ...posts.map((post) => ({
    title: post.title,
    description: post.excerpt,
    href: `/blog/${post.slug}/`,
    group: "Blog",
  })),
  ...industries.map((industry) => ({
    title: industry.title,
    description: industry.summary,
    href: `/industry/${industry.slug}/`,
    group: "Who We Serve",
  })),
  ...faqs.map((faq) => ({
    title: faq.question,
    description: faq.answer,
    href: "/faq/",
    group: "FAQs",
  })),
];

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [onClose]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return entries.slice(0, 8);
    return entries
      .filter((entry) => `${entry.title} ${entry.description} ${entry.group}`.toLowerCase().includes(term))
      .slice(0, 12);
  }, [query]);

  return (
    <div className="search-overlay" role="presentation" onMouseDown={onClose}>
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search V64 Digital"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="search-dialog-top">
          <div className="search-input-wrap">
            <Icon name="search" size={20} />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search services, work, blog posts..."
              aria-label="Search"
            />
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="search-results">
          <p className="search-label">{query.trim() ? `Results for “${query.trim()}”` : "Suggested pages"}</p>
          {results.length ? (
            results.map((entry) => (
              <Link key={`${entry.group}-${entry.href}-${entry.title}`} to={entry.href} className="search-result" onClick={onClose}>
                <span className="search-result-group">{entry.group}</span>
                <strong>{entry.title}</strong>
                <span>{entry.description}</span>
              </Link>
            ))
          ) : (
            <div className="search-empty">
              <p>No matching pages found.</p>
              <Link to="/connect/" className="text-link" onClick={onClose}>
                Ask V64 Digital directly <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
