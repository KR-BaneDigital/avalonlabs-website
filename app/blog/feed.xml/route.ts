import { POSTS } from "@/content/blog";
import { blogFeed } from "@/lib/blog";

// The blog's RSS feed, for feed readers and for search engines that follow feeds.
// Built once with the site: it changes only when an article does.
export const dynamic = "force-static";

export function GET() {
  return new Response(blogFeed(POSTS), {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=3600",
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
