import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/blog/article-view";
import { JsonLd } from "@/components/blog/json-ld";
import { PostCard } from "@/components/blog/post-card";
import { WaitlistCallout } from "@/components/site/saas-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { findLivePost, relatedPosts } from "@/content/blog";
import { postMetadata, postStructuredData } from "@/lib/blog";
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

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <ArticleView article={post} day={post.published} />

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
