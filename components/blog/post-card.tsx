import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  coverPath,
  formatDate,
  type Post,
  postPath,
  readingMinutes,
} from "@/lib/blog";

/**
 * Short facts on one line with a dot between them. When the line wraps, a dot never starts or
 * ends a line (see .blog-facts in app/blog/blog.css). Give it list items.
 */
export function Facts({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`blog-meta ${className}`.trim()}>
      <ul className="blog-facts">{children}</ul>
    </div>
  );
}

/** Topic, day and reading time, in the site's small capitals. */
export function PostMeta({ post }: { post: Post }) {
  return (
    <Facts>
      <li className="blog-topic">{post.category}</li>
      <li>
        <time dateTime={post.published}>{formatDate(post.published)}</time>
      </li>
      <li>{readingMinutes(post)} min read</li>
    </Facts>
  );
}

/** The newest article, shown large at the top of the blog. */
export function PostFeature({ post }: { post: Post }) {
  return (
    <article className="blog-feature">
      <div className="blog-art">
        {/* biome-ignore lint/performance/noImgElement: a finished picture served from this site as it is. */}
        <img
          alt={post.coverAlt}
          decoding="async"
          fetchPriority="high"
          height={1125}
          src={coverPath(post)}
          width={2000}
        />
      </div>
      <div>
        <PostMeta post={post} />
        <h2>
          <a className="blog-link" href={postPath(post)}>
            {post.title}
          </a>
        </h2>
        <p className="blog-dek">{post.description}</p>
        <p aria-hidden="true" className="blog-more">
          Read the article <ArrowRight size={17} />
        </p>
      </div>
    </article>
  );
}

/** One article in a grid. */
export function PostCard({ post }: { post: Post }) {
  return (
    <article className="blog-card">
      <div className="blog-art">
        {/* biome-ignore lint/performance/noImgElement: a finished picture served from this site as it is. */}
        <img
          alt={post.coverAlt}
          decoding="async"
          height={1125}
          loading="lazy"
          src={coverPath(post)}
          width={2000}
        />
      </div>
      <PostMeta post={post} />
      <h3>
        <a className="blog-link" href={postPath(post)}>
          {post.title}
        </a>
      </h3>
      <p className="blog-dek">{post.description}</p>
    </article>
  );
}
