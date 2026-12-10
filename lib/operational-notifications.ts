import { PORTAL_LOGIN } from './portal';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { Resend } from 'resend';

const explanations = {
  new_waitlist: 'A practice joined the Avalon Nexus waitlist. Sign in to the administrator inbox to review the signup.',
  new_demo: 'A new demo request is saved in the administrator inbox. Sign in to review the contact details and respond.',
  auth_failure_spike: 'At least 10 unsuccessful password or MFA attempts were recorded within 15 minutes. Review the security log. This alert indicates suspicious activity, not a confirmed breach.',
  access_changed: 'An administrator changed staff access or issued an invitation. Review the security log and confirm this was expected.',
  recovery_code_used: 'An account used a recovery code to sign in. Review this event and confirm it was expected.',
  notification_test: 'This is a planned test of Avalon Nexus email alerts. No security incident or patient activity is being reported.',
  service_unavailable: 'Avalon Nexus did not pass its public health check. Check the application, database and scheduled maintenance.',
} as const;
type Code = keyof typeof explanations;
export type Notification = { id: string; kind: 'demo_request' | 'security_alert'; reference: string; code: Code };
export function authenticateNotice(body: string, timestamp: string | null, signature: string | null, secret: string, now=Date.now()) {
  if (secret.length<43 || !timestamp || !/^\d{13}$/.test(timestamp) || Math.abs(now-Number(timestamp))>300000 || !signature || !/^[a-f0-9]{64}$/.test(signature)) return false;
  const expected=createHmac('sha256',secret).update(`${timestamp}.${body}`).digest();
  return timingSafeEqual(expected,Buffer.from(signature,'hex'));
}
export function parseNotice(value: unknown): Notification | null {
  if (!value || typeof value!=='object' || Array.isArray(value)) return null;
  const p=value as Record<string,unknown>;
  if(Object.keys(p).sort().join(',')!=='code,id,kind,reference' || typeof p.id!=='string' || !/^[a-f0-9-]{36}$/.test(p.id) || typeof p.reference!=='string' || !/^[a-zA-Z0-9:_-]{1,100}$/.test(p.reference) || typeof p.code!=='string' || !Object.hasOwn(explanations,p.code))return null;
  if(p.kind!=='demo_request'&&p.kind!=='security_alert')return null;
  if((p.kind==='demo_request')!==(p.code==='new_demo'||p.code==='new_waitlist'))return null;
  return p as Notification;
}
export async function deliverNotice(p: Notification) {
  if(!process.env.RESEND_API_KEY)throw new Error('mail_unconfigured');
  const subject=p.code==='new_waitlist'?'Avalon Nexus — new waitlist signup':p.kind==='demo_request'?'Avalon Nexus — new demo request':p.code==='notification_test'?'Avalon Nexus — email alert test':'Avalon Nexus — security / service alert';
  // Fixed destination and plain text templates. No form content, passwords,
  // patient data, logs or caller-supplied URLs cross this service boundary.
  const {data,error}=await new Resend(process.env.RESEND_API_KEY).emails.send({from:'Avalon Nexus <inquiries@avalonlabs.ai>',to:['kyle@banedigital.com'],subject,text:`${explanations[p.code]}\n\nReference: ${p.reference}\n\nOpen the secure portal: ${PORTAL_LOGIN}\n\nAvalon Labs LLC`},{idempotencyKey:`avalon-notice/${p.id}`});
  if(error||!data?.id)throw new Error('mail_delivery_failed');return data.id;
}
