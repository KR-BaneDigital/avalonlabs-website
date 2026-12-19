import {
  BLOG_PATH,
  isLive,
  lastChanged,
  newestFirst,
  type Post,
  postUrl,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site-metadata";
import { post as googleProfile } from "./google-business-profile-for-medical-practices";
import { post as localRanking } from "./how-google-ranks-local-medical-practices";
import { post as insuranceCheck } from "./insurance-check-before-first-visit";
import { post as callbackRoutine } from "./missed-new-patient-calls-callback-routine";
import { post as newPatientPage } from "./new-patient-page-questions-to-answer";
import { post as onlineBooking } from "./online-booking-medical-practice-decisions";
import { post as patientAcquisition } from "./patient-acquisition-first-search-to-first-visit";
import { post as agencyQuestions } from "./questions-to-ask-a-medical-marketing-agency";
import { post as phoneTag } from "./stop-losing-new-patients-to-phone-tag";
import { post as aiAssistants } from "./what-ai-assistants-read-about-your-practice";
import { post as marketing } from "./which-marketing-brings-patients-in";

// Every article on the blog, live or waiting for its day. To add one: write its file in this
// folder (the rules are in STANDARD.md), put its two pictures in public/blog-media/, and add it
// to this list. The newest shows first, and among articles from the same day the first in
// FEATURED_ORDER leads. An article with a later day shows nowhere until that morning.
const FEATURED_ORDER = [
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

export const POSTS: Post[] = newestFirst(FEATURED_ORDER).sort(
  (a, b) =>
    b.published.localeCompare(a.published) ||
    FEATURED_ORDER.indexOf(a) - FEATURED_ORDER.indexOf(b)
);

export function findPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

/**
 * The articles whose day has come, newest first. POSTS also holds the ones that are waiting:
 * every page, the feed and the sitemap read this list, so a waiting article shows nowhere.
 */
export function livePosts(now = new Date()) {
  return POSTS.filter((post) => isLive(post, now));
}

export function findLivePost(slug: string, now = new Date()) {
  return livePosts(now).find((post) => post.slug === slug);
}

/** Up to two other live articles to read next: the same topic first, then the newest. */
export function relatedPosts(post: Post, now = new Date()) {
  const others = livePosts(now).filter((other) => other.slug !== post.slug);
  return [
    ...others.filter((other) => other.category === post.category),
    ...others.filter((other) => other.category !== post.category),
  ].slice(0, 2);
}

/** The blog's sitemap: the list page and every live article. */
export function blogSitemap(now = new Date()) {
  const posts = livePosts(now);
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
