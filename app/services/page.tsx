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
    title: "Help patients find the right office",
    copy: "Build pages around the services patients search for, the doctors they can see and the locations they can reach.",
    points: [
      "Practice websites and campaign landing pages",
      "Provider and location pages with tailored booking options",
      "Mobile booking and accessibility reviews",
    ],
  },
  {
    status: "Local visibility",
    title: "Keep every location easy to find",
    copy: "Coordinate local search and profile management across offices, including practices with separate physician listings.",
    points: [
      "Google Business Profile setup and maintenance",
      "Location-specific content and search optimization",
      "Review monitoring and staff follow-up workflows",
    ],
  },
  {
    status: "Advertising",
    title: "Measure campaigns through attendance",
    copy: "Plan campaigns around the visits your practice can accommodate. Use Nexus reporting to see where requests turn into confirmed and attended appointments.",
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
      title="A marketing team for your practice"
      intro="Practices using Nexus will be able to work directly with Avalon Labs on websites, search and advertising. Your team can choose the work you want us to manage."
    >
      <div className="site-wrap pb-16">
        <FeatureRows rows={features} />
      </div>
    </ProductPage>
  );
}
