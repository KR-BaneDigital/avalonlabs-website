import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/blog/json-ld";
import { Facts, PostCard } from "@/components/blog/post-card";
import { WaitlistCallout } from "@/components/site/saas-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { findLivePost, relatedPosts } from "@/content/blog";
import {
  BLOG_AUTHOR,
  BLOG_PATH,
  coverPath,
  formatDate,
  lastChanged,
  postMetadata,
  postStructuredData,
  readingMinutes,
} from "@/lib/blog";
import "../blog.css";

interface ArticleProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = findLivePost(slug);
  return post ? postMetadata(post) : {};
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  // An article whose day has not come is not found, like an address that was never used.
  const post = findLivePost(slug);
  if (!post) {
    notFound();
  }
  const related = relatedPosts(post);
  const changed = lastChanged(post);
  const questions = post.questions ?? [];
  const sources = post.sources ?? [];

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <article>
          <header className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-56 left-1/2 h-[620px] w-[1200px] max-w-none -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(122_92_255/.15),transparent)]"
            />
            <div className="site-wrap relative pt-[clamp(44px,5.4vw,96px)]">
              <nav aria-label="Breadcrumb" className="blog-meta">
                <ol className="blog-facts blog-crumbs">
                  <li>
                    <a href={BLOG_PATH}>Blog</a>
                  </li>
                  <li className="blog-topic">{post.category}</li>
                </ol>
              </nav>
              <h1 className="blog-title mt-6">{post.title}</h1>
              <p className="blog-standfirst mt-6">{post.description}</p>
              <Facts className="mt-8">
                <li>
                  <time dateTime={post.published}>
                    {formatDate(post.published)}
                  </time>
                </li>
                {changed === post.published ? null : (
                  <li>
                    Updated{" "}
                    <time dateTime={changed}>{formatDate(changed)}</time>
                  </li>
                )}
                <li>{readingMinutes(post)} min read</li>
                <li>By {BLOG_AUTHOR}</li>
              </Facts>
              <div className="blog-art blog-cover mt-[clamp(32px,3.6vw,56px)]">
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
            </div>
          </header>

          <div className="site-wrap grid gap-10 pt-[clamp(40px,4.6vw,80px)] pb-[clamp(64px,7vw,120px)] lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-3">
              <nav aria-label="On this page" className="blog-toc">
                <p className="label">On this page</p>
                <ol>
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.title}</a>
                    </li>
                  ))}
                  {questions.length > 0 ? (
                    <li>
                      <a href="#common-questions">Common questions</a>
                    </li>
                  ) : null}
                </ol>
              </nav>
            </div>

            <div className="blog-prose min-w-0 lg:col-span-8">
              <div className="blog-lead">{post.intro}</div>

              <aside aria-labelledby="in-short" className="blog-points">
                <p className="label" id="in-short">
                  In short
                </p>
                <ul>
                  {post.keyPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </aside>

              {post.sections.map((section) => (
                <section aria-labelledby={section.id} key={section.id}>
                  <h2 className="scroll-mt-24" id={section.id}>
                    {section.title}
                  </h2>
                  {section.content}
                </section>
              ))}

              {questions.length > 0 ? (
                <section aria-labelledby="common-questions">
                  <h2 className="scroll-mt-24" id="common-questions">
                    Common questions
                  </h2>
                  <dl className="blog-qa">
                    {questions.map((item) => (
                      <div key={item.question}>
                        <dt>{item.question}</dt>
                        <dd>{item.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {sources.length > 0 ? (
                <section aria-labelledby="sources" className="blog-sources">
                  <p className="label" id="sources">
                    Sources
                  </p>
                  <ul>
                    {sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <aside aria-labelledby="where-nexus-fits" className="blog-nexus">
                <p className="eyebrow" id="where-nexus-fits">
                  Where Avalon Nexus fits
                </p>
                {post.nexus}
              </aside>
            </div>
          </div>
        </article>

        {related.length > 0 ? (
          <section
            aria-labelledby="keep-reading"
            className="site-wrap pb-[clamp(64px,8vw,140px)]"
          >
            <h2 className="label border-border border-t pt-6" id="keep-reading">
              Keep reading
            </h2>
            <div className="blog-grid mt-[clamp(24px,2.6vw,40px)]">
              {related.map((other) => (
                <PostCard key={other.slug} post={other} />
              ))}
            </div>
          </section>
        ) : null}

        <WaitlistCallout />
      </main>
      <SiteFooter />
      <JsonLd data={postStructuredData(post)} />
    </>
  );
}
