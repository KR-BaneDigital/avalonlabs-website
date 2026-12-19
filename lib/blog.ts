import type { Metadata } from "next";
import { isValidElement, type ReactNode } from "react";
import { SITE_NAME, SITE_URL } from "@/lib/site-metadata";

// The blog: practical articles for practice owners and their front desk and marketing teams.
// Each article is one file in content/blog/ and one line in content/blog/index.ts.

export const BLOG_PATH = "/blog";
export const BLOG_FEED_PATH = "/blog/feed.xml";
export const BLOG_NAME = "Avalon Nexus Blog";
export const BLOG_TITLE = "Blog: Bringing New Patients In | Avalon Nexus";
export const BLOG_DESCRIPTION =
  "Practical articles on patient acquisition for private practices: online booking, the front desk, and marketing measured by the patients who come in.";
export const BLOG_AUTHOR = "The Avalon Nexus team";

export type PostCategory =
  | "Patient acquisition"
  | "Getting found"
  | "Front desk"
  | "Online booking"
  | "First visit"
  | "Marketing";

/** A short question a reader would ask, with an answer that stands by itself. Plain text. */
export interface PostQuestion {
  answer: string;
  question: string;
}

/** A page the article relies on for a fact. Only pages read on the day of writing. */
export interface PostSource {
  href: string;
  label: string;
}

export interface PostSection {
  content: ReactNode;
  /** Anchor for the "On this page" list. Lower case, hyphens, unique in the article. */
  id: string;
  title: string;
}

export interface Post {
  category: PostCategory;
  /** Describes the cover picture for people who cannot see it. */
  coverAlt: string;
  /** The line under the title and the search description. 110 to 160 characters. */
  description: string;
  intro: ReactNode;
  /** Three to five sentences a reader can take away without reading further. */
  keyPoints: string[];
  /** Where Avalon Nexus fits. Coming soon: never say a planned feature is available. */
  nexus: ReactNode;
  /** The day the article goes live, as YYYY-MM-DD. A later day keeps it hidden until then. */
  published: string;
  /** "Common questions" at the end of the article: three to five, each answered in full. */
  questions?: PostQuestion[];
  sections: PostSection[];
  /** The browser and search title, without the site name. 50 characters at most. */
  seoTitle: string;
  /** The address: /blog/<slug>. Never change it after the article is live. */
  slug: string;
  /** Where the article's outside facts come from. The only outside links an article may hold. */
  sources?: PostSource[];
  /** The headline on the page. */
  title: string;
  /** The day the article last changed in substance, as YYYY-MM-DD. */
  updated?: string;
}

export function postPath(post: Pick<Post, "slug">) {
  return `${BLOG_PATH}/${post.slug}`;
}

export function postUrl(post: Pick<Post, "slug">) {
  return `${SITE_URL}${postPath(post)}`;
}

/** The wide picture at the top of an article and on its card: 2000 x 1125. */
export function coverPath(post: Pick<Post, "slug">) {
  return `/blog-media/${post.slug}-cover.jpg`;
}

/** The picture shown when the article is shared: 1200 x 630, with the title on it. */
export function sharePath(post: Pick<Post, "slug">) {
  return `/blog-media/${post.slug}-share.jpg`;
}

export function lastChanged(post: Pick<Post, "published" | "updated">) {
  return post.updated ?? post.published;
}

/** Articles appear at this hour, New York time, on their day. */
export const RELEASE_HOUR = 6;

const DAY_FORMAT = new Intl.DateTimeFormat("en-CA", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "America/New_York",
  year: "numeric",
});

/**
 * The blog's day right now, as YYYY-MM-DD: the date in New York, where a day starts at
 * RELEASE_HOUR. A preview deployment shows every waiting article, and a copy of the site
 * running outside Vercel can set BLOG_PREVIEW_DAY to see the blog as it will be on that day.
 */
export function blogDay(now = new Date()) {
  if (process.env.VERCEL_ENV === "preview") {
    return "9999-12-31";
  }
  if (!process.env.VERCEL && process.env.BLOG_PREVIEW_DAY) {
    return process.env.BLOG_PREVIEW_DAY;
  }
  return DAY_FORMAT.format(
    new Date(now.getTime() - RELEASE_HOUR * 60 * 60 * 1000)
  );
}

/** True once an article's day has come. Until then it is on no page, feed or sitemap. */
export function isLive(post: Pick<Post, "published">, now = new Date()) {
  return post.published <= blogDay(now);
}

export function newestFirst(posts: Post[]) {
  return [...posts].sort(
    (a, b) =>
      b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug)
  );
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

/** "2026-12-19" becomes "December 19, 2026". */
export function formatDate(day: string) {
  return DATE_FORMAT.format(new Date(`${day}T00:00:00Z`));
}

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

/** "2026-12-19" becomes "December 2026". */
export function formatMonth(day: string) {
  return MONTH_FORMAT.format(new Date(`${day}T00:00:00Z`));
}

const WHITESPACE = /\s+/;

/** Counts the words a reader sees in a piece of an article. */
export function wordCount(node: ReactNode): number {
  if (typeof node === "string") {
    return node.split(WHITESPACE).filter(Boolean).length;
  }
  if (typeof node === "number") {
    return 1;
  }
  if (Array.isArray(node)) {
    return node.reduce<number>((sum, child) => sum + wordCount(child), 0);
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return wordCount(node.props.children);
  }
  return 0;
}

