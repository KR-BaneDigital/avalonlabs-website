import { FeatureRows, ProductPage } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "Integrations | Avalon Nexus",
  "Explore planned Avalon Nexus connections for DrChrono scheduling, patient messages, business profiles and campaign reporting.",
  "/integrations"
);

const features = [
  {
    status: "Scheduling · In development",
    title: "DrChrono",
    copy: "We start read-only. During setup, your practice checks Nexus openings against the real schedule before any appointment is offered online.",
    points: [
      "Map providers, offices and visit types",
      "Check blocked time and schedule exceptions",
      "Authorize appointment changes separately, after testing",
    ],
  },
  {
    status: "Patient communication · Planned",
    title: "Podium and phone inquiries",
    copy: "Texts and calls are planned to join the same follow-up list as online requests. You keep your main number and your messaging service.",
    points: [
      "Review available connections with your phone provider",
      "Match inquiries to patient requests when the evidence is clear",
      "Track which channels lead to a visit",
    ],
  },
  {
    status: "Reviews · In development",
    title: "Google Business Profile",
    copy: "Each listing is linked to the right office or provider, so staff see public reviews beside private follow-up.",
    points: [
      "Connect an authorized Google account",
      "Import reviews from verified listings",
      "Track ratings and feedback by location",
    ],
  },
  {
    status: "Attribution · In development",
    title: "Google Ads",
    copy: "Nexus is designed to tie campaign sources to booking outcomes inside the practice. Any external conversion reporting depends on data permissions and platform eligibility.",
    points: [
      "Compare requests, confirmations and attended visits",
      "Review eligible events before enabling exports",
    ],
  },
];

export default function Integrations() {
  return (
    <ProductPage
      eyebrow="Nexus integrations · Coming soon"
      title="Built to connect with the tools you already run."
      intro="Keep your EHR, your phone number and your listings. DrChrono is our first EHR integration, now in development. Messaging, reviews and advertising follow. Your practice authorizes each connection."
    >
      <div className="site-wrap pb-16">
        <FeatureRows rows={features} />
      </div>
    </ProductPage>
  );
}
