import { newestFirst, type Post } from "@/lib/blog";
import { post as onlineBooking } from "./online-booking-medical-practice-decisions";
import { post as patientAcquisition } from "./patient-acquisition-first-search-to-first-visit";
import { post as phoneTag } from "./stop-losing-new-patients-to-phone-tag";
import { post as marketing } from "./which-marketing-brings-patients-in";

// Every article on the blog. To add one: write its file in this folder, put its two pictures in
// public/blog-media/, and add it to this list. The newest shows first, and among articles from
// the same day the first in FEATURED_ORDER leads.
const FEATURED_ORDER = [patientAcquisition, phoneTag, onlineBooking, marketing];

export const POSTS: Post[] = newestFirst(FEATURED_ORDER).sort(
  (a, b) =>
    b.published.localeCompare(a.published) ||
    FEATURED_ORDER.indexOf(a) - FEATURED_ORDER.indexOf(b)
);

export function findPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}

/** Up to two other articles to read next: the same topic first, then the newest. */
export function relatedPosts(post: Post) {
  const others = POSTS.filter((other) => other.slug !== post.slug);
  return [
    ...others.filter((other) => other.category === post.category),
    ...others.filter((other) => other.category !== post.category),
  ].slice(0, 2);
}
