import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { CONTACT_EMAIL } from "@/lib/contact";
import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata(
  "Privacy Policy | Avalon Labs",
  "How Avalon Labs handles website visits, business inquiries and the Nexus waitlist.",
  "/privacy"
);
const sections: LegalSection[] = [
  {
    id: "scope",
    title: "Who we are and what this notice covers",
    content: (
      <>
        <p>
          Avalon Labs LLC is a Delaware limited liability company. This notice
          covers avalonlabs.ai, company correspondence, business inquiries and
          the Avalon Nexus waitlist.
        </p>
        <p>
          The public website is for practice teams and business inquiries. It is
          not a patient portal or appointment-intake channel. Patient-data
          processing within a contracted practice service is governed by the
          applicable service arrangements, business associate agreements and
          practice notices.
        </p>
      </>
    ),
  },
  {
    id: "information",
    title: "Information we receive",
    content: (
      <>
        <p>
          Website delivery and security involve technical information such as IP
          address, browser details, requested pages and request time.
        </p>
        <p>
          The waitlist form collects your name, work email, practice name and
          permission to contact you about Nexus availability. We record the
          submission time and details needed to manage follow-up. Earlier demo
          inquiries may include additional business details you supplied.
        </p>
        <p>
          Please do not submit patient information, medical details, passwords
          or API credentials. The interactive calendar uses sample providers and
          appointment times.
        </p>
      </>
    ),
  },
  {
    id: "source",
    title: "Campaign information and browser storage",
    content: (
      <>
        <p>
          We use session storage to remember the first page of your visit and,
          when present, campaign parameters and advertising click identifiers. A
          waitlist signup can include that source information, a referrer and a
          session timestamp so we can understand where business inquiries came
          from.
        </p>
        <p>
          We retain recognized UTM parameters and gclid, gbraid or wbraid
          values. Other query parameters and URL fragments are excluded from the
          stored landing-page and referrer URLs. Browser session storage
          normally ends with the browser session. Saved inquiry information is
          retained separately.
        </p>
        <p>
          This public website does not currently run advertising pixels,
          third-party visitor analytics or session replay. Storing a campaign
          identifier does not mean we send it back to an advertising network.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use inquiry information",
    content: (
      <>
        <p>
          We use waitlist details to contact you about Nexus availability. You
          can leave the waitlist by emailing us at the address below. We use
          other business inquiries to respond to questions, scope a possible
          engagement and follow up on that conversation. Request information is
          available to authorized personnel in our administrative inbox.
          Contacting us does not automatically enroll you in a marketing
          newsletter or purchase a subscription.
        </p>
        <p>
          We also use technical information and submission controls to operate
          the website, prevent abuse and diagnose failures. We do not sell
          inquiry information or use it to train a general-purpose AI model.
        </p>
      </>
    ),
  },
  {
    id: "providers",
    title: "Service providers and access",
    content: (
      <>
        <p>
          Vercel hosts this website and the administrative application. Neon
          provides the database used for waitlist and business inquiry records.
          Resend supports company email handling, and Google Workspace handles
          company correspondence. Authorized personnel may access the
          information needed to respond and administer the service.
        </p>
        <p>
          Provider information is available in the{" "}
          <a href="https://vercel.com/legal/privacy-notice">
            Vercel privacy notice
          </a>
          , <a href="https://neon.com/privacy-policy">Neon privacy policy</a>,{" "}
          <a href="https://resend.com/legal/privacy-policy">
            Resend privacy policy
          </a>{" "}
          and{" "}
          <a href="https://cloud.google.com/terms/cloud-privacy-notice">
            Google Cloud Privacy Notice
          </a>
          .
        </p>
        <p>
          We may disclose information when legally required or needed to protect
          against fraud, abuse or security incidents. Service providers may
          process information in the United States or other countries where they
          operate. We use access controls and reasonable safeguards, but no
          online service can guarantee absolute security.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "Retention and your choices",
    content: (
      <>
        <p>
          We retain inquiry records while needed for waitlist updates, follow-up
          and relevant business or legal records. Retention depends on whether
          the discussion is active, an engagement follows and applicable
          obligations. Provider logs, mailbox copies and backups have separate
          retention arrangements.
        </p>
        <p>
          You may ask us to correct or delete inquiry information or stop
          contacting you. We may need to verify your identity and may retain
          information required for legal, security or recordkeeping reasons. A
          deletion request may require checks across the inbox, correspondence
          and backups.
        </p>
        <p>
          Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20request`}>
            {CONTACT_EMAIL}
          </a>{" "}
          to make a request. Privacy rights and exceptions depend on applicable
          law.
        </p>
      </>
    ),
  },
  {
    id: "updates",
    title: "Changes and questions",
    content: (
      <>
        <p>
          We will update this notice when the website's practices change and
          show the effective date above. Changes do not override rights or
          choices that apply to previously collected information.
        </p>
        <p>
          Send questions to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Do not
          include patient records or secret credentials in ordinary email.
        </p>
      </>
    ),
  },
];
export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      introduction="How we handle visits, business inquiries and the Nexus waitlist."
      sections={sections}
    />
  );
}
