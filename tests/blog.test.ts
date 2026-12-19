import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { afterEach, test } from "node:test";
import { isValidElement, type ReactNode } from "react";
import robots from "../app/robots";
import {
  blogSitemap,
  findLivePost,
  findPost,
  livePosts,
  POSTS,
  relatedPosts,
} from "../content/blog";
import {
  blogDay,
  blogFeed,
  blogStructuredData,
  coverPath,
  isLive,
  type Post,
  postMetadata,
  postPath,
  postStructuredData,
  postUrl,
  postWords,
  readingMinutes,
  sharePath,
  wordCount,
} from "../lib/blog";

const KEPT = ["VERCEL_ENV", "VERCEL", "BLOG_PREVIEW_DAY"] as const;
const before = KEPT.map((name) => process.env[name]);
afterEach(() => {
  KEPT.forEach((name, i) => {
    const value = before[i];
    if (value === undefined) {
      Reflect.deleteProperty(process.env, name);
    } else {
      process.env[name] = value;
    }
  });
});

/** A moment when every article written so far is live. */
const LATER = new Date("2999-01-01T12:00:00Z");
/** The day the blog opened with its first four articles, all live from that day. */
const OPENED = "2026-12-19";
/** The daily articles: everything after the first four. They carry the full standard. */
const DAILY = POSTS.filter((post) => post.published > OPENED);

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const CLICKS = /\bclicks?\b/i;
const CLAIMS = /HIPAA[- ]compliant|SOC 2 (certified|compliant)|guarantee/i;
const COMING_SOON = /coming soon/i;
const HTTPS = /^https:\/\/[a-z0-9.-]+\/\S*$/;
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
  /** How many of each kind of element the article holds: li, table, blockquote and so on. */
  tags: Map<string, number>;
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
    if (typeof node.type === "string") {
      found.tags.set(node.type, (found.tags.get(node.type) ?? 0) + 1);
    }
    if (typeof node.props.href === "string") {
      found.links.push(node.props.href);
    }
    walk(node.props.children, found);
  }
}

function read(post: Post) {
  const found: Found = {
    links: [],
    tags: new Map(),
    text: [
      post.title,
      post.seoTitle,
      post.description,
      post.coverAlt,
      ...post.keyPoints,
      ...(post.questions ?? []).flatMap((item) => [item.question, item.answer]),
      ...(post.sources ?? []).map((source) => source.label),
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
  for (const field of ["slug", "title", "seoTitle", "description"] as const) {
    assert.equal(
      new Set(POSTS.map((post) => post[field])).size,
      POSTS.length,
      `two articles share a ${field}`
    );
  }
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
        ![
          "in-short",
          "where-nexus-fits",
          "keep-reading",
          "contact",
          "common-questions",
          "sources",
        ].includes(id),
        `${post.slug} #${id} is used by the page itself`
      );
    }
  }
});

