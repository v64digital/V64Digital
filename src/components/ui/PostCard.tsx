import type { Post } from "../../data/posts";
import { Icon } from "./Icons";
import { Link } from "../../utils/router";
import { formatDate } from "../../utils/format";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`post-card${featured ? " post-card-featured" : ""}`}>
      <Link to={`/blog/${post.slug}/`} className="post-image-link" aria-label={`Read ${post.title}`}>
        <img src={post.cover} alt="" loading="lazy" />
        <span className="post-category">{post.category}</span>
      </Link>
      <div className="post-body">
        <div className="post-meta">
          <span>{formatDate(post.date)}</span>
          <span className="meta-dot" aria-hidden="true" />
          <span>{post.readTime}</span>
        </div>
        <h3>
          <Link to={`/blog/${post.slug}/`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link to={`/blog/${post.slug}/`} className="text-link">
          Read article <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </article>
  );
}
