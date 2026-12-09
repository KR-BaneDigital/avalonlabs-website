import { permanentRedirect } from "next/navigation";
import { campaignDestination, type LegacyPageProps } from "@/lib/site-metadata";

export default async function LegacyPage(props: LegacyPageProps) {
  permanentRedirect(await campaignDestination("/nexus", props));
}
