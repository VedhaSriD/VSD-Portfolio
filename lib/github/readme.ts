import { ghFetch, getCachedOrFetch } from '@/lib/github/client';

export async function fetchReadme(username: string, repo: string): Promise<string> {
  return getCachedOrFetch(`readme:${username}/${repo}`, async () => {
    try {
      const res = await ghFetch(`/repos/${username}/${repo}/readme`);
      if (!res.ok) return '';
      const data = (await res.json()) as { content?: string };
      const clean = (data.content ?? '').replace(/\n/g, '');
      if (!clean) return '';
      return Buffer.from(clean, 'base64').toString('utf-8');
    } catch {
      return '';
    }
  });
}
