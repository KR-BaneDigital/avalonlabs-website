import ledger from "@/content/blog/schedule.json";
import { blogDay, dayAfter, releaseDay } from "@/lib/blog";

// The approval record: content/blog/schedule.json. An article shows on the blog only once this
// record gives it a day, and the day only comes from an approval. The Blog desk in the Avalon
// Nexus master admin writes the record, and so does `pnpm blog` (tools/blog/desk.ts).
//
// The repository is public. The record holds a role in `by`, never a name or an email address.

export interface Approval {
  /** When the approval was given, as an ISO time. */
  approvedAt?: string;
  /** Who approved: a role such as "owner". Never a name or an email address. */
  by?: string;
  /** What to change, in the reviewer's words. Present while a change request is open. */
  edits?: string;
  /** The day the article goes live, as YYYY-MM-DD. Present once the article is approved. */
  publish?: string;
  /** When the change request was made, as an ISO time. */
  requestedAt?: string;
  /** When the article last changed in answer to a change request, as an ISO time. */
  revisedAt?: string;
}

export interface Schedule {
  articles: Record<string, Approval>;
  version: number;
}

/**
 * Where an article stands. "review" is waiting for a first or a second look, "edits" has an open
 * change request, "scheduled" is approved with a day still to come, "live" is on the blog.
 */
export type ArticleState = "edits" | "live" | "review" | "scheduled";

export const SCHEDULE = ledger as Schedule;

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function isDay(value: unknown): value is string {
  return (
    typeof value === "string" &&
    DAY.test(value) &&
    !Number.isNaN(Date.parse(`${value}T00:00:00Z`))
  );
}

export function approvalOf(slug: string, schedule: Schedule = SCHEDULE) {
  return schedule.articles[slug] ?? {};
}

/** The article's day, when it has been approved. A day that is not a real date counts as none. */
export function approvedDay(slug: string, schedule: Schedule = SCHEDULE) {
  const day = approvalOf(slug, schedule).publish;
  return isDay(day) ? day : undefined;
}

/** True once the article is approved and its day has come on the blog's clock. */
export function isSlugLive(
  slug: string,
  now = new Date(),
  schedule: Schedule = SCHEDULE
) {
  const day = approvedDay(slug, schedule);
  return day !== undefined && day <= blogDay(now);
}

export function stateOf(
  slug: string,
  now = new Date(),
  schedule: Schedule = SCHEDULE
): ArticleState {
  const day = approvedDay(slug, schedule);
  if (day !== undefined) {
    return day <= releaseDay(now) ? "live" : "scheduled";
  }
  return approvalOf(slug, schedule).edits ? "edits" : "review";
}

/**
 * The next morning with no article: the first day after today, on the blog's clock, that no
 * approved article has. One article a day, in the order they were approved.
 */
export function nextOpenDay(now = new Date(), schedule: Schedule = SCHEDULE) {
  const taken = new Set(
    Object.keys(schedule.articles).map((slug) => approvedDay(slug, schedule))
  );
  let day = dayAfter(releaseDay(now));
  while (taken.has(day)) {
    day = dayAfter(day);
  }
  return day;
}

function withEntry(schedule: Schedule, slug: string, entry: Approval) {
  return {
    ...schedule,
    articles: { ...schedule.articles, [slug]: entry },
  };
}

function withoutRequest(entry: Approval) {
  const { edits: _edits, requestedAt: _requestedAt, ...kept } = entry;
  return kept;
}

export interface ApproveOptions {
  /** A role such as "owner". Never a name or an email address. */
  by?: string;
  /** A day chosen by hand, today or later. Without it the article takes the next open morning. */
  day?: string;
  now?: Date;
  /** Put the article on the blog today, at once. */
  postNow?: boolean;
}

/** Approves an article and gives it its day. An article that is live keeps the day it has. */
export function approve(
  schedule: Schedule,
  slug: string,
  { by = "owner", day, now = new Date(), postNow = false }: ApproveOptions = {}
): Schedule {
  if (stateOf(slug, now, schedule) === "live") {
    throw new Error(`${slug} is already live.`);
  }
  const today = releaseDay(now);
  if (day !== undefined && !(isDay(day) && day >= today)) {
    throw new Error(`${day} is not a day from ${today} on, as YYYY-MM-DD.`);
  }
  const { revisedAt: _revisedAt, ...kept } = withoutRequest(
    approvalOf(slug, schedule)
  );
  return withEntry(schedule, slug, {
    ...kept,
    approvedAt: now.toISOString(),
    by,
    publish: postNow ? today : (day ?? nextOpenDay(now, schedule)),
  });
}

/**
 * Records what to change. An article that is not live yet loses its day until it is approved
 * again; a live article stays where it is and carries the request.
 */
export function requestEdits(
  schedule: Schedule,
  slug: string,
  note: string,
  now = new Date()
): Schedule {
  const edits = note.trim();
  if (!edits) {
    throw new Error("Say what to change.");
  }
  const entry = approvalOf(slug, schedule);
  const live = stateOf(slug, now, schedule) === "live";
  const {
    approvedAt: _approvedAt,
    by: _by,
    publish: _publish,
    ...draft
  } = entry;
  return withEntry(schedule, slug, {
    ...(live ? entry : draft),
    edits,
    requestedAt: now.toISOString(),
  });
}

/** Closes a change request once the article has been changed: it waits for another look. */
export function markRevised(
  schedule: Schedule,
  slug: string,
  now = new Date()
): Schedule {
  const entry = approvalOf(slug, schedule);
  if (!entry.edits) {
    throw new Error(`${slug} has no open change request.`);
  }
  return withEntry(schedule, slug, {
    ...withoutRequest(entry),
    revisedAt: now.toISOString(),
  });
}

/** Takes back an approval whose day has not come. The article waits for review again. */
export function unschedule(
  schedule: Schedule,
  slug: string,
  now = new Date()
): Schedule {
  if (stateOf(slug, now, schedule) !== "scheduled") {
    throw new Error(`${slug} is not waiting for its day.`);
  }
  const {
    approvedAt: _approvedAt,
    by: _by,
    publish: _publish,
    ...kept
  } = approvalOf(slug, schedule);
  return withEntry(schedule, slug, kept);
}

/** The record as it is saved: slugs in order, two spaces, a final line break. */
export function serialize(schedule: Schedule) {
  const articles: Record<string, Approval> = {};
  for (const slug of Object.keys(schedule.articles).sort()) {
    const entry = schedule.articles[slug];
    const sorted: Record<string, string> = {};
    for (const key of Object.keys(entry).sort()) {
      const value = entry[key as keyof Approval];
      if (value !== undefined) {
        sorted[key] = value;
      }
    }
    if (Object.keys(sorted).length > 0) {
      articles[slug] = sorted;
    }
  }
  return `${JSON.stringify({ articles, version: schedule.version }, null, 2)}\n`;
}
