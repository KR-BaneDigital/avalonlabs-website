import { ProductPage, FeatureRows } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata(
  "Practice Platform | Avalon Labs",
  "Explore booking, calendars, staff requests and multi-practice administration. See the current pilot and product roadmap.",
  "/platform"
);
export default function Platform() {
  return (
    <ProductPage
      eyebrow="The platform"
      title="The space between your website and your EHR, brought together."
      intro="Built around the people coordinating care: patients finding a time, staff working a request, and operators keeping every practice moving."
    >
      <div className="site-wrap pb-16">
        <FeatureRows
          rows={[
            {
              title: "Booking that feels like your practice",
              status: "Private pilot",
              copy: "Your brand, your locations and your appointment choices. An embedded widget or hosted page gives patients a consistent way to start.",
              points: [
                "Provider and location choices in one responsive view",
                "Same-day appointment emphasis",
                "New and returning patient request flows",
                "Source attribution captured with the request",
              ],
            },
            {
              title: "A calendar your staff can shape",
              status: "Private pilot; live EHR availability in validation",
              copy: "Manage provider working hours, visit durations and location rules. EHR availability is a separate connection step, verified before patients can use it.",
              points: [
                "Calendar configuration by provider, location and visit type",
                "Clear distinction between working hours and bookable availability",
                "Practice-specific rollout and schedule review",
              ],
            },
            {
              title: "A request queue with a clear next step",
              status: "Private pilot",
              copy: "Review, confirm, reschedule or follow up from a shared clinic workspace. Keep the decision and the person who made it visible.",
              points: [
                "Staff ownership and role-based access",
                "Timestamped request history",
                "Patient matching and ambiguity resolution in the EHR workflow",
              ],
            },
            {
              title: "Administration across practices",
              status: "Private pilot",
              copy: "Set up a practice, review onboarding and manage configuration from an operator portal. Clinic staff see the work relevant to their practice.",
              points: [
                "Separate admin and clinic experiences",
                "Practice-level data isolation",
                "Assisted onboarding and a central demo-request inbox",
              ],
            },
          ]}
        />
        <section className="mt-16" id="roadmap">
          <p className="eyebrow">What comes next</p>
          <h2 className="section-title mt-4">
            A platform that grows with the practice.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            These capabilities are planned or under development. Scope,
            availability and launch timing are agreed during onboarding.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {[
              [
                "Insurance & practice reporting",
                "Structured verification, evidence-backed classification and reporting by request date or appointment date.",
              ],
              [
                "Reputation & patient follow-up",
                "Review invitations, private feedback and location-specific reputation workflows.",
              ],
              [
                "Attribution & conversion reporting",
                "Source reporting and Google Ads conversion workflows, subject to integration and privacy review.",
              ],
              [
                "AI assistance",
                "Draft communications, prioritize follow-up and help teams understand patterns, with human oversight.",
              ],
            ].map(([t, c]) => (
              <div className="border-t pt-5" key={t}>
                <h3 className="text-xl font-medium">{t}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {c}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProductPage>
  );
}
