import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ARTICLES, draftArticles, findArticle } from "../../content/blog";
import { RELEASE_HOUR, releaseDay } from "../../lib/blog";
import {
  approve,
  approvedDay,
  markRevised,
  nextOpenDay,
  requestEdits,
  type Schedule,
  serialize,
  stateOf,
  unschedule,
} from "../../lib/blog-schedule";

// The blog desk from the command line: records an approval or a change request in
// content/blog/schedule.json, the same record the Blog desk in the master admin writes.
//
//   pnpm blog                              where every article stands
//   pnpm blog approve <slug>               approve: it takes the next open morning
//   pnpm blog approve <slug> --now         approve and put it on the blog today
//   pnpm blog approve <slug> --day 2027-01-05
//   pnpm blog approve all                  approve every draft, in the order written
//   pnpm blog edits <slug> "what to change"
//   pnpm blog revised <slug>               the change is made: back to waiting for a look
//   pnpm blog unschedule <slug>            take back an approval whose day has not come
//
// It changes the file only. The change reaches the site when it is merged.

const FILE = join(process.cwd(), "content", "blog", "schedule.json");

function load(): Schedule {
  return JSON.parse(readFileSync(FILE, "utf8")) as Schedule;
}

function save(schedule: Schedule) {
  writeFileSync(FILE, serialize(schedule));
}

function known(slug: string | undefined) {
  if (!(slug && findArticle(slug))) {
    throw new Error(
      `No article has the address "${slug ?? ""}". Run "pnpm blog" to see them.`
    );
  }
  return slug;
}

function status(schedule: Schedule) {
  const now = new Date();
  const lines = [...ARTICLES].reverse().map((article) => {
    const state = stateOf(article.slug, now, schedule);
    const day = approvedDay(article.slug, schedule) ?? "";
    return `${state.padEnd(10)} ${day.padEnd(11)} ${article.slug}`;
  });
  console.log(lines.join("\n"));
  console.log(
    `\nToday on the blog's clock: ${releaseDay(now)}. Next open morning: ${nextOpenDay(now, schedule)} at ${RELEASE_HOUR} AM New York time.`
  );
}

function run() {
  const [command = "status", target, ...rest] = process.argv.slice(2);
  let schedule = load();
  const now = new Date();

  if (command === "status") {
    status(schedule);
    return;
  }
  if (command === "approve") {
    const dayAt = rest.indexOf("--day");
    const options = {
      day: dayAt >= 0 ? rest[dayAt + 1] : undefined,
      now,
      postNow: rest.includes("--now"),
    };
    const slugs =
      target === "all"
        ? draftArticles(schedule).map((article) => article.slug)
        : [known(target)];
    for (const slug of slugs) {
      schedule = approve(schedule, slug, options);
      console.log(`${slug}: ${approvedDay(slug, schedule)}`);
    }
  } else if (command === "edits") {
    schedule = requestEdits(schedule, known(target), rest.join(" "), now);
  } else if (command === "revised") {
    schedule = markRevised(schedule, known(target), now);
  } else if (command === "unschedule") {
    schedule = unschedule(schedule, known(target), now);
  } else {
    throw new Error(`"${command}" is not something the desk does.`);
  }
  save(schedule);
  status(schedule);
}

try {
  run();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
