import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { DemoForm } from "@/components/site/demo-form";
import { pageMetadata } from "@/lib/site-metadata";
import { CONTACT_EMAIL } from "@/lib/contact";
export const metadata = pageMetadata(
  "Request a Demo | Avalon Labs",
  "Tell us about your practice. Get a walkthrough of booking, calendars, clinic operations and growth services.",
  "/request-demo"
);
export default function DemoPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="site-wrap section-space grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
      >
        <div>
          <p className="eyebrow">A walkthrough, built around you</p>
          <h1 className="mt-5 text-balance text-4xl font-medium leading-tight tracking-tight md:text-5xl">
            Let’s see how your practice fits.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Tell us a little about your team. We’ll show you the current
            platform and discuss what a practical rollout could look like.
          </p>
          <ol className="mt-10 flex flex-col gap-6">
            {[
              "Map your booking and staff workflow",
              "Review your calendar and integration needs",
              "Agree on scope, services and next steps",
            ].map((s, i) => (
              <li className="flex items-start gap-4" key={s}>
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 border-t pt-6">
            <p className="text-sm text-muted-foreground">
              Prefer to start by email?
            </p>
            <a
              className="text-link mt-2 inline-block break-all"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            The platform is in private pilot. Availability and services are
            confirmed in your proposal.
          </p>
        </div>
        <div className="rounded-sm border bg-white/40 p-5 sm:p-8">
          <DemoForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
