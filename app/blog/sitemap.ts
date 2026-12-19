import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { BLOG_PATH, lastChanged, postUrl } from "@/lib/blog";
import { SITE_URL } from "@/lib/site-metadata";

// The blog's own sitemap, served at /blog/sitemap.xml and listed in robots.txt beside the
// site's. A new article appears here as soon as it is in content/blog/index.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = POSTS.reduce(
    (latest, post) => (lastChanged(post) > latest ? lastChanged(post) : latest),
    ""
  );
  return [
    {
      lastModified: newest || undefined,
      url: `${SITE_URL}${BLOG_PATH}`,
    },
    ...POSTS.map((post) => ({
      lastModified: lastChanged(post),
      url: postUrl(post),
    })),
  ];
}
