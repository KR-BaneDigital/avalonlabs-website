import { Facts } from "@/components/blog/post-card";
import {
  type Article,
  BLOG_AUTHOR,
  BLOG_PATH,
  coverPath,
  formatDate,
  readingMinutes,
} from "@/lib/blog";

/**
 * An article as readers see it: title, picture, the list of sections and the text. The live
 * page gives it the article's day. The private preview of a draft gives it none.
 */
export function ArticleView({
  article,
  day,
}: {
  article: Article;
  /** The day the article went live, as YYYY-MM-DD. A draft has none. */
  day?: string;
}) {
  const changed = article.updated ?? day;
  const questions = article.questions ?? [];
  const sources = article.sources ?? [];

  return (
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
              <li className="blog-topic">{article.category}</li>
            </ol>
          </nav>
          <h1 className="blog-title mt-6">{article.title}</h1>
          <p className="blog-standfirst mt-6">{article.description}</p>
          <Facts className="mt-8">
            {day ? (
              <li>
                <time dateTime={day}>{formatDate(day)}</time>
              </li>
            ) : (
              <li>Draft</li>
            )}
            {day && changed && changed !== day ? (
              <li>
                Updated <time dateTime={changed}>{formatDate(changed)}</time>
              </li>
            ) : null}
            <li>{readingMinutes(article)} min read</li>
            <li>By {BLOG_AUTHOR}</li>
          </Facts>
          <div className="blog-art blog-cover mt-[clamp(32px,3.6vw,56px)]">
            {/* biome-ignore lint/performance/noImgElement: a finished picture served from this site as it is. */}
            <img
              alt={article.coverAlt}
              decoding="async"
              fetchPriority="high"
              height={1125}
              src={coverPath(article)}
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
              {article.sections.map((section) => (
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
          <div className="blog-lead">{article.intro}</div>

          <aside aria-labelledby="in-short" className="blog-points">
            <p className="label" id="in-short">
              In short
            </p>
            <ul>
              {article.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </aside>

          {article.sections.map((section) => (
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
            {article.nexus}
          </aside>
        </div>
      </div>
    </article>
  );
}
