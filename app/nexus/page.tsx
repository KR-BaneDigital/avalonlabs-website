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
    title: "Start with the patient’s choice",
    copy: "Offer a booking calendar on your website or a dedicated landing page. Match the colors, language and appointment options to each practice.",
    points: [
      "Show same-day openings across locations",
      "Set visit lengths and provider schedules",
      "Keep a record of when each request arrived and where it came from",
    ],
  },
  {
    status: "Patient records",
    title: "Give staff the full request history",
    copy: "Open a request to see previous visits, contact preferences and insurance details. When more than one patient record could match, staff choose the correct one.",
    points: [
      "Confirm, reschedule or assign follow-up",
      "Record benefits, supporting evidence and the verifier",
      "Refer unclear coverage to a manager",
    ],
  },
  {
    status: "Patient communication",
    title: "Coordinate the next conversation",
    copy: "Plan reminders around the appointment and review invitations around attendance. Keep preferences specific to the message and delivery channel.",
    points: [
      "See which reminders are due or on hold",
      "Manage review destinations by office or provider",
      "Assign private feedback to a staff member for follow-up",
    ],
  },
  {
    status: "Practice reporting",
    title: "See which inquiries become visits",
    copy: "Follow a campaign from the first request through attendance. Compare offices and providers by the date patients reached out or the date they received care.",
    points: [
      "Compare tracked campaigns with patient-reported referrals",
      "Review insurance mix and unresolved cases",
      "Use AI-assisted summaries to identify changes worth investigating",
    ],
  },
];

export default function Nexus() {
  return (
    <ProductPage
      eyebrow="Avalon Nexus · Coming soon"
      title="From appointment request to follow-up"
      intro="A patient finds an opening on your website. Your team checks coverage, confirms the visit and follows up afterward. Nexus brings that work into one place across providers and locations."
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
