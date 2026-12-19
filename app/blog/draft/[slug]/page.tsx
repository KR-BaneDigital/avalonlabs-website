import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArticleView } from "@/components/blog/article-view";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { findArticle, findLivePost } from "@/content/blog";
import { formatDate, postPath, RELEASE_HOUR } from "@/lib/blog";
import { approvalOf, approvedDay, stateOf } from "@/lib/blog-schedule";
import "../../blog.css";

// The private preview of an article that is not live: where the person approving it reads it.
// No page, feed or sitemap points here, and search engines are told to leave it out. Once the
// article is live this address sends the reader on to the real one.

interface DraftProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: DraftProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  return {
    robots: { follow: false, index: false },
    title: article ? `Draft: ${article.seoTitle}` : "Draft",
  };
}

export default async function DraftPage({ params }: DraftProps) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) {
    notFound();
  }
  if (findLivePost(slug)) {
    redirect(postPath(article));
  }
  const state = stateOf(slug);
  const record = approvalOf(slug);
  const day = approvedDay(slug);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <aside aria-label="About this page" className="blog-draft">
          <div className="site-wrap">
            <p className="label">
              {state === "scheduled" ? "Approved, not live yet" : "Draft"}
            </p>
            {state === "scheduled" && day ? (
              <p>
                This article goes live on {formatDate(day)} at {RELEASE_HOUR} AM
                New York time. Until then only this address shows it.
              </p>
            ) : null}
            {state === "review" ? (
              <p>
                {record.revisedAt
                  ? "This article was changed as asked and is waiting for another look."
                  : "This article is waiting for approval."}{" "}
                It is on no page of the site, and search engines are told to
                leave this address out.
              </p>
            ) : null}
            {state === "edits" ? (
              <>
                <p>Changes were asked for. The article is being reworked.</p>
                <blockquote>{record.edits}</blockquote>
              </>
            ) : null}
          </div>
        </aside>
        <ArticleView article={article} />
      </main>
      <SiteFooter />
    </>
  );
}
