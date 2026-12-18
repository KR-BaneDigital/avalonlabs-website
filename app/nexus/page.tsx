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
    title: "Every doctor and office in one calendar",
    copy: "The calendar opens with all doctors and locations together, soonest openings first, with same-day times highlighted. Patients see times before they are asked anything. It runs on your website or any landing page, in your colors and wording.",
    points: [
      "Only the doctors, offices and visit types you approve",
      "Visit lengths, buffers and closures you set",
      "Every request stamped with when it arrived and where it came from",
    ],
  },
  {
    status: "Patient records",
    title: "Staff confirm. Nexus prepares the request.",
    copy: "A request never takes the slot by itself. It reaches staff with past visits, contact preferences and insurance details attached. If more than one patient record could match, staff pick the right one. Nexus rechecks for conflicts when they confirm.",
    points: [
      "Confirm, reschedule or assign follow-up",
      "Record benefits, the evidence and who verified them",
      "Send unclear coverage to a manager",
    ],
  },
  {
    status: "Patient communication",
    title: "Permission for each message, not one checkbox",
    copy: "Reminders are timed from the appointment. Review invitations follow attendance. Permission is kept for each kind of message and each channel, so agreeing to appointment texts covers reminders and nothing else.",
    points: [
      "See which reminders are due or on hold",
      "Route reviews by office or provider",
      "Assign private feedback to a staff member",
    ],
  },
  {
    status: "Practice reporting",
    title: "Reports that end at the attended visit",
    copy: "Each request keeps its source and its outcome: confirmed, attended or missed. Compare offices and providers by the day patients reached out or the day they were seen.",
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
      title="One system from the booking request to the attended visit."
      intro="Nexus runs the booking calendar, the front desk queue, patient messages and reporting on one patient record, alongside your EHR. Here is what each part does, and where it differs from the tools practices usually piece together."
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