test("links inside articles point at pages that are live in time", () => {
  for (const post of POSTS) {
    // an article may point at pages of the site and at articles that are live by its own day
    const known = new Set([
      ...SITE_PAGES,
      ...POSTS.filter(
        (other) =>
          other.published <= post.published || other.published <= OPENED
      ).map(postPath),
    ]);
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
  assert.deepEqual(livePosts(LATER), POSTS);
  const feed = blogFeed(POSTS);
  const map = blogSitemap(LATER).map((entry) => entry.url);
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

    const graph: Record<string, unknown>[] = postStructuredData(post)["@graph"];
    const [article, trail, questions] = graph;
    assert.equal(article["@type"], "BlogPosting");
    assert.equal(article.headline, post.title);
    assert.equal(article.datePublished, post.published);
    assert.equal(trail["@type"], "BreadcrumbList");
    assert.equal(questions?.["@type"], post.questions ? "FAQPage" : undefined);

    assert.ok(relatedPosts(post, LATER).length > 0);
    assert.ok(!relatedPosts(post, LATER).includes(post));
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

test("an article shows nowhere until 6 AM New York time on its day", () => {
  Reflect.deleteProperty(process.env, "VERCEL_ENV");
  Reflect.deleteProperty(process.env, "VERCEL");
  Reflect.deleteProperty(process.env, "BLOG_PREVIEW_DAY");
  // winter: New York is five hours behind UTC, so 6 AM there is 11:00 UTC
  assert.equal(blogDay(new Date("2026-12-21T10:59:59Z")), "2026-12-20");
  assert.equal(blogDay(new Date("2026-12-21T11:00:00Z")), "2026-12-21");
  // summer: four hours behind, so 6 AM is 10:00 UTC
  assert.equal(blogDay(new Date("2027-07-01T09:59:59Z")), "2027-06-30");
  assert.equal(blogDay(new Date("2027-07-01T10:00:00Z")), "2027-07-01");

  const day = { published: "2026-12-21" };
  assert.equal(isLive(day, new Date("2026-12-21T10:59:59Z")), false);
  assert.equal(isLive(day, new Date("2026-12-21T11:00:00Z")), true);

  // the evening before the first daily article: only the first four are out
  const eve = new Date("2026-12-21T02:00:00Z");
  const out = livePosts(eve);
  assert.equal(out.length, POSTS.length - DAILY.length);
  const feed = blogFeed(out);
  const map = blogSitemap(eve).map((entry) => entry.url);
  assert.equal(map.length, out.length + 1);
  for (const post of DAILY) {
    assert.equal(findLivePost(post.slug, eve), undefined, post.slug);
    assert.ok(!map.includes(postUrl(post)), post.slug);
    assert.ok(!feed.includes(postUrl(post)), post.slug);
  }
  for (const post of out) {
    assert.equal(findLivePost(post.slug, eve), post);
    for (const other of relatedPosts(post, eve)) {
      assert.ok(isLive(other, eve), `${post.slug} offers ${other.slug} early`);
    }
  }
});

test("only a preview, or a copy outside Vercel, can look ahead", () => {
  const now = new Date("2026-12-21T02:00:00Z");
  process.env.VERCEL = "1";
  process.env.VERCEL_ENV = "production";
  process.env.BLOG_PREVIEW_DAY = "2030-01-01";
  assert.equal(blogDay(now), "2026-12-20");
  process.env.VERCEL_ENV = "preview";
  assert.deepEqual(livePosts(now), POSTS);
  Reflect.deleteProperty(process.env, "VERCEL");
  Reflect.deleteProperty(process.env, "VERCEL_ENV");
  assert.equal(blogDay(now), "2030-01-01");
});

test("each daily article meets the standard a machine can check", () => {
  assert.equal(
    new Set(DAILY.map((post) => post.published)).size,
    DAILY.length,
    "two daily articles share a day"
  );
  for (const post of DAILY) {
    const words = postWords(post);
    assert.ok(words >= 700 && words <= 1400, `${post.slug} is ${words} words`);

    // something to use today: a list of four or more points, or a table
    const { links, tags } = read(post);
    assert.ok(
      (tags.get("li") ?? 0) >= 4 || (tags.get("table") ?? 0) >= 1,
      `${post.slug} has no list or table`
    );

    const questions = post.questions ?? [];
    assert.ok(
      questions.length >= 3 && questions.length <= 5,
      `${post.slug} has ${questions.length} common questions`
    );
    assert.equal(
      new Set(questions.map((item) => item.question)).size,
      questions.length
    );
    for (const item of questions) {
      assert.ok(item.question.endsWith("?"), `${post.slug}: ${item.question}`);
      const length = wordCount(item.answer);
      assert.ok(
        length >= 30 && length <= 90,
        `${post.slug}: an answer of ${length} words`
      );
    }

    // outside facts are listed under Sources, and the article links out nowhere else
    assert.deepEqual(
      links.filter((link) => !link.startsWith("/")),
      [],
      `${post.slug} links outside the site from its text`
    );
    const sources = post.sources ?? [];
    assert.equal(
      new Set(sources.map((source) => source.href)).size,
      sources.length
    );
    for (const source of sources) {
      assert.match(source.href, HTTPS, post.slug);
      assert.ok(source.label.length > 8, post.slug);
    }
  }
});
