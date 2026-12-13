import { getEnv } from '@/lib/env';

const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const globalForCache = globalThis as unknown as {
  __ghCache?: Map<string, CacheEntry<unknown>>;
  __ghInflight?: Map<string, Promise<unknown>>;
};

const cache = (globalForCache.__ghCache ??= new Map());
const inflight = (globalForCache.__ghInflight ??= new Map());

export function invalidateGitHubCache(): void {
  cache.clear();
  inflight.clear();
}

export async function getCachedOrFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = CACHE_TTL_MS,
): Promise<T> {
  const now = Date.now();
  const hit = cache.get(key) as CacheEntry<T> | undefined;
  if (hit && hit.expiresAt > now) {
    return hit.data;
  }

  const existing = inflight.get(key) as Promise<T> | undefined;
  if (existing) {
    return existing;
  }

  const promise = fetcher()
    .then((data) => {
      cache.set(key, { data, expiresAt: Date.now() + ttlMs });
      return data;
    })
    .finally(() => {
      inflight.delete(key);
    });

  inflight.set(key, promise);
  return promise;
}

export async function ghFetch(path: string, timeoutMs = 30000): Promise<Response> {
  const { GITHUB_TOKEN } = getEnv();
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'vsd-portfolio/2.0',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal: AbortSignal.timeout(timeoutMs),
    next: { revalidate: 300, tags: ['github'] },
  });
  return res;
}
