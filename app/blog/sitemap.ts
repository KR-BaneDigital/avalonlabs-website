import type { MetadataRoute } from "next";
import { blogSitemap } from "@/content/blog";

// The blog's own sitemap, served at /blog/sitemap.xml and listed in robots.txt beside the
// site's. Worked out on each request, so an article joins it on the morning it goes live.
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  return blogSitemap();
}
