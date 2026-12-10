# Avalon Nexus website

Avalon Labs LLC publishes the Avalon Nexus product website at https://www.avalonlabs.ai. Practice teams sign in at https://nexus.avalonlabs.ai/login.

## Public experience

- Home: practice software positioning, illustrative interactive booking, workflow overview, practice models, integration direction, AI roadmap and FAQs.
- `/nexus` introduces the platform and interactive booking preview. Legacy platform links redirect here.
- `/integrations`: DrChrono first, live scheduling still under validation; planned advertising and other practice integrations.
- `/services`: custom websites, landing pages, acquisition and assisted operations.
- `/security`: implemented foundations, activation requirements and truthful assurance status.
- `/waitlist` collects business contact details and launch email consent. Legacy demo links redirect here.
- `/privacy` and `/terms`: public website and inquiry practices, separate from patient-data service agreements.

The homepage uses Avalon Labs branding and an animated example of a booking in Avalon Nexus. The interactive calendar on the product page uses illustrative providers and appointment times.

## Waitlist and demo requests

The browser posts to this site's `/api/demo-requests`. The server forwards only the business inquiry JSON to the fixed Avalon Nexus `https://nexus.avalonlabs.ai/api/demo-requests` endpoint. No browser cookies or authorization headers are forwarded. Avalon Nexus validates, rate limits, deduplicates by submission key, saves the request in Postgres and records a platform event. Staff manage follow-up in [Waitlist & Demos](https://nexus.avalonlabs.ai/admin/demo-requests). Repeat waitlist signups retain the original attribution and consent.

The website enforces origin, content type, consent, honeypot and streamed body-size checks. Production submissions are disabled on preview deployments. It returns success only after the portal confirms a saved signup or demo request, with retry-safe handling of uncertain responses. Automated tests mock the upstream; a live verification uses an explicitly labeled synthetic business inquiry.

Session storage preserves first-touch business-inquiry attribution across website pages. Only recognized campaign identifiers and sanitized landing/referrer URLs are sent. Unknown query parameters and fragments are excluded. No third-party advertising, analytics or session-replay script is introduced.

Waitlist and demo-request notifications are active for kyle@banedigital.com. The central portal saves a durable outbox entry with each new request, and the website's signed internal endpoint sends a fixed, minimal email through the existing Resend account. Only an opaque reference and a fixed template cross this boundary. Provider acceptance is tracked in the admin inbox. Existing company-email forwarding is retained. A separate five-minute website monitor alerts Kyle when the portal health check fails.

## Release checks

Run `npm test`, `npm run build` and `npm run typecheck`. Use the existing pnpm lockfile for Vercel dependency installation. Check all eight public pages, sitemap, robots, social image, native form validation, preview interaction, mobile menu and Nexus sign-in destination. Non-production must return noindex metadata/header and disallow robots. Production canonicals use `https://www.avalonlabs.ai`.

Avalon Nexus controls practice onboarding, patient intake and EHR access. The public website collects business inquiries only.
