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

## Email and deployment

The webhook is `POST /api/webhooks/resend`. Production requires `RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET` in Vercel; incoming events must have a valid Resend signature. See [inquiry-email.md](docs/inquiry-email.md) for routing, setup, and testing details.

Push verified changes to `main` to trigger Vercel. Confirm the production build and live pages after deployment. Any email-routing change also requires the forwarding tests and an end-to-end mailbox check.

## Maintenance

Use the committed lockfile for reproducible installs. Before publishing dependency updates, run the validation commands, inspect desktop and mobile layouts, and confirm the email integration. Review audit findings against the actual application; installed packages alone do not establish exploitability.
