import assert from 'node:assert/strict';
import { createHmac, randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { POST } from '../app/api/internal/nexus-password-recovery/route';
import { deliverRecovery, parseRecovery, recoveryMail } from '../lib/nexus-recovery';

const recovery = { id: randomUUID(), token: 'A1b2'.repeat(6) };

test('accepts only the expected code and a v4 delivery identifier', () => {
  assert.deepEqual(parseRecovery(recovery), recovery);
  for (const extra of [{ to: 'any@example.com' }, { url: 'https://example.com' }, { body: 'x' }]) {
    assert.equal(parseRecovery({ ...recovery, ...extra }), null);
  }
  for (const token of ['', recovery.token + 'x', recovery.token.slice(1) + '\n', '../invalid']) {
    assert.equal(parseRecovery({ ...recovery, token }), null);
  }
  assert.equal(parseRecovery({ ...recovery, id: 'anything' }), null);
});

test('keeps the one-use code on its own line and pins the recipient and clean reset URL', () => {
  const mail = recoveryMail(recovery.token);
  const urls = mail.text.match(/https?:\/\/\S+/g);
  assert.deepEqual(mail.to, ['kyle@banedigital.com']);
  assert.deepEqual(urls, ['https://nexus.avalonlabs.ai/reset-password?continue=samwell-calendar']);
  assert.deepEqual(mail.text.split('\n').filter(line => line.includes(recovery.token)), [recovery.token]);
  assert.deepEqual(Object.keys(mail).sort(), ['from', 'subject', 'text', 'to']);
  assert.equal(mail.subject.includes(recovery.token), false);
});

test('recovery requires a current signed production request and never echoes a code', async t => {
  const oldEnv = process.env.VERCEL_ENV;
  const oldBridge = process.env.NOTIFICATION_BRIDGE_SECRET;
  const oldApiKey = process.env.RESEND_API_KEY;
  const bridge = 'x'.repeat(48);
  process.env.VERCEL_ENV = 'production';
  process.env.NOTIFICATION_BRIDGE_SECRET = bridge;
  delete process.env.RESEND_API_KEY; // All paths are offline, including valid input.
  t.after(() => {
    for (const [name, value] of Object.entries({VERCEL_ENV: oldEnv, NOTIFICATION_BRIDGE_SECRET: oldBridge, RESEND_API_KEY: oldApiKey})) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  async function invoke(payload: unknown, signed: boolean, stale = false) {
    const body = JSON.stringify(payload);
    const timestamp = String(Date.now() - (stale ? 600_000 : 0));
    const headers: Record<string, string> = {'Content-Type': 'application/json', 'x-avalon-timestamp': timestamp};
    if (signed) headers['x-avalon-signature'] = createHmac('sha256', bridge).update(`${timestamp}.${body}`).digest('hex');
    const response = await POST(new Request('https://example.test/api/internal/nexus-password-recovery', { method: 'POST', headers, body }));
    assert.match(response.headers.get('cache-control') || '', /no-store/);
    assert.equal((await response.text()).includes(recovery.token), false);
    return response.status;
  }
  assert.equal(await invoke(recovery, false), 401);
  assert.equal(await invoke(recovery, true, true), 401);
  assert.equal(await invoke({...recovery, to: 'x@example.com'}, true), 400);
  assert.equal(await invoke({data:'x'.repeat(1500)}, false), 413);
  assert.equal(await invoke(recovery, true), 503);
  process.env.VERCEL_ENV = 'preview';
  assert.equal(await invoke(recovery, true), 503);
});

test('provider retries use the same non-secret identifier and plain-text payload', async t => {
  const oldApiKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = 'fake_test_key';
  t.after(() => {
    if (oldApiKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = oldApiKey;
  });
  const keys: string[] = [];
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    assert.equal(request.url, 'https://api.resend.com/emails');
    assert.equal(request.method, 'POST');
    keys.push(request.headers.get('idempotency-key') || '');
    const message = await request.json();
    assert.deepEqual(message, recoveryMail(recovery.token));
    return Response.json({ id: 'test-delivery' });
  });
  assert.equal(await deliverRecovery(recovery), 'test-delivery');
  assert.equal(await deliverRecovery(recovery), 'test-delivery');
  assert.deepEqual(keys, Array(2).fill(`nexus-password-recovery/${recovery.id}`));
});
