import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { afterEach, test } from "node:test";
import { isValidElement, type ReactNode } from "react";
import blogSitemap from "../app/blog/sitemap";
import robots from "../app/robots";
import { findPost, POSTS, relatedPosts } from "../content/blog";
import {
  blogFeed,
  blogStructuredData,
  coverPath,
  type Post,
  postMetadata,
  postPath,
  postStructuredData,
  postUrl,
  readingMinutes,
  sharePath,
} from "../lib/blog";

const env = process.env.VERCEL_ENV;
afterEach(() => {
  if (env === undefined) {
    Reflect.deleteProperty(process.env, "VERCEL_ENV");
  } else {
    process.env.VERCEL_ENV = env;
  }
});

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const CLICKS = /\bclicks?\b/i;
const CLAIMS = /HIPAA[- ]compliant|SOC 2 (certified|compliant)|guarantee/i;
const COMING_SOON = /coming soon/i;
const BARE_AMPERSAND = /&(?!amp;|lt;|gt;|quot;)/;
const SITE_PAGES = new Set([
  "/",
  "/blog",
  "/integrations",
  "/nexus",
  "/privacy",
  "/security",
  "/services",
  "/terms",
  "/waitlist",
]);

interface Found {
  links: string[];
  text: string[];
}

function walk(node: ReactNode, found: Found) {
  if (typeof node === "string") {
    found.text.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const child of node) {
      walk(child, found);
    }
    return;
  }
  if (isValidElement<{ children?: ReactNode; href?: string }>(node)) {
    if (typeof node.props.href === "string") {
      found.links.push(node.props.href);
    }
    walk(node.props.children, found);
  }
}

function read(post: Post) {
  const found: Found = {
    links: [],
    text: [
      post.title,
      post.seoTitle,
      post.description,
      post.coverAlt,
      ...post.keyPoints,
    ],
  };
  walk(post.intro, found);
  walk(post.nexus, found);
  for (const section of post.sections) {
    found.text.push(section.title);
    walk(section.content, found);
  }
  return found;
}

test("every article has an address, a day and search text that fit", () => {
  assert.ok(POSTS.length >= 4);
  assert.equal(new Set(POSTS.map((post) => post.slug)).size, POSTS.length);
  assert.equal(new Set(POSTS.map((post) => post.title)).size, POSTS.length);
  for (const post of POSTS) {
    assert.match(post.slug, SLUG, post.slug);
    assert.match(post.published, DAY, post.slug);
    assert.ok(
      !Number.isNaN(Date.parse(`${post.published}T00:00:00Z`)),
      post.slug
    );
    if (post.updated) {
      assert.match(post.updated, DAY, post.slug);
      assert.ok(post.updated >= post.published, post.slug);
    }
    assert.ok(post.seoTitle.length <= 50, `${post.slug} title is too long`);
    assert.ok(
      post.description.length >= 110 && post.description.length <= 160,
      `${post.slug} description is ${post.description.length} characters`
    );
    assert.ok(post.keyPoints.length >= 3 && post.keyPoints.length <= 5);
    assert.ok(post.coverAlt.length > 20, post.slug);
    assert.ok(readingMinutes(post) >= 3, `${post.slug} is very short`);
    assert.equal(findPost(post.slug), post);
  }
});

test("section anchors are unique and safe to link to", () => {
  for (const post of POSTS) {
    const ids = post.sections.map((section) => section.id);
    assert.equal(new Set(ids).size, ids.length, post.slug);
    for (const id of ids) {
      assert.match(id, SLUG, `${post.slug} #${id}`);
      assert.ok(
        !["in-short", "where-nexus-fits", "keep-reading", "contact"].includes(
          id
        ),
        `${post.slug} #${id} is used by the page itself`
      );
    }
  }
});

test("links inside articles point at pages that exist", () => {
  const known = new Set([...SITE_PAGES, ...POSTS.map(postPath)]);
  for (const post of POSTS) {
    const { links } = read(post);
    assert.ok(links.length >= 2, `${post.slug} has too few links`);
    for (const link of links) {
      assert.ok(known.has(link), `${post.slug} links to ${link}`);
    }
    assert.ok(
      links.includes("/waitlist"),
      `${post.slug} does not point to the waitlist`
    );
  }
});

test("articles keep the site's writing rules", () => {
  for (const post of POSTS) {
    const text = read(post).text.join(" ");
    assert.ok(!text.includes("\u2014"), `${post.slug} has an em-dash`);
    assert.ok(!text.includes("\u2013"), `${post.slug} has an en-dash`);
    assert.doesNotMatch(text, CLICKS, `${post.slug} talks about clicks`);
    assert.doesNotMatch(
      text,
      CLAIMS,
      `${post.slug} makes a compliance or growth claim`
    );
    assert.match(text, COMING_SOON, `${post.slug} must say coming soon`);
  }
});

test("each article has its two pictures", () => {
  for (const post of POSTS) {
    for (const picture of [coverPath(post), sharePath(post)]) {
      assert.ok(
        existsSync(join(process.cwd(), "public", picture)),
        `${picture} is missing`
      );
    }
  }
});

test("search data names every article once", () => {
  const feed = blogFeed(POSTS);
  const map = blogSitemap().map((entry) => entry.url);
  const blog = blogStructuredData(POSTS);
  assert.equal(map.length, POSTS.length + 1);
  assert.equal(new Set(map).size, map.length);
  assert.equal(blog.blogPost.length, POSTS.length);
  for (const post of POSTS) {
    const url = postUrl(post);
    assert.equal(feed.split(`<link>${url}</link>`).length, 2, post.slug);
    assert.ok(map.includes(url), post.slug);

    const meta = postMetadata(post);
    assert.equal(meta.alternates?.canonical, url);
    assert.equal(meta.description, post.description);

    const [article, trail] = postStructuredData(post)["@graph"];
    assert.equal(article["@type"], "BlogPosting");
    assert.equal(article.headline, post.title);
    assert.equal(article.datePublished, post.published);
    assert.equal(trail["@type"], "BreadcrumbList");

    assert.ok(relatedPosts(post).length > 0);
    assert.ok(!relatedPosts(post).includes(post));
  }
  assert.ok(feed.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.doesNotMatch(feed, BARE_AMPERSAND);
});

test("robots.txt lists the blog sitemap on the live site only", () => {
  process.env.VERCEL_ENV = "production";
  assert.deepEqual(robots().sitemap, [
    "https://www.avalonlabs.ai/sitemap.xml",
    "https://www.avalonlabs.ai/blog/sitemap.xml",
  ]);
  process.env.VERCEL_ENV = "preview";
  assert.equal(robots().sitemap, undefined);
});
