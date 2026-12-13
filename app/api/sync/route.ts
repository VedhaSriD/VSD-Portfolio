import { type NextRequest, NextResponse } from 'next/server';
import { getEnv } from '@/lib/env';
import { invalidateGitHubCache } from '@/lib/github/client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function authorized(req: NextRequest): boolean {
  const { SYNC_SECRET } = getEnv();
  const bearer = req.headers.get('authorization')?.replace('Bearer ', '');
  const xss    = req.headers.get('x-sync-secret');
  return bearer === SYNC_SECRET || xss === SYNC_SECRET;
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: 'Unauthorized', code: 'UNAUTHORIZED', timestamp: new Date().toISOString() }, { status: 401 });
  }
  invalidateGitHubCache();
  // In Next.js ISR, revalidate the cached routes
  try {
    const { revalidateTag, revalidatePath } = await import('next/cache');
    revalidateTag('projects');
    revalidateTag('github');
    revalidatePath('/');
    return NextResponse.json({ success: true, message: 'Cache invalidated and routes revalidated', timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ success: true, message: 'Sync triggered — revalidation will occur on next request', timestamp: new Date().toISOString() });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'operational',
    message: 'Portfolio sync endpoint is active. POST with Authorization: Bearer <SYNC_SECRET> to trigger revalidation.',
    timestamp: new Date().toISOString(),
  });
}
