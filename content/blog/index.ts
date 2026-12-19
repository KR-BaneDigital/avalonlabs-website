import {
  type Article,
  BLOG_PATH,
  coverPath,
  isLive,
  lastChanged,
  type Post,
  postUrl,
  postWords,
  RELEASE_HOUR,
  readingMinutes,
  releaseDay,
} from "@/lib/blog";
import {
  approvalOf,
  approvedDay,
  nextOpenDay,
  SCHEDULE,
  type Schedule,
  stateOf,
} from "@/lib/blog-schedule";
import { SITE_URL } from "@/lib/site-metadata";
import { post as reviewRequests } from "./asking-patients-for-google-reviews";
import { post as voicemailGreeting } from "./closed-hours-voicemail-greeting";
import { post as conditionPages } from "./condition-pages-for-medical-practices";
import { post as googleProfile } from "./google-business-profile-for-medical-practices";
import { post as localRanking } from "./how-google-ranks-local-medical-practices";
import { post as insuranceCheck } from "./insurance-check-before-first-visit";
import { post as callbackRoutine } from "./missed-new-patient-calls-callback-routine";
import { post as newPatientPage } from "./new-patient-page-questions-to-answer";
import { post as onlineBooking } from "./online-booking-medical-practice-decisions";
import { post as patientAcquisition } from "./patient-acquisition-first-search-to-first-visit";
import { post as agencyQuestions } from "./questions-to-ask-a-medical-marketing-agency";
import { post as crawlerFile } from "./robots-txt-ai-crawlers-practice-website";
import { post as phoneTag } from "./stop-losing-new-patients-to-phone-tag";
import { post as linkTags } from "./tagging-links-to-see-where-requests-come-from";
import { post as doctorPage } from "./what-a-doctors-page-should-say";
import { post as aiAssistants } from "./what-ai-assistants-read-about-your-practice";
import { post as marketing } from "./which-marketing-brings-patients-in";
import { post as visitTypes } from "./which-visit-types-to-offer-online-first";

// Every article written for the blog, the newest written first. To add one: write its file in
// this folder (the rules are in STANDARD.md), put its two pictures in public/blog-media/, and add
// it at the top of this list. A new article is a draft: it shows on no page, feed or sitemap
// until the approval record (schedule.json) gives it a day, and then only from that morning.
export const ARTICLES: Article[] = [
  doctorPage,
  linkTags,
  conditionPages,
  visitTypes,
  crawlerFile,
  voicemailGreeting,
  reviewRequests,
  googleProfile,
  agencyQuestions,
  insuranceCheck,
  newPatientPage,
  aiAssistants,
  callbackRoutine,
  localRanking,
  patientAcquisition,
  phoneTag,
  onlineBooking,
  marketing,
];

export function findArticle(slug: string) {
  return ARTICLES.find((article) => article.slug === slug);
}

/** The approved articles with their days, newest first. Among one day, the newest written leads. */
export function approvedPosts(schedule: Schedule = SCHEDULE): Post[] {
  return ARTICLES.flatMap((article) => {
    const published = approvedDay(article.slug, schedule);
    return published ? [{ ...article, published }] : [];
  }).sort((a, b) => b.published.localeCompare(a.published));
}

/** Every approved article, live or waiting for its day. */
export const POSTS: Post[] = approvedPosts();

export function findPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

/** The articles nobody has approved yet, in the order they were written. */
export function draftArticles(schedule: Schedule = SCHEDULE) {
  return ARTICLES.filter(
    (article) => approvedDay(article.slug, schedule) === undefined
  ).reverse();
}

/**
 * The approved articles whose day has come, newest first. Every page, the feed and the sitemap
 * read this list, so a draft, or an article waiting for its day, shows nowhere.
 */
export function livePosts(now = new Date(), schedule: Schedule = SCHEDULE) {
  const posts = schedule === SCHEDULE ? POSTS : approvedPosts(schedule);
  return posts.filter((post) => isLive(post, now));
}

export function findLivePost(
  slug: string,
  now = new Date(),
  schedule: Schedule = SCHEDULE
) {
  return livePosts(now, schedule).find((post) => post.slug === slug);
}

/** Up to two other live articles to read next: the same topic first, then the newest. */
export function relatedPosts(
  post: Pick<Post, "category" | "slug">,
  now = new Date(),
  schedule: Schedule = SCHEDULE
) {
  const others = livePosts(now, schedule).filter(
    (other) => other.slug !== post.slug
  );
  return [
    ...others.filter((other) => other.category === post.category),
    ...others.filter((other) => other.category !== post.category),
  ].slice(0, 2);
}

/** The blog's sitemap: the list page and every live article. */
export function blogSitemap(now = new Date(), schedule: Schedule = SCHEDULE) {
  const posts = livePosts(now, schedule);
  const newest = posts.reduce(
    (latest, post) => (lastChanged(post) > latest ? lastChanged(post) : latest),
    ""
  );
  return [
    { lastModified: newest || undefined, url: `${SITE_URL}${BLOG_PATH}` },
    ...posts.map((post) => ({
      lastModified: lastChanged(post),
      url: postUrl(post),
    })),
  ];
}

/** The private preview of an article that is not live: /blog/draft/<slug>. */
export function draftPath(article: Pick<Article, "slug">) {
  return `${BLOG_PATH}/draft/${article.slug}`;
}

/**
 * Everything the Blog desk needs to list the articles and where each stands: served at
 * /blog/desk.json. Drafts come first in the order they were written, then the approved ones,
 * the newest day first.
 */
export function deskManifest(now = new Date(), schedule: Schedule = SCHEDULE) {
  const approved = approvedPosts(schedule);
  const row = (article: Article) => {
    const state = stateOf(article.slug, now, schedule);
    const record = approvalOf(article.slug, schedule);
    return {
      category: article.category,
      cover: `${SITE_URL}${coverPath(article)}`,
      day: approvedDay(article.slug, schedule) ?? null,
      description: article.description,
      minutes: readingMinutes(article),
      note: record.edits ?? null,
      preview:
        state === "live"
          ? postUrl(article)
          : `${SITE_URL}${draftPath(article)}`,
      requestedAt: record.requestedAt ?? null,
      revisedAt: record.revisedAt ?? null,
      slug: article.slug,
      state,
      title: article.title,
      words: postWords(article),
    };
  };
  return {
    articles: [...draftArticles(schedule), ...approved].map(row),
    name: "Avalon Nexus Blog",
    nextOpenDay: nextOpenDay(now, schedule),
    releaseHour: RELEASE_HOUR,
    site: SITE_URL,
    timeZone: "America/New_York",
    today: releaseDay(now),
    version: 1,
  };
}
