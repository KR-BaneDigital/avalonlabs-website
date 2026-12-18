import { headers } from "next/headers";
import "./nexus-home.css";
import {
  Closing,
  Connects,
  Film,
  Gains,
  GettingStarted,
  HomeHero,
  InsideThePortal,
  OnePlatform,
  Pillars,
  Reporting,
  WhoItIsFor,
} from "@/components/nexus/home-sections";
import { NexusLive } from "@/components/nexus/nexus-live";
import {
  CommonQuestions,
  ManagedServices,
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

/*
 * Runs before the first paint so the parts that rise into view start hidden instead of
 * flashing. If the light engine never arrives, everything is shown after eight seconds.
 */
const REVEAL_GUARD =
  "document.documentElement.classList.add('js');setTimeout(function(){if(!window.nxHome)document.documentElement.classList.remove('js')},8000)";

export default async function Home() {
  // The Content Security Policy (proxy.ts) only runs inline scripts that carry this request's nonce.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <>
      <StructuredData />
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string written above, no outside input.
        dangerouslySetInnerHTML={{ __html: REVEAL_GUARD }}
        nonce={nonce}
        suppressHydrationWarning
      />
      <SiteHeader overlay />
      <main className="nx-home" id="main-content" tabIndex={-1}>
        <HomeHero />
        <Gains />
        <OnePlatform />
        <Pillars />
        <Reporting />
        <InsideThePortal />
        <Connects />
        <Film />
        <WhoItIsFor />
        <GettingStarted />
        <ManagedServices />
        <CommonQuestions />
        <Closing />
      </main>
      <SiteFooter />
      <NexusLive />
    </>
  );
}
