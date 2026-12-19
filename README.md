# Avalon Labs website

Avalon Nexus product and managed marketing website for Avalon Labs LLC at https://www.avalonlabs.ai, deployed from this repository to Vercel. See [current scope and data flow](docs/PRACTICE-SAAS-WEBSITE.md).

## Stack and scope

- Next.js App Router, React, TypeScript, and Tailwind CSS.
- Homepage, interactive illustrative booking, platform, integrations, growth services, security, waitlist, privacy and terms pages.
- Waitlist signups and demo requests are stored in the [Avalon Nexus administrator inbox](https://nexus.avalonlabs.ai/admin/demo-requests), with rate limits, consent checks and retry deduplication.
- Resend receives company inquiries and forwards them to Kyle's mailbox.
- No public website accounts, payments, chatbot, advertising pixels or third-party visitor analytics. Patient records are not part of this website.

## Local development

Use Node.js 24 and pnpm 9.12.3, as declared in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The public pages work without secrets. To exercise the real inbound-email integration, copy `.env.example` to `.env.local` and configure the two server-only Resend values. Never commit credentials or use production credentials in fixtures.

## Validation

```sh
pnpm lint
pnpm test
pnpm build
pnpm audit
```

`pnpm test` runs demo-request and email-forwarding regression tests with mocked network requests; it sends no real messages or leads. The production build includes TypeScript validation. Use `pnpm typecheck` for a separate type check, and `pnpm format` to apply formatting.

## Website content and metadata

- `components/site/saas-sections.tsx`: managed services, common questions and the waitlist callout.
- `components/site/booking-preview.tsx`: illustrative booking interaction, never real appointments.
- `components/site/waitlist-form.tsx` and `app/api/demo-requests/route.ts`: business inquiries to the central inbox.
- `components/nexus/home-sections.tsx`: the homepage's sections and words. `components/nexus/nexus-live.tsx` starts the live hero and product demos from `components/nexus/engine/` (see its README); their styles are in `app/nexus-home.css`.
- `app/globals.css`: brand tokens, fonts and shared components. `.sample-practice` holds the invented practice's own colours for product demos.
- `public/fonts/` (self-hosted, open licence) and `public/nexus/` (films, posters and the page grain).
- `lib/contact.ts`: public inquiry address.
- `lib/site-metadata.ts`: titles, descriptions, canonical origin, and sharing-image metadata.
- `components/site/structured-data.tsx`: company and website JSON-LD.
- `app/opengraph-image.tsx`: social sharing image.
- `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`, and `public/brand/`: Avalon branding.
- `app/manifest.ts`, `app/robots.ts`, and `app/sitemap.ts`: browser and crawler information.
- `app/privacy/page.tsx` and `app/terms/page.tsx`: corporate website policies.

Keep product availability consistent between visible copy, metadata, structured data and sharing images. The platform is in private pilot; planned EHR, AI and marketing integrations must not be presented as generally available. Business inquiries are used for replies and follow-up only. Preview deployments are noindexed and cannot submit real demo requests.

## Blog

The blog lives at `/blog`. It is plain files in this repository: no content system, no database, nothing loaded from outside the site. It publishes one article a day.

- `content/blog/*.tsx`: one file per article (words, headings, common questions, sources, search title and description). `content/blog/index.ts` lists them: drafts, approved and live. `content/blog/schedule.json` is the approval record.
- `content/blog/STANDARD.md`: how the daily blog runs and the standard every article meets. `content/blog/PLAN.md`: the topic list. Read both before writing an article.
- `lib/blog.ts`: the article type, timed release, reading time, page metadata, the article, breadcrumb and common-question JSON-LD, and the RSS feed.
- `app/blog/page.tsx` (the list), `app/blog/[slug]/page.tsx` (an article), `app/blog/draft/[slug]/page.tsx` (the private preview of a draft), `app/blog/desk.json/route.ts` (the list the Blog desk reads), `app/blog/blog.css` (their styles), `components/blog/` (cards and the facts line).
- `app/blog/feed.xml/route.ts` (RSS) and `app/blog/sitemap.ts` (`/blog/sitemap.xml`, listed in `robots.txt` beside the site's own sitemap).
- `public/blog-media/<slug>-cover.jpg` (2000 x 1125, no words) and `public/blog-media/<slug>-share.jpg` (1200 x 630, with the title): finished pictures, drawn with `tools/blog-art` and served as they are.

**Approval, then timed release.** An article's file holds no day. It is a draft, on no page, feed or sitemap, until the approval record `content/blog/schedule.json` gives it one. The owner approves or asks for changes in the Blog desk of the Avalon Nexus master admin, which reads `/blog/desk.json` and writes that record; `pnpm blog` (`tools/blog/desk.ts`) does the same from here. An approved article takes the next morning with no article, or goes up the same day with "post now", and shows from 6:00 AM New York time on its day. Each draft can be read at `/blog/draft/<slug>`, which nothing links to and search engines are told to leave out. A preview deployment shows approved articles ahead of their day. To see them on your own machine, set `BLOG_PREVIEW_DAY`, for example `BLOG_PREVIEW_DAY=2027-01-31 pnpm dev`. The live site ignores that setting. The rules are in `lib/blog-schedule.ts`.

To add an article: follow `content/blog/STANDARD.md`. In short: copy a recent file in `content/blog/`, give it a new `slug` (never change a slug once it is live) and no day, write it, add it to `content/blog/index.ts`, `content/blog/PLAN.md` and `tools/blog-art/posts.json`, and draw its two pictures. `pnpm test` then checks its address, lengths, common questions, links, sources, pictures, feed and sitemap entries, and the words the site does not use. To change an article in substance, set its `updated` day.

Articles follow the same rules as the rest of the site: plain words about what a practice or a patient gains, no invented numbers, customers or results, no compliance claims, and Avalon Nexus described as coming soon. Each article talks about the product only in its closing "Where Avalon Nexus fits" card.

## Email and deployment

The webhook is `POST /api/webhooks/resend`. Production requires `RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET` in Vercel; incoming events must have a valid Resend signature. See [inquiry-email.md](docs/inquiry-email.md) for routing, setup, and testing details.

Push verified changes to `main` to trigger Vercel. Confirm the production build and live pages after deployment. Any email-routing change also requires the forwarding tests and an end-to-end mailbox check.

## Maintenance

Use the committed lockfile for reproducible installs. Before publishing dependency updates, run the validation commands, inspect desktop and mobile layouts, and confirm the email integration. Review audit findings against the actual application; installed packages alone do not establish exploitability.
