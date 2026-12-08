import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { CONTACT_EMAIL } from "@/lib/contact";
import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata(
  "Website Terms | Avalon Labs",
  "Terms for the Avalon Labs practice software website, illustrative demos and business inquiries.",
  "/terms"
);
const sections: LegalSection[] = [
  {
    id: "operator",
    title: "Website and operator",
    content: (
      <>
        <p>
          Avalon Labs LLC, a Delaware limited liability company, operates this
          website. These terms describe use of the public website and its
          business inquiry features.
        </p>
        <p>
          Platform access and managed services require a separate agreement. A
          demo request does not create a paid subscription, reserve
          implementation capacity or authorize access to patient information.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "Product information and availability",
    content: (
      <>
        <p>
          The practice platform is in private pilot. Pages distinguish pilot
          features, integrations in development and planned capabilities.
          Roadmap items are not a promise of availability by a particular date.
        </p>
        <p>
          The homepage booking preview is illustrative. Its providers and times
          are not real availability and cannot be used to book care. Live
          integrations require practice authorization, validation and the
          applicable contractual arrangements.
        </p>
        <p>
          Third-party names identify intended integrations and do not imply
          sponsorship, endorsement or certification. We do not provide medical
          advice or make clinical decisions.
        </p>
      </>
    ),
  },
  {
    id: "inquiries",
    title: "Business inquiries",
    content: (
      <>
        <p>
          Provide accurate business contact details and submit only information
          you are authorized to share. Do not include patient records, medical
          information, passwords or API keys. Requests are handled as described
          in our <a href="/privacy">privacy policy</a>.
        </p>
        <p>
          Quotes, service deliverables, platform scope and any marketing-spend
          commitments are agreed separately. There is no payment or checkout
          function on this website.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "Acceptable use and materials",
    content: (
      <>
        <p>
          Do not misuse the website, attempt unauthorized access, submit
          malicious content or interfere with its operation. Website text,
          designs, brand assets and software may be protected by
          intellectual-property rights. Seek permission before using materials
          beyond ordinary viewing or linking, except where the law permits
          otherwise.
        </p>
        <p>
          Third-party names and marks remain the property of their respective
          owners. External websites have their own terms and information
          practices.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    content: (
      <>
        <p>
          Website content and functionality may change as the platform develops.
          Mandatory rights under applicable law remain unaffected. Contractual
          service terms govern an actual customer engagement.
        </p>
        <p>
          For questions or corrections, contact{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
];
export default function Terms() {
  return (
    <LegalPage
      title="Website terms"
      introduction="Using our public website, product preview and demo-request form."
      sections={sections}
    />
  );
}
