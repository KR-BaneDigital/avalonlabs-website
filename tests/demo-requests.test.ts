import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { POST } from "../app/api/demo-requests/route";
import { captureSource } from "../lib/demo-attribution";
const env = process.env.VERCEL_ENV;
const id = "1080e45c-5237-4b1a-b479-e36f460e58c8";
const payload = {
  name: "Website Test",
  email: "website-test@example.com",
  practice: "Synthetic Practice",
  role: "",
  website: "",
  phone: "",
  locations: "1",
  ehr: "DrChrono",
  priority: "booking",
  message: "Synthetic test",
  consent: true,
  companyWebsite: "",
  submissionKey: id,
};
afterEach(() => {
  mock.restoreAll();
  if (env === undefined) Reflect.deleteProperty(process.env, "VERCEL_ENV");
  else process.env.VERCEL_ENV = env;
});
function request(
  data: unknown = payload,
  origin = "https://www.avalonlabs.ai"
) {
  process.env.VERCEL_ENV = "production";
  return new Request("https://www.avalonlabs.ai/api/demo-requests", {
    method: "POST",
    headers: {
      origin,
      "content-type": "application/json",
      cookie: "must-not-forward=secret",
    },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });
}
test("persists in the fixed admin inbox and returns the saved reference", async () => {
  let calls = 0;
  mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls++;
    assert.equal(url, "https://practicerelay.vercel.app/api/demo-requests");
    assert.equal(
      (init.headers as Record<string, string>).origin,
      "https://practicerelay.vercel.app"
    );
    assert.equal((init.headers as Record<string, string>).cookie, undefined);
    assert.deepEqual(JSON.parse(init.body as string), payload);
    return Response.json({ id }, { status: 201 });
  });
  const result = await POST(request());
  assert.equal(result.status, 201);
  assert.deepEqual(await result.json(), { id });
  assert.equal(result.headers.get("cache-control"), "no-store");
  assert.equal(calls, 1);
});
test("rejects unrelated origins before forwarding", async () => {
  const f = mock.method(globalThis, "fetch", async () => Response.json({ id }));
  assert.equal(
    (await POST(request(payload, "https://attacker.example"))).status,
    403
  );
  assert.equal(f.mock.callCount(), 0);
});
test("preview deployments cannot create real leads", async () => {
  const req = request();
  process.env.VERCEL_ENV = "preview";
  const f = mock.method(globalThis, "fetch", async () => Response.json({ id }));
  assert.equal((await POST(req)).status, 503);
  assert.equal(f.mock.callCount(), 0);
});
test("requires consent and an empty honeypot", async () => {
  const f = mock.method(globalThis, "fetch", async () => Response.json({ id }));
  for (const p of [
    { ...payload, consent: false },
    { ...payload, companyWebsite: "spam" },
    { ...payload, submissionKey: "" },
  ])
    assert.equal((await POST(request(p))).status, 400);
  assert.equal(f.mock.callCount(), 0);
});
test("rejects malformed and oversized streamed bodies", async () => {
  const f = mock.method(globalThis, "fetch", async () => Response.json({ id }));
  assert.equal((await POST(request("{"))).status, 400);
  assert.equal(
    (await POST(request({ ...payload, message: "x".repeat(17000) }))).status,
    413
  );
  assert.equal(f.mock.callCount(), 0);
});
test("preserves rate-limit and validation failures", async () => {
  let status = 429;
  mock.method(globalThis, "fetch", async () =>
    Response.json({ error: "private backend details" }, { status })
  );
  for (const expected of [429, 400, 409, 503]) {
    status = expected;
    const r = await POST(request());
    assert.equal(r.status, expected);
    assert.ok(!(await r.text()).includes("private backend details"));
  }
});
test("does not report success on network failure or malformed upstream response", async () => {
  mock.method(globalThis, "fetch", async () => {
    throw Error("network");
  });
  assert.equal((await POST(request())).status, 503);
  mock.restoreAll();
  mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
  assert.equal((await POST(request())).status, 503);
});
test("preserves submission key across retry after an uncertain result", async () => {
  const keys: string[] = [];
  mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    keys.push(JSON.parse(init.body as string).submissionKey);
    if (keys.length === 1) throw Error("timeout after save");
    return Response.json({ id }, { status: 201 });
  });
  assert.equal((await POST(request())).status, 503);
  assert.equal((await POST(request())).status, 201);
  assert.deepEqual(keys, [id, id]);
});
test("attribution excludes arbitrary query fields and fragments", () => {
  assert.deepEqual(
    captureSource(
      "https://www.avalonlabs.ai/?utm_source=google&email=private%40example.com#secret",
      "https://example.org/path?private=value",
      "2026-12-08T12:00:00Z"
    ),
    {
      landing_page: "https://www.avalonlabs.ai/",
      session_timestamp: "2026-12-08T12:00:00Z",
      utm_source: "google",
      referrer: "https://example.org/path",
    }
  );
});

test("waitlist success requires an explicit saved signup and keeps references private", async () => {
  const signup = {
    purpose: "waitlist",
    name: payload.name,
    practice: payload.practice,
    email: payload.email,
    consent: true,
    companyWebsite: "",
    submissionKey: id,
    attribution: { utm_source: "launch" },
  };
  let saved = false;
  mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    assert.deepEqual(JSON.parse(init.body as string), signup);
    return Response.json(saved ? { joined: true, id } : { id }, {
      status: 201,
    });
  });
  assert.equal((await POST(request(signup))).status, 503);
  saved = true;
  const response = await POST(request(signup));
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { joined: true });
});
