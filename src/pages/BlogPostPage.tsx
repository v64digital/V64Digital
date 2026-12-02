import { PageHero } from "../components/ui/PageHero";
import { PostCard } from "../components/ui/PostCard";
import { CTASection } from "../components/ui/CTASection";
import { Icon } from "../components/ui/Icons";
import { posts, getPost } from "../data/posts";
import { siteConfig } from "../data/siteConfig";
import { formatDate } from "../utils/format";
import { usePageMeta } from "../utils/seo";
import { Link } from "../utils/router";
import { NotFoundPage } from "./NotFoundPage";

export function BlogPostPage({ slug }: { slug: string }) {
  const post = getPost(slug);
  usePageMeta(post?.title ?? "Article not found", post?.excerpt ?? "This article does not exist.", post?.cover);

  if (!post) return <NotFoundPage />;

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const headings = post.content.filter((block) => block.type === "h2").map((block) => block.text ?? "");
  const shareUrl = encodeURIComponent(`${siteConfig.website}/blog/${post.slug}/`);
  const shareText = encodeURIComponent(post.title);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${post.readTime}`}
        title={post.title}
        description={post.excerpt}
        crumbs={[{ label: "Blog", href: "/blog/" }, { label: post.title }]}
        compact
      >
        <div className="post-author-card">
          <img src="/images/v64-photo.png" alt={siteConfig.developer} />
          <div>
            <strong>{post.author}</strong>
            <span>{formatDate(post.date)}</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </PageHero>

      <section className="section article-section">
        <div className="container article-grid">
          <article className="article-body">
            <img className="article-cover" src={post.cover} alt="" />
            <div className="article-meta">
              <span className="post-category">{post.category}</span>
              <span>{formatDate(post.date)}</span>
              <span>{post.readTime}</span>
            </div>
            {post.content.map((block, index) => {
              if (block.type === "h2") return <h2 key={index} id={`section-${index}`}>{block.text}</h2>;
              if (block.type === "h3") return <h3 key={index}>{block.text}</h3>;
              if (block.type === "list") {
                return (
                  <ul key={index}>
                    {block.items?.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                );
              }
              if (block.type === "note") {
                return (
                  <aside className="article-note" key={index}>
                    <Icon name="sparkles" size={20} />
                    <p>{block.text}</p>
                  </aside>
                );
              }
              return <p key={index}>{block.text}</p>;
            })}

            <div className="article-share">
              <span>Share this article</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
              >
                <Icon name="users" size={18} />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on Facebook"
              >
                <Icon name="facebook" size={18} />
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on WhatsApp"
              >
                <Icon name="whatsapp" size={18} />
              </a>
            </div>
          </article>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <p className="eyebrow">In this article</p>
              <ul className="toc">
                {headings.map((heading, index) => (
                  <li key={heading}>
                    <a href={`#section-${post.content.findIndex((block) => block.text === heading)}`}>
                      {String(index + 1).padStart(2, "0")} · {heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sidebar-card sidebar-cta">
              <Icon name="arrow-up-right" size={26} />
              <h3>Need help applying this?</h3>
              <p>Bring the article and your current website to the conversation.</p>
              <Link to="/connect/" className="text-link">
                Talk to V64 Digital <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2>More from the blog.</h2>
            </div>
            <Link to="/blog/" className="text-link desktop-only">
              All articles <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className="post-grid post-grid-three">
            {related.map((item) => (
              <PostCard post={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="From reading to building"
        title="Turn a clearer website plan into a working website."
      />
    </>
  );
}
