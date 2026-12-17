import type { Metadata } from "next";

export const SITE_URL = "https://www.avalonlabs.ai";
export const SITE_NAME = "Avalon Labs";
export const SITE_TITLE = "Avalon Nexus | Practice Software by Avalon Labs";
export const SITE_DESCRIPTION =
  "Avalon Nexus brings scheduling, patient communication, reputation and marketing together for specialty practices. Coming soon from Avalon Labs. Join the waitlist.";
export const SOCIAL_IMAGE_PATH = "/opengraph-image?v=20261217b";
export const SOCIAL_IMAGE_ALT =
  "Avalon Nexus. The all-in-one patient acquisition platform for your practice. Coming soon.";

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

export type LegacyPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Preserve campaign attribution from older ads and bookmarks.
export async function campaignDestination(
  path: string,
  { searchParams }: LegacyPageProps
) {
  const source = await searchParams;
  const query = new URLSearchParams();
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "gclid",
    "gbraid",
    "wbraid",
  ]) {
    const value = source[key];
    const first = Array.isArray(value) ? value[0] : value;
    if (first) query.set(key, first.slice(0, 500));
  }
  return query.size ? path + "?" + query.toString() : path;
}
