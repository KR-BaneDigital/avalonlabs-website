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
    title: "Patients take an open time instead of waiting for a call",
    copy: "They see every doctor and office in one calendar, soonest openings first, with same-day times highlighted. There is no form to send and wait on. It runs on your website or any landing page, in your colors and wording.",
    points: [
      "Same-day openings shown first, so today’s gaps get seen",
      "Only the doctors, offices and visit types you approve",
      "Every request stamped with when it arrived and where it came from",
    ],
  },
  {
    status: "Patient records",
    title: "Requests your staff can confirm without calling back",
    copy: "Each request arrives with past visits, contact preferences and insurance details. Returning patients are recognized, so there are no duplicate charts. Your staff approve every visit, and Nexus rechecks the schedule so nothing is double booked.",
    points: [
      "Confirm, reschedule or assign follow-up",
      "Record benefits, the evidence and who verified them",
      "Send unclear coverage to a manager",
    ],
  },
  {
    status: "Patient communication",
    title: "Patients reminded, without your staff on the phone",
    copy: "Confirmations go out when staff approve. Reminders are timed from the appointment. Patients only get the kinds of message they agreed to, so a reminder is never mistaken for marketing.",
    points: [
      "See which reminders are due or on hold",
      "Route reviews by office or provider",
      "Assign private feedback to a staff member",
    ],
  },
  {
    status: "Practice reporting",
    title: "Know which marketing brings patients who show up",
    copy: "Each request keeps its source through to attended or missed. Compare offices and doctors by the day patients reached out or the day they were seen, and see which campaigns to keep.",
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
      title="From your website to the first visit, without losing the patient."
      intro="Patients get a real time instead of a callback. Your front desk gets requests that are ready to confirm. You see which marketing brought the patients who showed up. Nexus works alongside the EHR you already use."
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
