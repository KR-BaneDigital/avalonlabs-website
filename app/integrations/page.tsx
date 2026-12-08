import { ProductPage, FeatureRows } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata(
  "EHR & Marketing Integrations | Avalon Labs",
  "DrChrono is the first EHR connector in development, with a roadmap for practice reporting and marketing integrations.",
  "/integrations"
);
export default function Integrations() {
  return (
    <ProductPage
      eyebrow="Integrations"
      title="A connected practice starts with a dependable calendar."
      intro="Your EHR stays the clinical system of record. Our first connection focuses on appointment availability, staff confirmation and reconciliation with DrChrono."
    >
      <div className="site-wrap pb-16">
        <FeatureRows
          rows={[
            {
              title: "DrChrono",
              status: "First connector — in development",
              copy: "A practice-authorized OAuth connection, with calendar setup mapped to your approved providers, locations and visit types. Live availability is not enabled until the connection has been validated.",
              points: [
                "Guided authorization without sharing a doctor's password",
                "Read-only validation before appointment writes",
                "Patient matching with staff review of ambiguous results",
                "Retry-safe appointment creation and reconciliation are rollout requirements",
              ],
            },
            {
              title: "Your website & landing pages",
              status: "Booking delivery in private pilot",
              copy: "Give campaigns and your main website the same booking experience, with branding and appointment choices controlled for the practice.",
              points: [
                "Embedded widget and hosted booking page",
                "Mobile and desktop layouts",
                "Attribution carried into the booking request",
              ],
            },
            {
              title: "Google Ads & GA4",
              status: "Planned",
              copy: "Connect acquisition reporting to practice outcomes through an explicitly approved data flow. Analytics stays an output, so booking does not depend on an advertising service.",
              points: [
                "Source and campaign attribution",
                "Qualified conversion workflows with privacy review",
                "No default disclosure of patient information to analytics or advertising tools",
              ],
            },
            {
              title: "More practice tools",
              status: "Roadmap",
              copy: "Additional EHRs, Google Business Profile, review tools and patient communications will be prioritized around customer workflows.",
              points: [
                "Vendor-neutral appointment and patient model",
                "Connection health and administrator controls",
                "A written integration scope before rollout",
              ],
            },
          ]}
        />
        <p className="mt-8 text-sm text-muted-foreground">
          Third-party names identify intended integrations; they do not imply
          endorsement or a certified partnership.
        </p>
      </div>
    </ProductPage>
  );
}
