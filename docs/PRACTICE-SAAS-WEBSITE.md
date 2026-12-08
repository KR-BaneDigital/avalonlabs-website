# Avalon practice SaaS website

December 8, 2026. The owner requested replacing the finance portfolio site with the practice platform's public SaaS website while retaining the Avalon visual identity. The source chat for the former website was **Take over Avalon Labs development**, September 28, 2026. This change was made from **Plan PatientPop Replacement Platform**.

## Public experience

- Home: practice software positioning, illustrative interactive booking, workflow overview, practice models, integration direction, AI roadmap and FAQs.
- `/platform`: private-pilot capabilities and explicitly identified roadmap.
- `/integrations`: DrChrono first, live scheduling still under validation; planned advertising and other practice integrations.
- `/services`: custom websites, landing pages, acquisition and assisted operations.
- `/security`: implemented foundations, activation requirements and truthful assurance status.
- `/request-demo`: business inquiry form with a durable administrative inbox destination.
- `/privacy` and `/terms`: public website and inquiry practices, separate from patient-data service agreements.

The current Avalon mark, cream/teal/gold palette, IBM Plex fonts and rosette artwork are preserved. No final product rebrand was selected. There are no invented testimonials, customer counts, savings claims, partnership badges or SOC 2 certification claims. Illustrative providers and appointment times are explicitly labeled and cannot create appointments.

## Demo flow

The browser posts to this site's `/api/demo-requests`. The server forwards only the business inquiry JSON to the fixed PracticeRelay `/api/demo-requests` endpoint. No browser cookies or authorization headers are forwarded. PracticeRelay validates, rate limits, deduplicates by submission key, saves the request in Postgres and records a platform event. The existing operator portal's Demo requests view owns follow-up.

The website enforces origin, content type, consent, honeypot and streamed body-size checks. Production submissions are disabled on preview deployments. It returns success only after an upstream saved-record reference, with retry-safe handling of uncertain responses. Automated tests mock the upstream; a live verification uses an explicitly labeled synthetic business inquiry.

Session storage preserves first-touch business-inquiry attribution across website pages. Only recognized campaign identifiers and sanitized landing/referrer URLs are sent. Unknown query parameters and fragments are excluded. No third-party advertising, analytics or session-replay script is introduced.

Demo-request notifications are active for kyle@banedigital.com. The central portal saves a durable outbox entry with each new request, and the website's signed internal endpoint sends a fixed, minimal email through the existing Resend account. Only an opaque reference and a fixed template cross this boundary. Provider acceptance is tracked in the admin inbox. Existing company-email forwarding is retained. A separate five-minute website monitor alerts Kyle when the portal health check fails.

## Release checks

Run `npm test`, `npm run build` and `npm run typecheck`. Use the existing pnpm lockfile for Vercel dependency installation. Check all eight public pages, sitemap, robots, social image, native form validation, preview interaction, mobile menu and client sign-in destination. Non-production must return noindex metadata/header and disallow robots. Production canonicals use `https://www.avalonlabs.ai`.

The website does not enable live EHR access or patient intake. Those gates remain owned by the PracticeRelay rollout. Avalon business address and security-notice contact for the unsigned BAA are still unconfirmed; no Bane Digital address is copied into the website or agreement as Avalon's address.
