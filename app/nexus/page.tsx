import { BookingPreview } from "@/components/site/booking-preview";
import { FeatureRows, ProductPage } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "Avalon Nexus | Practice Software by Avalon Labs",
  "Explore the upcoming Avalon Nexus platform for specialty practices. Try the booking calendar and see how teams can manage requests, insurance and follow-up.",
  "/nexus"
);

const features = [
  {
    status: "Scheduling",
    title: "Let patients pick the time",
    copy: "Put a booking calendar on your website or on a landing page. It carries your colors, your wording and your visit types.",
    points: [
      "Same-day openings across locations",
      "Visit lengths and provider schedules you set",
      "Every request stamped with when it arrived and where it came from",
    ],
  },
  {
    status: "Patient records",
    title: "Give staff the whole picture",
    copy: "Open a request and see past visits, contact preferences and insurance details. If more than one patient record could match, staff pick the right one.",
    points: [
      "Confirm, reschedule or assign follow-up",
      "Record benefits, the evidence and who verified them",
      "Send unclear coverage to a manager",
    ],
  },
  {
    status: "Patient communication",
    title: "Reminders before. Reviews after.",
    copy: "Reminders run around the appointment. Review invitations follow attendance. Preferences are kept per message and per channel.",
    points: [
      "See which reminders are due or on hold",
      "Route reviews by office or provider",
      "Assign private feedback to a staff member",
    ],
  },
  {
    status: "Practice reporting",
    title: "See which marketing becomes visits",
    copy: "Follow a campaign from the first request to the attended visit. Compare offices and providers by the day patients reached out or the day they were seen.",
    points: [
      "Tracked campaigns beside patient-reported referrals",
      "Insurance mix and unresolved cases",
      "AI-assisted summaries of what changed",
    ],
  },
];

export default function Nexus() {
  return (
    <ProductPage
      eyebrow="Avalon Nexus · Coming soon"
      title="Book. Confirm. Remind. Report."
      intro="A patient books on your website. Your team checks coverage and confirms. Reminders go out. Reporting shows which campaign brought them in. One platform, across every provider and location."
    >
      <BookingPreview />
      <div className="site-wrap section-space" id="roadmap">
        <FeatureRows rows={features} />
        <nav aria-label="Explore Nexus" className="mt-10 flex flex-wrap gap-6">
          <a className="text-link" href="/integrations">
            Explore integrations
          </a>
          <a className="text-link" href="/services">
            Managed marketing services
          </a>
          <a className="text-link" href="/security">
            Security and privacy
          </a>
        </nav>
      </div>
    </ProductPage>
  );
}
