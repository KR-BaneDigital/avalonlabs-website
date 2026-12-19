# The daily blog: how it runs and the standard every article meets

The blog publishes one article a day. This file is the rulebook for whoever writes them, person or AI. The topic list is in `PLAN.md` beside it.

## How it runs

- **One article each morning.** An article shows on the site from 6:00 AM New York time on its `published` day. Until then it is in the code but on no page, feed or sitemap, and its address answers "not found" (`blogDay` and `isLive` in `lib/blog.ts`, `livePosts` in `content/blog/index.ts`).
- **A week is written ahead.** Seven articles, Monday to Sunday, go into one pull request. They reach `main` only on the owner's word. After that nothing needs deploying: each one appears on its own morning.
- **Seeing waiting articles.** A Vercel preview shows every waiting article. On your own machine, set `BLOG_PREVIEW_DAY`, for example `BLOG_PREVIEW_DAY=2027-01-31 pnpm dev`. The live site ignores that setting.
- **Pulling an article before its day.** Remove it from `content/blog/index.ts`, or move its day, in a new pull request.

## What search engines and AI assistants ask for

Read these again before changing the standard. They change.

- Google, [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): its AI answers use the same ranking and quality systems as ordinary search. What counts is content that is unique, useful, accurate and current, on pages that are clearly organized and can be crawled. No special file, markup or "AI wording" is needed. Pages made for every variation of a search, mainly to rank, are named as a problem.
- Google, [Spam policies: scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies): many pages generated mainly to manipulate rankings, and not to help users, are spam, however they are made. This is the risk a daily blog has to stay clear of. The standard below is how.
- OpenAI, [its page on its crawlers](https://developers.openai.com/api/docs/bots): a site appears in ChatGPT search only if `robots.txt` allows `OAI-SearchBot`. This site's `robots.txt` allows every crawler. Keep it that way unless the owner decides otherwise.

## The standard

1. **One real question.** Each article answers one question that an owner, a manager or a front desk lead of a private practice asks. Take it from `PLAN.md`. Never write a second article for the same question in other words.
2. **Something to use today.** A checklist, a script, a worked example, a decision table or a way to count. An article that only explains is not ready.
3. **Answer first.** The first paragraph answers the question in plain words. "In short" holds three to five takeaways. Each heading says what its section answers. "Common questions" holds three to five questions, each with an answer of 30 to 90 words that makes sense by itself.
4. **Facts.** No statistics, studies, customers or results unless a primary source was read on the day of writing and is listed in `sources`. Anything about how Google or an AI product works comes only from that company's own documentation, linked in `sources`. Outside links appear only there.
5. **Voice.** The site's rules: what the practice or the patient gains, in plain words. No slogans. No compliance or legal claims: say "ask your counsel". Competitors by type, never by name. American English. No em-dashes. The word "click" is not used.
6. **The product.** Avalon Nexus appears only in the closing "Where Avalon Nexus fits" card, as coming soon, with a link to `/waitlist`. Planned features are called planned.
7. **Length.** 700 to 1,300 words. Stop when the question is answered.
8. **Links.** At least two to pages on this site. Link only to articles that are live on or before this article's day.
9. **Pictures.** A cover (2000 x 1125, no words) and a share picture (1200 x 630, with the title), drawn with `tools/blog-art`. Do not repeat a drawing used in the six days before.
10. **Skip sooner than fill.** If nothing left in the plan deserves a full article, skip the day and add better topics.

`pnpm test` checks what a machine can check: lengths, the common questions, a list or table in every article, sources for every outside link, links that are live in time, pictures, and the words the site does not use. The rest is judgment: read every article in full before it is shown.

## The weekly run

1. Read `PLAN.md`. Take the next seven topics that are not written, mixing the lanes. If fewer than fourteen remain, add topics first. Each must be a different question.
2. For each topic: read the primary sources for any outside fact today, write the article file, add it to `content/blog/index.ts`, and mark it in `PLAN.md` with its day and address.
3. Add each article to `tools/blog-art/posts.json`, draw its two pictures (`tools/blog-art/README.md`), and look at every picture.
4. Run `pnpm test`, `pnpm typecheck`, `pnpm exec biome check` on the changed files and `VERCEL_ENV=production pnpm build`. With `BLOG_PREVIEW_DAY` set to the last day of the batch, look at the list page and at least two articles at desktop and phone width.
5. Open a pull request and show the owner. Merge only on the owner's word.
