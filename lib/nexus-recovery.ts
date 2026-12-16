import { Resend } from 'resend';

type Recovery = { id: string; token: string };

export function parseRecovery(value: unknown): Recovery | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  if (Object.keys(data).length !== 2 ||
    typeof data.id !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(data.id) ||
    typeof data.token !== 'string' || data.token.length !== 24 || !/^[A-Za-z0-9]+$/.test(data.token)) return null;
  return { id: data.id, token: data.token };
}

export function recoveryMail(token: string) {
  // Keep the code out of URLs, headers, subjects, telemetry and delivery identifiers.
  return {
    from: 'Avalon Nexus <inquiries@avalonlabs.ai>',
    to: ['kyle@banedigital.com'],
    subject: 'Reset your Avalon Nexus password',
    text: [
      'Kyle,',
      'Open the secure Nexus password reset page and enter the code below.',
      'https://nexus.avalonlabs.ai/reset-password?continue=samwell-calendar',
      token,
      'The code expires 15 minutes after your request and can be used once. After choosing a new password, sign in with your authenticator to review the calendar.',
      'If you did not request this change, you can ignore this email. Your password changes only after a new password is submitted.',
      'Avalon Labs LLC',
    ].join('\n\n'),
  };
}

export async function deliverRecovery(recovery: Recovery) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('mail_unconfigured');
  const { data, error } = await new Resend(key).emails.send(recoveryMail(recovery.token), {
    idempotencyKey: `nexus-password-recovery/${recovery.id}`,
  });
  if (error || !data?.id) throw new Error('mail_delivery_failed');
  return data.id;
}
