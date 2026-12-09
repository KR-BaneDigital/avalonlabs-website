import { Hero } from "@/components/site/hero";
import {
  WorkflowSections,
  WaitlistCallout,
} from "@/components/site/saas-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StructuredData } from "@/components/site/structured-data";
import {
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site-metadata";
export const metadata = pageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/");
export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <WorkflowSections />
        <WaitlistCallout />
      </main>
      <SiteFooter />
    </>
  );
}
