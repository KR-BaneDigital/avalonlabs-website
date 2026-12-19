import type { ReactNode } from "react";
import { BLOG_PATH } from "@/lib/blog";
import { isSlugLive } from "@/lib/blog-schedule";

/**
 * A link from one article to another. It is a link only while the other article is live, and
 * plain words until then, so an article approved ahead of the one it mentions never sends a
 * reader to a page that is not there.
 */
export function PostLink({
  children,
  to,
}: {
  children: ReactNode;
  /** The other article's slug. */
  to: string;
}) {
  return isSlugLive(to) ? (
    <a href={`${BLOG_PATH}/${to}`}>{children}</a>
  ) : (
    children
  );
}
