import { livePosts } from "@/content/blog";
import { blogFeed } from "@/lib/blog";

// The blog's RSS feed, for feed readers and for search engines that follow feeds.
// Worked out on each request, so an article joins it on the morning it goes live.
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(blogFeed(livePosts()), {
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=600",
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
