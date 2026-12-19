import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, test } from "node:test";
import { isValidElement, type ReactNode } from "react";
import robots from "../app/robots";
import { PostLink } from "../components/blog/post-link";
import {
  ARTICLES,
  approvedPosts,
  blogSitemap,
  deskManifest,
  draftArticles,
  draftPath,
  findArticle,
  findLivePost,
  findPost,
  livePosts,
  POSTS,
  relatedPosts,
} from "../content/blog";
import {
  type Article,
  blogDay,
  blogFeed,
  blogStructuredData,
  coverPath,
  dayAfter,
  isLive,
  postMetadata,
  postPath,
  postStructuredData,
  postUrl,
  postWords,
  readingMinutes,
  releaseDay,
  sharePath,
  wordCount,
} from "../lib/blog";
import {
  approve,
  approvedDay,
  isSlugLive,
  markRevised,
  nextOpenDay,
  requestEdits,
  SCHEDULE,
  type Schedule,
  serialize,
  stateOf,
  unschedule,
} from "../lib/blog-schedule";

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

/** A moment when every approved article is live. */
const LATER = new Date("2999-01-01T12:00:00Z");
/** The four articles the blog opened with. Everything after them carries the full standard. */
const FIRST = new Set([
  "online-booking-medical-practice-decisions",
  "patient-acquisition-first-search-to-first-visit",
  "stop-losing-new-patients-to-phone-tag",
  "which-marketing-brings-patients-in",
]);
const DAILY = ARTICLES.filter((article) => !FIRST.has(article.slug));
/** The first four as approved, and nothing else: a record to try approvals on. */
const OPENING: Schedule = {
  articles: Object.fromEntries(
    Object.entries(SCHEDULE.articles).filter(([slug]) => FIRST.has(slug))
  ),
  version: 1,
};
/** Every article approved: the daily ones a day apart from December 21, in the order written. */
const ALL_APPROVED = [...DAILY].reverse().reduce<Schedule>(
  (schedule, article, i) =>
    approve(schedule, article.slug, {
      day: new Date(Date.UTC(2026, 11, 21 + i)).toISOString().slice(0, 10),
      now: new Date("2026-12-19T18:00:00Z"),
    }),
  OPENING
);
const EVERY = approvedPosts(ALL_APPROVED);

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const CLICKS = /\bclicks?\b/i;
const CLAIMS = /HIPAA[- ]compliant|SOC 2 (certified|compliant)|guarantee/i;
const COMING_SOON = /coming soon/i;
const ALREADY_LIVE = /already live/;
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
  /** Addresses in plain links. */
  links: string[];
  /** Slugs of other articles, linked the safe way with PostLink. */
  posts: string[];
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
  if (
    isValidElement<{ children?: ReactNode; href?: string; to?: string }>(node)
  ) {
    if (typeof node.type === "string") {
      found.tags.set(node.type, (found.tags.get(node.type) ?? 0) + 1);
    }
    if (typeof node.props.href === "string") {
      found.links.push(node.props.href);
    }
    if (node.type === PostLink && typeof node.props.to === "string") {
      found.posts.push(node.props.to);
    }
    walk(node.props.children, found);
  }
}

