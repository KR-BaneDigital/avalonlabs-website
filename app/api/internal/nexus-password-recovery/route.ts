import { authenticateNotice } from '@/lib/operational-notifications';
import { deliverRecovery, parseRecovery } from '@/lib/nexus-recovery';

export const runtime = 'nodejs';
export const maxDuration = 30;

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

function empty(status: number) {
  return new Response(null, { status, headers: privateHeaders });
}

export async function POST(request: Request) {
  const secret = process.env.NOTIFICATION_BRIDGE_SECRET;
  if (process.env.VERCEL_ENV !== 'production' || !secret || secret.length < 43) return empty(503);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return empty(415);
  const reader = request.body?.getReader();
  if (!reader) return empty(400);
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 1024) {
        await reader.cancel();
        return empty(413);
      }
      chunks.push(value);
    }
  } catch {
    return empty(400);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!authenticateNotice(raw, request.headers.get('x-avalon-timestamp'), request.headers.get('x-avalon-signature'), secret)) return empty(401);
  let payload;
  try {
    payload = parseRecovery(JSON.parse(raw));
  } catch {
    return empty(400);
  }
  if (!payload) return empty(400);
  try {
    const id = await deliverRecovery(payload);
    return Response.json({ id }, { headers: privateHeaders });
  } catch {
    return empty(503);
  }
}
