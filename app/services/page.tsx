import { ProductPage, FeatureRows } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata(
  "Practice Growth Services | Avalon Labs",
  "Custom practice websites, campaign landing pages and marketing operations alongside the Avalon practice platform.",
  "/services"
);
export default function Services() {
  return (
    <ProductPage
      eyebrow="Growth services"
      title="The software, and a team to help you put it to work."
      intro="Pair your practice platform with hands-on support for the experience patients see and the campaigns that bring them to you. Each engagement has its own scope and deliverables."
    >
      <div className="site-wrap pb-16">
        <FeatureRows
          rows={[
            {
              title: "Practice websites & landing pages",
              copy: "Build a web presence around your specialty, locations and patient journey, with a booking experience that fits naturally into the design.",
              points: [
                "Custom pages for your practice and campaigns",
                "Responsive layouts and clear calls to action",
                "Booking placement and attribution planning",
              ],
            },
            {
              title: "Patient acquisition",
              copy: "Coordinate campaign strategy, landing pages and measurement around the appointments your practice can serve.",
              points: [
                "Google Ads and paid-media support by agreement",
                "Campaign and location structure",
                "Reporting tied to agreed practice outcomes",
              ],
            },
            {
              title: "Practice setup & ongoing operations",
              copy: "We help configure the platform around your team. You don't need to administer every integration yourself.",
              points: [
                "Provider, location and visit-type setup",
                "Staff workflow mapping and onboarding",
                "Connection monitoring and configuration support",
              ],
            },
            {
              title: "Content & reputation strategy",
              copy: "Develop useful practice content and plan a consistent patient-feedback process. Automated outreach depends on the platform's release schedule and the agreed communication workflow.",
              points: [
                "Specialty and location content planning",
                "Reputation workflow design",
                "Human review of AI-assisted content",
              ],
            },
          ]}
        />
        <div className="mt-10 max-w-2xl">
          <h2 className="text-2xl font-medium">
            A clear proposal before you commit.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Platform access, implementation and managed marketing services are
            priced separately in your proposal. There is no automatic purchase,
            ad-spend commitment or subscription when you request a demo.
          </p>
        </div>
      </div>
    </ProductPage>
  );
}
