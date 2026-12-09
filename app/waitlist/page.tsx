import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { pageMetadata } from "@/lib/site-metadata";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata = pageMetadata(
  "Join the Avalon Nexus Waitlist | Avalon Labs",
  "Get an email when Avalon Nexus opens to new practices.",
  "/waitlist"
);

export default function WaitlistPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="site-wrap grid items-start gap-5 py-6 sm:gap-9 sm:py-16 lg:py-24 lg:grid-cols-[1fr_1fr] lg:gap-24"
      >
        <div>
          <p className="eyebrow">Avalon Nexus · Coming soon</p>
          <h1 className="mt-2 text-balance text-3xl sm:mt-5 sm:text-5xl font-medium leading-tight tracking-tight md:text-6xl">
            Join the waitlist
          </h1>
          <p className="mt-2 max-w-md text-base sm:mt-5 sm:text-lg text-muted-foreground leading-relaxed">
            We’ll email you when Avalon Nexus opens to new practices and let you
            know how to get started.
          </p>
        </div>
        <div className="min-w-0 rounded-sm border bg-white/40 p-4 sm:p-8">
          <WaitlistForm />
        </div>
        <p className="text-sm text-muted-foreground lg:col-span-2">
          Questions about Nexus?{" "}
          <a className="text-link break-all" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
