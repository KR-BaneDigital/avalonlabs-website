import type { Metadata } from "next";

export const SITE_URL = "https://www.avalonlabs.ai";
export const SITE_NAME = "Avalon Labs";
export const SITE_TITLE = "Avalon Labs | Practice Software & Growth";
export const SITE_DESCRIPTION =
  "A connected experience for specialty practices: customized booking, clinic workflows, EHR integration and practice growth. Explore the platform and request a demo.";
export const SOCIAL_IMAGE_PATH = "/opengraph-image?v=20261208";
export const SOCIAL_IMAGE_ALT =
  "Avalon Labs — from first click to confirmed care. Practice software and growth.";

export function pageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const image = {
    alt: SOCIAL_IMAGE_ALT,
    height: 630,
    url: new URL(SOCIAL_IMAGE_PATH, SITE_URL).toString(),
    width: 1200,
  };

  return {
    alternates: { canonical: url },
    description,
    openGraph: {
      description,
      images: [image],
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      type: "website",
      url,
    },
    title,
    twitter: {
      card: "summary_large_image",
      description,
      images: [image],
      title,
    },
  };
}
