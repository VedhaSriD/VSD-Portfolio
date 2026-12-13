import { getEnv } from '@/lib/env';

export async function fetchReadme(username: string, repo: string): Promise<string> {
  const { GITHUB_TOKEN } = getEnv();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(`https://api.github.com/repos/${username}/${repo}/readme`, {
      headers: {
        Authorization:          `Bearer ${GITHUB_TOKEN}`,
        Accept:                 'application/vnd.github+json',
        'User-Agent':           'vsd-portfolio/2.0',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      signal: controller.signal,
    });
    if (!res.ok) return '';
    const data = await res.json() as { content?: string };
    const clean = (data.content ?? '').replace(/\n/g, '');
    if (!clean) return '';
    return Buffer.from(clean, 'base64').toString('utf-8');
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
  }
}