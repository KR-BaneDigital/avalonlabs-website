import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { pageMetadata } from "@/lib/site-metadata";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata = pageMetadata(
  "Join the Avalon Nexus Waitlist | Avalon Labs",
  "Join the Avalon Nexus waitlist and get an email when the all-in-one patient acquisition platform opens to new practices. Free to join.",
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
          <h1 className="page-title mt-4 sm:mt-6">Join the waitlist</h1>
          <p className="mt-4 max-w-md text-base text-muted-foreground leading-relaxed sm:mt-6 sm:text-lg">
            Get the email the day Avalon Nexus opens to new practices, with how
            to get started. Joining is free.
          </p>
        </div>
        <div className="card min-w-0 p-5 sm:p-9">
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
