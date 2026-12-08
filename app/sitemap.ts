import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-metadata";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/platform",
    "/integrations",
    "/services",
    "/security",
    "/request-demo",
    "/privacy",
    "/terms",
  ].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: "2026-12-08" }));
}
