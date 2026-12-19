import { deskManifest } from "@/content/blog";

// The list the Blog desk reads: every article written for the blog and where each stands
// (waiting for review, changes asked for, approved with its day, live). It holds nothing that
// is not already in this site's files. Worked out on each request.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(deskManifest(), {
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