function read(post: Article) {
  const found: Found = {
    links: [],
    posts: [],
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

test("every article has an address and search text that fit", () => {
  assert.ok(ARTICLES.length >= 4);
  for (const field of ["slug", "title", "seoTitle", "description"] as const) {
    assert.equal(
      new Set(ARTICLES.map((article) => article[field])).size,
      ARTICLES.length,
      `two articles share a ${field}`
    );
  }
  for (const post of ARTICLES) {
    assert.match(post.slug, SLUG, post.slug);
    assert.ok(!("published" in post), `${post.slug} carries its own day`);
    if (post.updated) {
      assert.match(post.updated, DAY, post.slug);
    }
    assert.ok(post.seoTitle.length <= 50, `${post.slug} title is too long`);
    assert.ok(
      post.description.length >= 110 && post.description.length <= 160,
      `${post.slug} description is ${post.description.length} characters`
    );
    assert.ok(post.keyPoints.length >= 3 && post.keyPoints.length <= 5);
    assert.ok(post.coverAlt.length > 20, post.slug);
    assert.ok(readingMinutes(post) >= 3, `${post.slug} is very short`);
    assert.equal(findArticle(post.slug), post);
  }
  for (const post of EVERY) {
    assert.match(post.published, DAY, post.slug);
    if (post.updated) {
      assert.ok(post.updated >= post.published, post.slug);
    }
  }
});

test("section anchors are unique and safe to link to", () => {
  for (const post of ARTICLES) {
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

test("links inside articles never lead to a page that is not there", () => {
  for (const post of ARTICLES) {
    const { links, posts } = read(post);
    assert.ok(
      links.length + posts.length >= 2,
      `${post.slug} has too few links`
    );
    // plain links go to the site's own pages, which are always there
    for (const link of links.filter((href) => href.startsWith("/"))) {
      assert.ok(SITE_PAGES.has(link), `${post.slug} links to ${link}`);
    }
    // another article is linked with PostLink, which is plain words until that article is live
    for (const slug of posts) {
      assert.ok(findArticle(slug), `${post.slug} names ${slug}`);
      assert.notEqual(slug, post.slug, `${post.slug} links to itself`);
    }
    assert.ok(
      links.includes("/waitlist"),
      `${post.slug} does not point to the waitlist`
    );
  }
});

test("a link to another article is plain words until that article is live", () => {
  Reflect.deleteProperty(process.env, "VERCEL_ENV");
  Reflect.deleteProperty(process.env, "VERCEL");
  Reflect.deleteProperty(process.env, "BLOG_PREVIEW_DAY");
  // one of the first four: approved, with a day long past
  const [slug] = FIRST;
  const live = findPost(slug);
  assert.ok(live);
  const shown = PostLink({ children: "words", to: live.slug });
  assert.ok(isValidElement<{ href: string }>(shown));
  assert.equal(shown.type, "a");
  assert.equal(shown.props.href, postPath(live));
  assert.equal(PostLink({ children: "words", to: "no-such-article" }), "words");
  for (const draft of draftArticles()) {
    assert.equal(PostLink({ children: "words", to: draft.slug }), "words");
  }
});

test("articles keep the site's writing rules", () => {
  for (const post of ARTICLES) {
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
  for (const post of ARTICLES) {
    for (const picture of [coverPath(post), sharePath(post)]) {
      assert.ok(
        existsSync(join(process.cwd(), "public", picture)),
        `${picture} is missing`
      );
    }
  }
});

test("search data names every approved article once", () => {
  assert.deepEqual(livePosts(LATER), POSTS);
  assert.deepEqual(livePosts(LATER, ALL_APPROVED), EVERY);
  assert.equal(EVERY.length, ARTICLES.length);
  const feed = blogFeed(EVERY);
  const map = blogSitemap(LATER, ALL_APPROVED).map((entry) => entry.url);
  const blog = blogStructuredData(EVERY);
  assert.equal(map.length, EVERY.length + 1);
  assert.equal(new Set(map).size, map.length);
  assert.equal(blog.blogPost.length, EVERY.length);
  for (const post of EVERY) {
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

    const related = relatedPosts(post, LATER, ALL_APPROVED);
    assert.ok(related.length > 0);
    assert.ok(!related.some((other) => other.slug === post.slug));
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
  const out = livePosts(eve, ALL_APPROVED);
  assert.equal(out.length, EVERY.length - DAILY.length);
  const feed = blogFeed(out);
  const map = blogSitemap(eve, ALL_APPROVED).map((entry) => entry.url);
  assert.equal(map.length, out.length + 1);
  for (const post of DAILY) {
    assert.equal(
      findLivePost(post.slug, eve, ALL_APPROVED),
      undefined,
      post.slug
    );
    assert.ok(!map.includes(postUrl(post)), post.slug);
    assert.ok(!feed.includes(postUrl(post)), post.slug);
  }
  for (const post of out) {
    assert.equal(findLivePost(post.slug, eve, ALL_APPROVED)?.slug, post.slug);
    for (const other of relatedPosts(post, eve, ALL_APPROVED)) {
      assert.ok(isLive(other, eve), `${post.slug} offers ${other.slug} early`);
    }
  }
  // the first daily article joins them at 6 AM, and one more each morning after
  assert.equal(
    livePosts(new Date("2026-12-21T11:00:00Z"), ALL_APPROVED).length,
    out.length + 1
  );
  // the last one is out on the morning of its own day, however many there are
  const lastMorning = new Date(Date.UTC(2026, 11, 21 + DAILY.length - 1, 11));
  assert.equal(livePosts(lastMorning, ALL_APPROVED).length, EVERY.length);
  assert.equal(
    livePosts(new Date(lastMorning.getTime() - 1000), ALL_APPROVED).length,
    EVERY.length - 1
  );
});

test("only a preview, or a copy outside Vercel, can look ahead", () => {
  const now = new Date("2026-12-21T02:00:00Z");
  process.env.VERCEL = "1";
  process.env.VERCEL_ENV = "production";
  process.env.BLOG_PREVIEW_DAY = "2030-01-01";
  assert.equal(blogDay(now), "2026-12-20");
  process.env.VERCEL_ENV = "preview";
  assert.deepEqual(livePosts(now, ALL_APPROVED), EVERY);
  // looking ahead never shows a draft: only an approval gives an article a day
  assert.deepEqual(livePosts(now), POSTS);
  assert.equal(releaseDay(now), "2026-12-20");
  Reflect.deleteProperty(process.env, "VERCEL");
  Reflect.deleteProperty(process.env, "VERCEL_ENV");
  assert.equal(blogDay(now), "2030-01-01");
});

test("each daily article meets the standard a machine can check", () => {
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

test("a draft shows nowhere until it is approved", () => {
  Reflect.deleteProperty(process.env, "VERCEL_ENV");
  Reflect.deleteProperty(process.env, "VERCEL");
  Reflect.deleteProperty(process.env, "BLOG_PREVIEW_DAY");
  const drafts = draftArticles(OPENING);
  assert.deepEqual(
    drafts.map((article) => article.slug),
    [...DAILY].reverse().map((article) => article.slug)
  );
  const out = livePosts(LATER, OPENING);
  const feed = blogFeed(out);
  const map = blogSitemap(LATER, OPENING).map((entry) => entry.url);
  assert.equal(out.length, FIRST.size);
  for (const draft of drafts) {
    assert.equal(stateOf(draft.slug, LATER, OPENING), "review");
    assert.equal(isSlugLive(draft.slug, LATER, OPENING), false);
    assert.equal(findLivePost(draft.slug, LATER, OPENING), undefined);
    assert.ok(!map.includes(postUrl(draft)), draft.slug);
    assert.ok(!feed.includes(postUrl(draft)), draft.slug);
  }
  // the record on file follows the same rule: whatever it has not approved is not live
  for (const draft of draftArticles()) {
    assert.equal(findPost(draft.slug), undefined, draft.slug);
    assert.equal(findLivePost(draft.slug, LATER), undefined, draft.slug);
  }
});

test("an approved article takes the next open morning by itself", () => {
  const [first, second, third] = draftArticles(OPENING).map(
    (article) => article.slug
  );
  // Saturday December 19, 1 PM in New York
  const now = new Date("2026-12-19T18:00:00Z");
  assert.equal(releaseDay(now), "2026-12-19");
  assert.equal(nextOpenDay(now, OPENING), "2026-12-20");

  let record = approve(OPENING, first, { now });
  assert.equal(approvedDay(first, record), "2026-12-20");
  assert.equal(stateOf(first, now, record), "scheduled");
  assert.equal(isSlugLive(first, now, record), false);
  assert.equal(
    isSlugLive(first, new Date("2026-12-20T11:00:00Z"), record),
    true
  );

  // the next approval takes the morning after, and so on: one article a day
  record = approve(record, second, { now });
  assert.equal(approvedDay(second, record), "2026-12-21");
  assert.equal(nextOpenDay(now, record), "2026-12-22");

  // approving and posting at once puts it on the blog today
  record = approve(record, third, { now, postNow: true });
  assert.equal(approvedDay(third, record), "2026-12-19");
  assert.equal(stateOf(third, now, record), "live");
  assert.equal(nextOpenDay(now, record), "2026-12-22");
  assert.ok(
    livePosts(now, record).some((post) => post.slug === third),
    "an article posted at once is on the blog"
  );

  // before 6 AM the coming morning is still open
  assert.equal(
    nextOpenDay(new Date("2026-12-23T07:00:00Z"), OPENING),
    "2026-12-23"
  );
  assert.equal(dayAfter("2026-12-31"), "2027-01-01");

  // a day by hand must be a real day, today or later, and a live article keeps its day
  assert.throws(() => approve(OPENING, first, { day: "2026-12-18", now }));
  assert.throws(() => approve(OPENING, first, { day: "soon", now }));
  assert.throws(() => approve(record, third, { now }), ALREADY_LIVE);
  assert.equal(
    approvedDay(first, approve(OPENING, first, { day: "2027-01-05", now })),
    "2027-01-05"
  );
});

test("a change request takes an article off the schedule until it is approved again", () => {
  const [slug] = draftArticles(OPENING).map((article) => article.slug);
  const now = new Date("2026-12-19T18:00:00Z");
  const approved = approve(OPENING, slug, { now });

  const asked = requestEdits(approved, slug, "  Shorten the opening.  ", now);
  assert.equal(stateOf(slug, now, asked), "edits");
  assert.equal(approvedDay(slug, asked), undefined);
  assert.equal(asked.articles[slug].edits, "Shorten the opening.");
  assert.equal(isSlugLive(slug, LATER, asked), false);
  assert.throws(() => requestEdits(approved, slug, "   ", now));

  const revised = markRevised(asked, slug, now);
  assert.equal(stateOf(slug, now, revised), "review");
  assert.equal(revised.articles[slug].edits, undefined);
  assert.ok(revised.articles[slug].revisedAt);
  assert.throws(() => markRevised(revised, slug, now));

  // a live article stays on the blog while a change is asked for
  const [live] = FIRST;
  const fix = requestEdits(OPENING, live, "Fix the second heading.", now);
  assert.equal(stateOf(live, now, fix), "live");
  assert.equal(approvedDay(live, fix), approvedDay(live, OPENING));
  assert.equal(fix.articles[live].edits, "Fix the second heading.");

  // an approval can be taken back until its morning comes
  const back = unschedule(approved, slug, now);
  assert.equal(stateOf(slug, now, back), "review");
  assert.throws(() => unschedule(OPENING, live, now));
});

test("the approval record on file is well formed", () => {
  const file = readFileSync(
    join(process.cwd(), "content", "blog", "schedule.json"),
    "utf8"
  );
  assert.equal(file, serialize(SCHEDULE), "save the record with pnpm blog");
  assert.equal(SCHEDULE.version, 1);
  for (const [slug, entry] of Object.entries(SCHEDULE.articles)) {
    assert.ok(findArticle(slug), `${slug} is not an article`);
    if (entry.publish !== undefined) {
      assert.match(entry.publish, DAY, slug);
      assert.equal(approvedDay(slug), entry.publish, slug);
    }
    // the repository is public: a role, never a name or an address
    assert.ok(!JSON.stringify(entry).includes("@"), slug);
  }
  for (const slug of FIRST) {
    assert.ok(approvedDay(slug), `${slug} lost its day`);
  }
});

test("the desk list says where every article stands", () => {
  const now = new Date("2026-12-19T18:00:00Z");
  const [first] = draftArticles(OPENING).map((article) => article.slug);
  const record = requestEdits(
    approve(OPENING, first, { now }),
    DAILY[0].slug,
    "Add an example.",
    now
  );
  const desk = deskManifest(now, record);
  assert.equal(desk.today, "2026-12-19");
  assert.equal(desk.nextOpenDay, "2026-12-21");
  assert.equal(desk.articles.length, ARTICLES.length);
  assert.equal(
    new Set(desk.articles.map((item) => item.slug)).size,
    ARTICLES.length
  );
  const row = (slug: string) =>
    desk.articles.find((item) => item.slug === slug);
  assert.equal(row(first)?.state, "scheduled");
  assert.equal(row(first)?.day, "2026-12-20");
  assert.equal(row(DAILY[0].slug)?.state, "edits");
  assert.equal(row(DAILY[0].slug)?.note, "Add an example.");
  for (const item of desk.articles) {
    const article = findArticle(item.slug);
    assert.ok(article);
    assert.equal(item.title, article.title);
    assert.equal(
      item.preview,
      item.state === "live"
        ? postUrl(article)
        : `https://www.avalonlabs.ai${draftPath(article)}`
    );
    assert.ok(item.cover.startsWith("https://www.avalonlabs.ai/blog-media/"));
  }
  // drafts come first, in the order written
  assert.equal(desk.articles[0].state === "live", false);
});
