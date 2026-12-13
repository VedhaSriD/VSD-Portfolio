import { Octokit } from '@octokit/rest';
import { getEnv } from '@/lib/env';

let _octokit: Octokit | null = null;

export function getOctokit(): Octokit {
  if (!_octokit) {
    _octokit = new Octokit({
      auth:      getEnv().GITHUB_TOKEN,
      userAgent: 'vsd-portfolio/2.0',
      request:   { timeout: 30000 },
    });
  }
  return _octokit;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withRetry<T>(fn: () => Promise<T>, label: string, attempts = 3): Promise<T> {
  let last: unknown;
  for (let i = 1; i <= attempts; i++) {
    try { return await fn(); }
    catch (err: unknown) {
      last = err;
      const status = (err as { status?: number })?.status;
      if (status === 404 || status === 401) throw err;
      if (i < attempts) { await sleep(i * 2000); }
    }
  }
  throw last;
}