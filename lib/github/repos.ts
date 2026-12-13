import { getEnv } from '@/lib/env';
import { getLangColor } from '@/lib/constants';
import type { LanguageUsage } from '@/types';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Use native fetch with 30s timeout — bypasses Octokit timeout limit
async function ghFetch(path: string, token: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: {
        Authorization:        `Bearer ${token}`,
        Accept:               'application/vnd.github+json',
        'User-Agent':         'vsd-portfolio/2.0',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      signal: controller.signal,
    });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function ghJSON<T>(path: string, token: string, fallback: T): Promise<T> {
  try {
    const res = await ghFetch(path, token);
    if (!res.ok) return fallback;
    return await res.json() as T;
  } catch {
    return fallback;
  }
}

export async function fetchAllRepos(username: string) {
  const { GITHUB_TOKEN } = getEnv();
  const repos: unknown[] = [];
  let page = 1;
  while (true) {
    const data = await ghJSON<unknown[]>(
      `/users/${username}/repos?type=public&sort=updated&per_page=100&page=${page}`,
      GITHUB_TOKEN, []
    );
    if (!Array.isArray(data) || data.length === 0) break;
    const filtered = data.filter((r: unknown) => {
      const repo = r as { fork?: boolean; size?: number };
      return !repo.fork && (repo.size ?? 0) > 0;
    });
    repos.push(...filtered);
    if (data.length < 100) break;
    page++;
  }
  return repos as {
    id: number; name: string; description: string | null;
    html_url: string; homepage: string | null; topics: string[];
    language: string | null; default_branch: string;
    stargazers_count: number; forks_count: number; watchers_count: number;
    pushed_at: string; archived?: boolean; fork?: boolean; size?: number;
  }[];
}

export async function fetchLanguages(username: string, repo: string): Promise<LanguageUsage[]> {
  const { GITHUB_TOKEN } = getEnv();
  const data = await ghJSON<Record<string, number>>(
    `/repos/${username}/${repo}/languages`, GITHUB_TOKEN, {}
  );
  const total = Object.values(data).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(data)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      percentage: Math.round((bytes / total) * 100),
      color: getLangColor(name),
      bytes,
    }));
}

export async function fetchCommitCount(
  username: string, repo: string, branch: string
): Promise<number | null> {
  const { GITHUB_TOKEN } = getEnv();
  // Try contributor stats with 202 retry
  for (let i = 0; i < 3; i++) {
    try {
      const res = await ghFetch(`/repos/${username}/${repo}/stats/contributors`, GITHUB_TOKEN);
      if (res.status === 202) { await sleep((i + 1) * 2000); continue; }
      if (res.ok) {
        const data = await res.json() as { total?: number }[];
        if (Array.isArray(data)) return data.reduce((s, c) => s + (c.total ?? 0), 0);
      }
      break;
    } catch { break; }
  }
  // Fallback: Link header pagination count
  try {
    const res = await ghFetch(
      `/repos/${username}/${repo}/commits?sha=${branch}&per_page=1`, GITHUB_TOKEN
    );
    if (!res.ok) return null;
    const link = res.headers.get('link') ?? '';
    const m = link.match(/[?&]page=(\d+)>;\s*rel="last"/);
    if (m?.[1]) return parseInt(m[1], 10);
    const data = await res.json() as unknown[];
    return Array.isArray(data) ? data.length : null;
  } catch { return null; }
}

export async function fetchLatestSHA(
  username: string, repo: string, branch: string
): Promise<string> {
  const { GITHUB_TOKEN } = getEnv();
  const data = await ghJSON<{ sha?: string }[]>(
    `/repos/${username}/${repo}/commits?sha=${branch}&per_page=1`, GITHUB_TOKEN, []
  );
  return data[0]?.sha ?? '';
}

export async function fetchUserStats(username: string) {
  const { GITHUB_TOKEN } = getEnv();
  const data = await ghJSON<{
    public_repos: number; followers: number; following: number;
    avatar_url: string; name: string | null; bio: string | null;
  }>(`/users/${username}`, GITHUB_TOKEN, {
    public_repos: 0, followers: 0, following: 0,
    avatar_url: '', name: null, bio: null,
  });
  return {
    publicRepos: data.public_repos,
    followers:   data.followers,
    following:   data.following,
    avatarUrl:   data.avatar_url,
    name:        data.name,
    bio:         data.bio,
  };
}