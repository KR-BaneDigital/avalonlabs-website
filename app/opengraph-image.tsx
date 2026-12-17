import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SOCIAL_IMAGE_ALT } from "@/lib/site-metadata";

export const alt = SOCIAL_IMAGE_ALT;
export const size = { height: 630, width: 1200 };
export const contentType = "image/png";

// The share card is a finished picture from the brand package, served as it is.
export default async function OpenGraphImage() {
  const card = await readFile(
    join(process.cwd(), "public/brand/avalon-nexus-social-1200x630.png")
  );
  return new Response(new Uint8Array(card), {
    headers: {
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
      "Content-Type": contentType,
    },
  });
}