export function postWords(post: Post) {
  return (
    wordCount(post.intro) +
    wordCount(post.keyPoints) +
    post.sections.reduce(
      (sum, section) =>
        sum + wordCount(section.title) + wordCount(section.content),
      0
    ) +
    (post.questions ?? []).reduce(
      (sum, item) => sum + wordCount(item.question) + wordCount(item.answer),
      0
    ) +
    wordCount(post.nexus)
  );
}

/** Reading time at an unhurried 220 words a minute. */
export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(postWords(post) / 220));
}

export function postMetadata(post: Post): Metadata {
  const url = postUrl(post);
  const title = `${post.seoTitle} | Avalon Nexus`;
  const image = {
    alt: post.title,
    height: 630,
    url: `${SITE_URL}${sharePath(post)}`,
    width: 1200,
  };
  return {
    alternates: {
      canonical: url,
      types: { "application/rss+xml": `${SITE_URL}${BLOG_FEED_PATH}` },
    },
    description: post.description,
    openGraph: {
      authors: [BLOG_AUTHOR],
      description: post.description,
      images: [image],
      locale: "en_US",
      modifiedTime: `${lastChanged(post)}T00:00:00Z`,
      publishedTime: `${post.published}T00:00:00Z`,
      section: post.category,
      siteName: SITE_NAME,
      title: post.title,
      type: "article",
      url,
    },
    title,
    twitter: {
      card: "summary_large_image",
      description: post.description,
      images: [image],
      title: post.title,
    },
  };
}

const PUBLISHER = {
  "@id": `${SITE_URL}/#organization`,
  "@type": "Organization",
  logo: {
    "@type": "ImageObject",
    height: 512,
    url: `${SITE_URL}/brand/icon-512.png`,
    width: 512,
  },
  name: SITE_NAME,
  url: `${SITE_URL}/`,
};

/** Article and breadcrumb data for search engines, and the common questions when there are any. */
export function postStructuredData(post: Post) {
  const url = postUrl(post);
  const questions = post.questions?.length
    ? [
        {
          "@id": `${url}#questions`,
          "@type": "FAQPage",
          mainEntity: post.questions.map((item) => ({
            "@type": "Question",
            acceptedAnswer: { "@type": "Answer", text: item.answer },
            name: item.question,
          })),
        },
      ]
    : [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": `${url}#article`,
        "@type": "BlogPosting",
        articleSection: post.category,
        author: PUBLISHER,
        dateModified: lastChanged(post),
        datePublished: post.published,
        description: post.description,
        headline: post.title,
        image: [
          `${SITE_URL}${sharePath(post)}`,
          `${SITE_URL}${coverPath(post)}`,
        ],
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE_URL}${BLOG_PATH}#blog` },
        mainEntityOfPage: url,
        publisher: PUBLISHER,
        url,
        wordCount: postWords(post),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            item: `${SITE_URL}/`,
            name: "Avalon Nexus",
            position: 1,
          },
          {
            "@type": "ListItem",
            item: `${SITE_URL}${BLOG_PATH}`,
            name: "Blog",
            position: 2,
          },
          { "@type": "ListItem", item: url, name: post.title, position: 3 },
        ],
      },
      ...questions,
    ],
  };
}

/** The blog and its list of articles, for search engines. Keeps the order it is given. */
export function blogStructuredData(posts: Post[]) {
  return {
    "@context": "https://schema.org",
    "@id": `${SITE_URL}${BLOG_PATH}#blog`,
    "@type": "Blog",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      datePublished: post.published,
      headline: post.title,
      url: postUrl(post),
    })),
    description: BLOG_DESCRIPTION,
    inLanguage: "en-US",
    name: BLOG_NAME,
    publisher: PUBLISHER,
    url: `${SITE_URL}${BLOG_PATH}`,
  };
}

function xml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** The RSS feed: each article's title, address, day and summary, in the order given. */
export function blogFeed(posts: Post[]) {
  const sorted = posts;
  const day = (value: string) => new Date(`${value}T00:00:00Z`).toUTCString();
  const items = sorted
    .map((post) =>
      [
        "<item>",
        `<title>${xml(post.title)}</title>`,
        `<link>${postUrl(post)}</link>`,
        `<guid isPermaLink="true">${postUrl(post)}</guid>`,
        `<pubDate>${day(post.published)}</pubDate>`,
        `<category>${xml(post.category)}</category>`,
        `<description>${xml(post.description)}</description>`,
        "</item>",
      ].join("")
    )
    .join("");
  const newest = sorted.reduce(
    (latest, post) => (lastChanged(post) > latest ? lastChanged(post) : latest),
    "2026-12-19"
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${xml(BLOG_NAME)}</title>`,
    `<link>${SITE_URL}${BLOG_PATH}</link>`,
    `<description>${xml(BLOG_DESCRIPTION)}</description>`,
    "<language>en-us</language>",
    `<lastBuildDate>${day(newest)}</lastBuildDate>`,
    `<atom:link href="${SITE_URL}${BLOG_FEED_PATH}" rel="self" type="application/rss+xml"/>`,
    items,
    "</channel>",
    "</rss>",
  ].join("");
}
