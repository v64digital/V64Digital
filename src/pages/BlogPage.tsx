import { useMemo, useState } from "react";
import { PageHero } from "../components/ui/PageHero";
import { PostCard } from "../components/ui/PostCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { posts } from "../data/posts";
import { formatDate } from "../utils/format";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { Icon } from "../components/ui/Icons";

export function BlogPage() {
  usePageMeta("Blog", "Practical articles on web design, development, performance and launching websites.");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(posts.map((post) => post.category))], []);
  const [featured, ...rest] = posts;
  const visible = category === "All" ? rest : rest.filter((post) => post.category === category);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on building websites that keep working."
        description="Short, practical writing from the V64 Digital workflow: structure, design, development, launch and improvement."
        crumbs={[{ label: "Blog" }]}
        actions={<Button to="/resources/">Browse resources</Button>}
      >
        <div className="blog-hero-stack" aria-hidden="true">
          <img src="/images/blog/blog-plan-build-improve.svg" alt="" />
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="featured-post">
            <Link to={`/blog/${featured.slug}/`} className="featured-post-image">
              <img src={featured.cover} alt="" />
              <span className="post-category">{featured.category}</span>
            </Link>
            <div className="featured-post-body">
              <p className="eyebrow">Featured article</p>
              <h2>
                <Link to={`/blog/${featured.slug}/`}>{featured.title}</Link>
              </h2>
              <p>{featured.excerpt}</p>
              <div className="post-meta">
                <span>{formatDate(featured.date)}</span>
                <span className="meta-dot" aria-hidden="true" />
                <span>{featured.readTime}</span>
              </div>
              <Link to={`/blog/${featured.slug}/`} className="text-link">
                Read article <Icon name="arrow-right" size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="All articles" title="Read the full blog." />
          </div>
          <div className="filter-row" role="group" aria-label="Filter blog articles">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip${category === item ? " is-active" : ""}`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="post-grid post-grid-three">
            {visible.map((post) => (
              <PostCard post={post} key={post.slug} />
            ))}
          </div>
          {!visible.length ? (
            <p className="empty-state">No articles in this category yet. Try another filter.</p>
          ) : null}
        </div>
      </section>

      <CTASection
        eyebrow="Have a topic in mind?"
        title="V64 Digital can write the website copy too."
        description="Clear service pages, FAQs, metadata and calls to action are part of the build."
        primaryLabel="Ask about content"
      />
    </>
  );
}
