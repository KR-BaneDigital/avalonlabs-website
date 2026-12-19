import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-metadata";
export default function robots(): MetadataRoute.Robots {
  return process.env.VERCEL_ENV === "production"
    ? {
        rules: { allow: "/", disallow: "/api/", userAgent: "*" },
        sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/blog/sitemap.xml`],
      }
    : { rules: { disallow: "/", userAgent: "*" } };
}
