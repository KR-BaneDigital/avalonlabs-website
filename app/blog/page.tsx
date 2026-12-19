import type { Metadata } from "next";
import { JsonLd } from "@/components/blog/json-ld";
import { PostCard, PostFeature } from "@/components/blog/post-card";
import { WaitlistCallout } from "@/components/site/saas-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { livePosts } from "@/content/blog";
import {
  BLOG_DESCRIPTION,
  BLOG_FEED_PATH,
  BLOG_NAME,
  BLOG_PATH,
  BLOG_TITLE,
  blogStructuredData,
  formatDate,
  formatMonth,
  type Post,
  postPath,
} from "@/lib/blog";
import { pageMetadata, SITE_URL } from "@/lib/site-metadata";
import "./blog.css";

const base = pageMetadata(BLOG_TITLE, BLOG_DESCRIPTION, BLOG_PATH);

export const metadata: Metadata = {
  ...base,
  alternates: {
    ...base.alternates,
    types: {
      "application/rss+xml": [
        { title: BLOG_NAME, url: `${SITE_URL}${BLOG_FEED_PATH}` },
      ],
    },
  },
};

const CARDS = 12;

/** Articles grouped by the month they went live, in the order given. */
function byMonth(posts: Post[]) {
  const months: { name: string; posts: Post[] }[] = [];
  for (const post of posts) {
    const name = formatMonth(post.published);
    const last = months.at(-1);
    if (last?.name === name) {
      last.posts.push(post);
    } else {
      months.push({ name, posts: [post] });
    }
  }
  return months;
}

export default function BlogPage() {
  const posts = livePosts();
  const [newest, ...others] = posts;
  // Cards for the newest articles. Past that, every article is also listed by month as a plain
  // link, so each one stays one step from this page however long the blog grows.
  const rest = others.slice(0, CARDS);
  const months = others.length > CARDS ? byMonth(posts) : [];
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[1200px] max-w-none -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(122_92_255/.17),transparent)]"
          />
          <div className="site-wrap relative pt-[clamp(56px,7vw,120px)] pb-[clamp(40px,4.5vw,72px)]">
            <p className="eyebrow">Avalon Nexus · Blog</p>
            <h1 className="page-title mt-6 max-w-5xl">
              Notes on bringing new patients in.
            </h1>
            <p className="mt-7 max-w-2xl text-[clamp(17px,1.32vw,21px)] text-muted-foreground leading-relaxed">
              Practical writing for the people who run a practice’s schedule,
              front desk and marketing. What happens between a patient’s first
              search and their first visit, and how to stop losing them along
              the way.
            </p>
          </div>
        </header>

        {newest ? (
          <section
            aria-label="Newest article"
            className="site-wrap pb-[clamp(56px,6vw,104px)]"
          >
            <PostFeature post={newest} />
          </section>
        ) : null}

        {rest.length > 0 ? (
          <section
            aria-labelledby="more-articles"
            className="site-wrap pb-[clamp(64px,8vw,140px)]"
          >
            <h2
              className="label border-border border-t pt-6"
              id="more-articles"
            >
              More articles
            </h2>
            <div className="blog-grid blog-grid-3 mt-[clamp(24px,2.6vw,40px)]">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        ) : null}

        {months.length > 0 ? (
          <section
            aria-labelledby="all-articles"
            className="site-wrap pb-[clamp(64px,8vw,140px)]"
          >
            <h2 className="label border-border border-t pt-6" id="all-articles">
              All articles
            </h2>
            <div className="blog-archive mt-[clamp(24px,2.6vw,40px)]">
              {months.map((month) => (
                <section aria-label={month.name} key={month.name}>
                  <h3>{month.name}</h3>
                  <ul>
                    {month.posts.map((post) => (
                      <li key={post.slug}>
                        <time dateTime={post.published}>
                          {formatDate(post.published)}
                        </time>
                        <a href={postPath(post)}>{post.title}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        ) : null}

        <WaitlistCallout />
      </main>
      <SiteFooter />
      <JsonLd data={blogStructuredData(posts)} />
    </>
  );
}
