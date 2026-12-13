import { type NextRequest, NextResponse } from 'next/server';
import { getEnv } from '@/lib/env';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const globalForRateLimit = globalThis as unknown as {
  __contactRateLimit?: Map<string, { count: number; resetAt: number }>;
};
const rateMap = (globalForRateLimit.__contactRateLimit ??= new Map());

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many messages sent. Please try again in a few minutes.' },
        { status: 429 },
      );
    }

    const body = (await req.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      website?: string; // honeypot
    };

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ error: 'Spam detected.' }, { status: 400 });
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim() || `Portfolio Contact from ${name}`;
    const message = (body.message ?? '').trim();

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!message) {
      return NextResponse.json({ error: 'Please enter a message.' }, { status: 400 });
    }

    const { RESEND_API_KEY } = getEnv();
    if (!RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'Email service is not configured yet (missing RESEND_API_KEY).' },
        { status: 503 },
      );
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['dhangarvedha@gmail.com'],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return NextResponse.json(
        { error: `Failed to send email (${res.status}). ${errText.slice(0, 120)}` },
        { status: 502 },
      );
    }

    const data = (await res.json()) as { id?: string };
    return NextResponse.json({ success: true, id: data.id });
  } catch (err: unknown) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to send message.' },
      { status: 500 },
    );
  }
}
