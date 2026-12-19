import { questions } from "@/components/site/saas-sections";
import { CONTACT_EMAIL } from "@/lib/contact";
import {
  SITE_DESCRIPTION,
  SITE_LAST_UPDATED,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site-metadata";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      description: SITE_DESCRIPTION,
      email: CONTACT_EMAIL,
      legalName: "Avalon Labs LLC",
      logo: {
        "@type": "ImageObject",
        height: 512,
        url: `${SITE_URL}/brand/icon-512.png`,
        width: 512,
      },
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    {
      "@id": `${SITE_URL}/nexus#software`,
      "@type": "SoftwareApplication",
      name: "Avalon Nexus",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": `${SITE_URL}/#organization` },
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/nexus`,
    },
    {
      "@id": `${SITE_URL}/#website`,
      "@type": "WebSite",
      alternateName: "Avalon Labs LLC",
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/`,
    },
    {
      "@id": `${SITE_URL}/#webpage`,
      "@type": "WebPage",
      about: { "@id": `${SITE_URL}/nexus#software` },
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      name: SITE_TITLE,
      url: `${SITE_URL}/`,
    },
    {
      // The same questions and answers the homepage shows under "Common questions".
      "@id": `${SITE_URL}/#faq`,
      "@type": "FAQPage",
      isPartOf: { "@id": `${SITE_URL}/#webpage` },
      mainEntity: questions.map(([question, answer]) => ({
        "@type": "Question",
        acceptedAnswer: { "@type": "Answer", text: answer },
        name: question,
      })),
    },
    {
      // The 30 second film on the homepage. It has no speech, only music and effects.
      "@id": `${SITE_URL}/#film`,
      "@type": "VideoObject",
      contentUrl: `${SITE_URL}/nexus/avalon-nexus-film-30s.mp4`,
      description:
        "A 30 second film of Avalon Nexus: a practice website that takes bookings, one portal for the front desk and updates on the patient's phone, all connected. Illustrative workflow with sample data.",
      duration: "PT30S",
      inLanguage: "en-US",
      name: "Avalon Nexus, the 30 second film",
      publisher: { "@id": `${SITE_URL}/#organization` },
      thumbnailUrl: `${SITE_URL}/nexus/film-poster.jpg`,
      uploadDate: `${SITE_LAST_UPDATED}T00:00:00-05:00`,
    },
  ],
};

export function StructuredData() {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: Fixed site data is serialized with HTML-sensitive characters escaped.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
