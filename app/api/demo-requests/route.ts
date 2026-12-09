const INBOX_ORIGIN = "https://practicerelay.vercel.app";
export const runtime = "nodejs";
export const maxDuration = 30;
export const dynamic = "force-dynamic";

function reply(body: object, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  // Public business inquiry only. No account cookies, credentials or patient data
  // are forwarded. The fixed upstream owns validation, persistence and rate caps.
  const allowed = new Set([
    "https://www.avalonlabs.ai",
    "https://avalonlabs.ai",
  ]);
  if (!process.env.VERCEL && process.env.NODE_ENV !== "production") {
    allowed.add("http://localhost:3200");
    allowed.add("http://127.0.0.1:3200");
  }
  if (!allowed.has(request.headers.get("origin") ?? "")) {
    return reply({ error: "Please submit through Avalon Labs." }, 403);
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return reply(
      {
        error:
          "Submissions are disabled on preview deployments. Please use www.avalonlabs.ai.",
      },
      503
    );
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return reply({ error: "Invalid request format." }, 415);
  }
  let input: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({ error: "Please complete the form." }, 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.length;
      if (size > 16000) {
        await reader.cancel();
        return reply(
          { error: "Please shorten your message and try again." },
          413
        );
      }
      chunks.push(part.value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (
      !input ||
      Array.isArray(input) ||
      typeof input !== "object" ||
      input.companyWebsite !== "" ||
      input.consent !== true ||
      typeof input.submissionKey !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        input.submissionKey
      )
    ) {
      return reply(
        { error: "Please complete the required fields and contact consent." },
        400
      );
    }
  } catch {
    return reply({ error: "Invalid request. Please try again." }, 400);
  }
  try {
    const inbox =
      !process.env.VERCEL &&
      !process.env.VERCEL_ENV &&
      process.env.NODE_ENV === "development"
        ? "http://127.0.0.1:3100"
        : INBOX_ORIGIN;
    const upstream = await fetch(`${inbox}/api/demo-requests`, {
      method: "POST",
      redirect: "error",
      headers: { "content-type": "application/json", origin: inbox },
      body: JSON.stringify(input),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    if (upstream.status === 429)
      return reply(
        { error: "Too many requests. Please try again later." },
        429
      );
    if (upstream.status === 409)
      return reply(
        {
          error:
            "This request was already submitted with different details. Reload before submitting a new request.",
        },
        409
      );
    if (upstream.status === 400)
      return reply(
        {
          error:
            "Please check the required fields and your email address, then try again.",
        },
        400
      );
    if (!upstream.ok)
      return reply(
        {
          error:
            "We couldn't save your request right now. Please try again, or email inquiries@avalonlabs.ai.",
        },
        503
      );
    const result: unknown = await upstream.json();
    if (input.purpose === "waitlist") {
      if (
        !result ||
        typeof result !== "object" ||
        !("joined" in result) ||
        result.joined !== true
      )
        throw new Error("Invalid waitlist response");
      return reply({ joined: true }, 201);
    }
    if (
      !result ||
      typeof result !== "object" ||
      !("id" in result) ||
      typeof result.id !== "string" ||
      !/^[0-9a-f-]{36}$/i.test(result.id)
    )
      throw new Error("Invalid inbox response");
    return reply({ id: result.id }, 201);
  } catch {
    // A retry uses the same key, including when the upstream committed before a
    // network timeout. Never log inquiry bodies or claim an unconfirmed save.
    return reply(
      {
        error:
          "We couldn't confirm your request was saved. Please retry; the same request will not be duplicated.",
      },
      503
    );
  }
}
