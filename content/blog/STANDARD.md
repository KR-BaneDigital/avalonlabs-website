# The daily blog: how it runs and the standard every article meets

The blog publishes one article a day. This file is the rulebook for whoever writes them, person or AI. The topic list is in `PLAN.md` beside it.

## How it runs

- **Nothing shows without an approval.** An article's file holds its words and no day. It is a draft, on no page, feed or sitemap, until the approval record (`content/blog/schedule.json`) gives it a day. Only an approval writes that day.
- **Approve, or ask for changes.** The owner does both in the Blog desk of the Avalon Nexus master admin, which reads `/blog/desk.json` and writes the approval record. The same can be done here with `pnpm blog` (`tools/blog/desk.ts`). Each draft has a private preview at `/blog/draft/<slug>`: nothing links to it and search engines are told to leave it out.
- **Scheduling is automatic.** An approved article takes the next morning that has no article, one a day, in the order approved. "Approve and post now" puts it on the blog the same day. An approval can be taken back until its morning comes.
- **One article each morning.** An approved article shows from 6:00 AM New York time on its day. Until then its address answers "not found" (`blogDay` and `isLive` in `lib/blog.ts`, `livePosts` in `content/blog/index.ts`, the record's rules in `lib/blog-schedule.ts`).
- **A change request** is saved in the record with the owner's note. An article that is not live loses its day until it is approved again. A live article stays up. When the change is made, `pnpm blog revised <slug>` sends it back for another look.
- **A week is written ahead.** Seven drafts go into one pull request. Merging it shows nothing new: it only puts the drafts where the desk can list them.
- **Seeing approved articles ahead of their day.** A Vercel preview shows every approved article. On your own machine, set `BLOG_PREVIEW_DAY`, for example `BLOG_PREVIEW_DAY=2027-01-31 pnpm dev`. The live site ignores that setting. Neither shows a draft: read drafts at their preview address.
- **The repository is public.** The record holds a role in `by` ("owner"), never a name or an email address, and a change note is readable by anyone who opens the file.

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
8. **Links.** At least two to pages on this site. Link to another article with `<PostLink to="its-slug">`, never a plain link: it is a link once that article is live and plain words until then, so the order of approval never leaves a dead link.
9. **Pictures.** A cover (2000 x 1125, no words) and a share picture (1200 x 630, with the title), drawn with `tools/blog-art`. Do not repeat a drawing used in the six days before.
10. **Skip sooner than fill.** If nothing left in the plan deserves a full article, skip the day and add better topics.

`pnpm test` checks what a machine can check: lengths, the common questions, a list or table in every article, sources for every outside link, safe links between articles, pictures, the words the site does not use, that a draft shows nowhere, and that the approval record is well formed. The rest is judgment: read every article in full before it is shown.

## The weekly run

1. Read the approval record first (`pnpm blog`). Any article marked `edits` comes before new writing: make the change the note asks for, then `pnpm blog revised <slug>`.
2. Read `PLAN.md`. Take the next seven topics that are not written, mixing the lanes. If fewer than fourteen remain, add topics first. Each must be a different question.
3. For each topic: read the primary sources for any outside fact today, write the article file with no day in it, add it at the top of the list in `content/blog/index.ts`, and mark it in `PLAN.md` with its address.
4. Add each article to `tools/blog-art/posts.json`, draw its two pictures (`tools/blog-art/README.md`), and look at every picture.
5. Run `pnpm test`, `pnpm typecheck`, `pnpm exec biome check` on the changed files and `VERCEL_ENV=production pnpm build`. Look at each new draft at `/blog/draft/<slug>` at desktop and phone width.
6. Open a pull request. It holds drafts only, so merging it changes nothing a visitor can see. The owner approves each article in the Blog desk.
