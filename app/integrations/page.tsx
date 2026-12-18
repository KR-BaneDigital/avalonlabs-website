import { FeatureRows, ProductPage } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "Integrations | Avalon Nexus",
  "Explore planned Avalon Nexus connections for DrChrono scheduling, patient messages, business profiles and campaign reporting.",
  "/integrations"
);

const features = [
  {
    copy: "We start read-only. During setup, your practice checks Nexus openings against the real schedule before any appointment is offered online.",
    points: [
      "Map providers, offices and visit types",
      "Check blocked time and schedule exceptions",
      "Authorize appointment changes separately, after testing",
    ],
    status: "Scheduling · In development",
    title: "DrChrono",
  },
  {
    copy: "Your doctors keep the schedule they already work from, whichever EHR runs it. After DrChrono, more EHRs are planned, added one at a time and tested with a practice before any patient books through them.",
    points: [
      "Start read-only, checked against your real schedule",
      "Map providers, offices and visit types once",
      "Authorize appointment changes separately, after testing",
    ],
    status: "Scheduling · Planned",
    title: "More EHRs",
  },
  {
    copy: "Your front desk sees whether a patient's coverage is active before confirming the visit, so nobody is surprised at the desk. Nexus is being built to check with the insurer. Your staff still make the call.",
    points: [
      "Checked from the insurance details the patient already entered",
      "Unclear answers stay with your staff to verify",
      "A check never holds up a patient's request",
    ],
    status: "Insurance · Planned",
    title: "Insurance eligibility checks",
  },
  {
    copy: "Patients get confirmations and reminders from a number and an address they recognize as your office. Their replies are planned to reach your front desk beside the request.",
    points: [
      "Text from your office number or a local number in your practice's name",
      "Email from your practice's own domain",
      "Sent only to patients who agreed to that kind of message",
    ],
    status: "Patient communication · Planned",
    title: "Texts and email from your own number and address",
  },
  {
    copy: "See which listing or ad made the phone ring, and which calls became visits. A missed call becomes a follow-up for your front desk, not a lost patient. Your main number and your phone company stay as they are.",
    points: [
      "A separate number for each listing or campaign, ringing your office line",
      "Calls join the same follow-up list as online requests",
      "Calls counted beside online requests in one report",
    ],
    status: "Phone · Planned",
    title: "Call tracking",
  },
  {
    copy: "If your practice already uses Podium, keep it. Its texts and inquiries are planned to join the same follow-up list as online requests.",
    points: [
      "Match inquiries to patient requests when the evidence is clear",
      "Track which channels lead to a visit",
    ],
    status: "Patient communication · Planned",
    title: "Podium",
  },
  {
    copy: "Each listing is linked to the right office or provider, so staff see public reviews beside private follow-up.",
    points: [
      "Connect an authorized Google account",
      "Import reviews from verified listings",
      "Track ratings and feedback by location",
    ],
    status: "Reviews · In development",
    title: "Google Business Profile",
  },
  {
    copy: "Nexus is designed to tie campaign sources to booking outcomes inside the practice. Any external conversion reporting depends on data permissions and platform eligibility.",
    points: [
      "Compare requests, confirmations and attended visits",
      "Review eligible events before enabling exports",
    ],
    status: "Attribution · In development",
    title: "Google Ads",
  },
  {
    copy: "See which Facebook and Instagram campaigns brought patients who showed up, beside Google, in one report. The campaign a patient came from is noted when they book, and Nexus is planned to read each campaign's spend from your ad account.",
    points: [
      "Compare ad spend with requests, confirmations and attended visits",
      "Read-only access to your ad account, granted by your practice",
      "No advertising scripts on the booking form",
    ],
    status: "Attribution · Planned",
    title: "Meta ads",
  },
];

export default function Integrations() {
  return (
    <ProductPage
      eyebrow="Nexus integrations · Coming soon"
      intro="Keep your EHR, your phone number and your listings. DrChrono is our first EHR integration, now in development. More EHRs, insurance checks, messaging, call tracking, reviews and advertising follow. Your practice authorizes each connection."
      title="Built to connect with the tools you already run."
    >
      <div className="site-wrap pb-16">
        <FeatureRows rows={features} />
      </div>
    </ProductPage>
  );
}
