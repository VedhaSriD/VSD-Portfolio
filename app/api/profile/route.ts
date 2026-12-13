import { NextResponse } from 'next/server';
import { PERSONAL_CONSTANTS } from '@/lib/constants';

export const revalidate = 3600;

export async function GET() {
  return NextResponse.json({
    data: PERSONAL_CONSTANTS,
    meta: { timestamp: new Date().toISOString(), cached: false, source: 'live' },
  }, { headers: { 'Cache-Control': 'public, s-maxage=3600' } });
}
