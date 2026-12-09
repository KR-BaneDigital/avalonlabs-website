import { redirect } from "next/navigation";
import { campaignDestination, type LegacyPageProps } from "@/lib/site-metadata";

export default async function LegacyPage(props: LegacyPageProps) {
  redirect(await campaignDestination("/waitlist", props));
}
