import { ProductPage, FeatureRows } from "@/components/site/product-page";
import { pageMetadata } from "@/lib/site-metadata";
import { CONTACT_EMAIL } from "@/lib/contact";
export const metadata = pageMetadata(
  "Security & Patient Data | Avalon Labs",
  "How the practice platform approaches access control, isolation, audit history and patient-data readiness.",
  "/security"
);
export default function Security() {
  return (
    <ProductPage
      eyebrow="Security & trust"
      title="Patient data deserves deliberate boundaries."
      intro="Security is part of the workflow: who can access a practice, what an integration can read, and what must be verified before patient data is enabled."
    >
      <div className="site-wrap pb-16">
        <FeatureRows
          rows={[
            {
              title: "Access matched to responsibility",
              status: "Implemented foundation",
              copy: "The platform uses invitation-based access, multifactor authentication for its workspaces and role-based practice permissions.",
              points: [
                "Separate operator and clinic roles",
                "Practice-scoped access controls",
                "Restricted service credentials",
              ],
            },
            {
              title: "Isolation & traceability",
              status: "Implemented foundation",
              copy: "Practice data is scoped at the database level. Administrative changes and workflow actions are recorded so activity can be reviewed.",
              points: [
                "Postgres row-level tenant isolation",
                "Encrypted connections and protected secrets",
                "Audit records and recovery testing",
              ],
            },
            {
              title: "Patient-data activation",
              status: "Required before each live rollout",
              copy: "An executed practice agreement and applicable business associate agreements must cover the actual operating entity and relevant service providers. We verify the connection and operating controls before enabling patient-data flows.",
              points: [
                "Minimum necessary information for the workflow",
                "Separate authorization for EHR appointment writes",
                "No patient data in public website demos or preview environments",
              ],
            },
            {
              title: "Current assurance status",
              status: "Private pilot",
              copy: "We are not presenting the platform as SOC 2 attested or as having completed every HIPAA obligation. Contractual coverage, operating procedures and integration acceptance are part of the rollout review.",
              points: [
                "Ask for the current readiness and subprocessor information",
                "Integration availability is confirmed in your scope",
                "A vendor BAA alone is not a complete compliance program",
              ],
            },
          ]}
        />
        <div className="mt-10 max-w-2xl">
          <h2 className="text-2xl font-medium">
            Security questions or a concern?
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Contact{" "}
            <a
              className="text-link"
              href={`mailto:${CONTACT_EMAIL}?subject=Security%20inquiry`}
            >
              {CONTACT_EMAIL}
            </a>
            . Describe the issue without sending patient records, passwords or
            secret keys. We’ll arrange an appropriate channel if sensitive
            information is needed.
          </p>
        </div>
      </div>
    </ProductPage>
  );
}
