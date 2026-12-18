import { FeatureRows, ProductPage } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "Managed Marketing | Avalon Nexus",
  "Optional marketing services for specialty practices using Avalon Nexus, including websites, local search, advertising and performance reporting.",
  "/services"
);

const features = [
  {
    status: "Websites",
    title: "A site built to book",
    copy: "Pages built around the services patients search for, the doctors they can see and the offices they can reach.",
    points: [
      "Practice websites and campaign landing pages",
      "Provider and location pages with their own booking options",
      "Mobile booking and accessibility reviews",
    ],
  },
  {
    status: "Local visibility",
    title: "Keep every location easy to find",
    copy: "Local search and profile management across every office, including practices with separate physician listings.",
    points: [
      "Google Business Profile setup and maintenance",
      "Location-specific content and search optimization",
      "Review monitoring and staff follow-up workflows",
    ],
  },
  {
    status: "Advertising",
    title: "Ads judged by attended visits",
    copy: "Campaigns are planned around the visits your practice can take. Nexus reporting shows where requests turn into confirmed and attended appointments.",
    points: [
      "Paid search strategy and campaign management",
      "Landing page testing and source tracking",
      "Performance reviews by office and visit type",
    ],
  },
];

export default function Services() {
  return (
    <ProductPage
      eyebrow="Managed services · Coming soon"
      title="Marketing judged by the patients it brings in."
      intro="When Nexus opens, practices can hand Avalon Labs their website, search and advertising. Because the same system holds your schedule, you see what that work brought in as patients seen, not as traffic or leads. Choose what we manage."
    >
      <div className="site-wrap pb-16">
        <FeatureRows rows={features} />
      </div>
    </ProductPage>
  );
}
