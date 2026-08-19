import { NextResponse } from 'next/server';
import { projectTypes } from '@/lib/content/process';
import { profile } from '@/lib/content/site';

/**
 * Contact endpoint.
 *
 * Validation and rate limiting run here regardless of configuration. Delivery is
 * optional: set RESEND_API_KEY (and optionally CONTACT_TO / CONTACT_FROM) and the
 * message is emailed through Resend's REST API. Without those variables the
 * message is logged server-side and the response says plainly that it was
 * recorded but not emailed, so nothing silently disappears.
 */

export const runtime = 'nodejs';

type Payload = { name?: string; email?: string; projectType?: string; message?: string };
type Errors = Partial<Record<'name' | 'email' | 'projectType' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LENGTHS = { name: 120, email: 200, projectType: 120, message: 4000 };

// Small in-process limiter: enough to stop a bored script, not a real WAF.
const RATE_LIMIT = { windowMs: 60_000, max: 5 };
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function validate(body: Payload): { errors: Errors; clean: Required<Payload> } {
  const clean = {
    name: (body.name ?? '').trim().slice(0, MAX_LENGTHS.name),
    email: (body.email ?? '').trim().slice(0, MAX_LENGTHS.email),
    projectType: (body.projectType ?? '').trim().slice(0, MAX_LENGTHS.projectType),
    message: (body.message ?? '').trim().slice(0, MAX_LENGTHS.message),
  };

  const errors: Errors = {};
  if (clean.name.length < 2) errors.name = 'Tell me what to call you.';
  if (!EMAIL_PATTERN.test(clean.email)) errors.email = 'This address does not look complete.';
  if (!(projectTypes as readonly string[]).includes(clean.projectType)) {
    errors.projectType = 'Pick one of the listed project types.';
  }
  if (clean.message.length < 20) errors.message = 'Twenty characters minimum — a couple of sentences is plenty.';

  return { errors, clean };
}

async function deliver(clean: Required<Payload>): Promise<'sent' | 'logged'> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO ?? profile.email;
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !from) {
    console.info('[contact] message recorded (no mail provider configured)', {
      name: clean.name,
      email: clean.email,
      projectType: clean.projectType,
      length: clean.message.length,
    });
    return 'logged';
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      reply_to: clean.email,
      subject: `Portfolio enquiry: ${clean.projectType}`,
      text: [
        `Name: ${clean.name}`,
        `Email: ${clean.email}`,
        `Project type: ${clean.projectType}`,
        '',
        clean.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}`);
  }
  return 'sent';
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: 'That is a few messages in a row. Give it a minute, or email me directly.' },
      { status: 429 },
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, message: 'The request body could not be read.' }, { status: 400 });
  }

  const { errors, clean } = validate(body);
  if (Object.keys(errors).length) {
    return NextResponse.json(
      { ok: false, errors, message: 'A few fields need another look before this can send.' },
      { status: 422 },
    );
  }

  try {
    const outcome = await deliver(clean);
    return NextResponse.json({
      ok: true,
      message:
        outcome === 'sent'
          ? `Sent. I will reply to ${clean.email} within a day or two.`
          : `Received and logged on the server. Email delivery is not configured on this deployment yet, so please also send it to ${profile.email} if it is urgent.`,
    });
  } catch (error) {
    console.error('[contact] delivery failed', error);
    return NextResponse.json(
      { ok: false, message: `Delivery failed on my end. Email me directly at ${profile.email}.` },
      { status: 502 },
    );
  }
}

export function GET() {
  return NextResponse.json({ ok: false, message: 'POST a message to this endpoint.' }, { status: 405 });
}
