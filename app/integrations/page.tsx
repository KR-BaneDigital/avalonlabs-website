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
    copy: "We’re starting with read-only calendar validation. During setup, the practice will compare Nexus openings against its actual schedule before offering appointments online.",
    points: [
      "Map providers, offices and visit types",
      "Check blocked time and schedule exceptions",
      "Authorize appointment changes separately after testing",
    ],
  },
  {
    status: "Patient communication · Planned",
    title: "Podium and phone inquiries",
    copy: "Bring text inquiries and call activity into the same follow-up process as online requests. Your practice can keep its main number and existing messaging service.",
    points: [
      "Review available connections with your phone provider",
      "Match inquiries to patient requests when the evidence is clear",
      "Track which channels lead to a visit",
    ],
  },
  {
    status: "Reviews · In development",
    title: "Google Business Profile",
    copy: "Link each listing to the right office or provider so staff can review public feedback alongside private follow-up tasks.",
    points: [
      "Connect an authorized Google account",
      "Import reviews from verified listings",
      "Track ratings and feedback by location",
    ],
  },
  {
    status: "Attribution · In development",
    title: "Google Ads",
    copy: "Nexus is designed to connect campaign sources to booking outcomes inside the practice. Any external conversion reporting depends on data permissions and platform eligibility.",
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
      title="How Nexus will connect with your practice"
      intro="DrChrono is our first EHR integration. We’re developing additional connections for patient messaging, reviews and advertising. Each practice will choose which services to authorize."
    >
      <div className="site-wrap pb-16">
        <FeatureRows rows={features} />
      </div>
    </ProductPage>
  );
}
