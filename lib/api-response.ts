import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/types';

export function success<T>(
  data: T,
  source: 'live' | 'cache' | 'fallback' = 'live',
  cacheAge?: number
): NextResponse {
  const body: ApiResponse<T> = {
    data,
    meta: { timestamp: new Date().toISOString(), cached: source === 'cache', source, cacheAge },
  };
  return NextResponse.json(body, {
    headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60' },
  });
}

export function error(message: string, code: string, status = 500): NextResponse {
  return NextResponse.json({ error: message, code, timestamp: new Date().toISOString() }, { status });
}
