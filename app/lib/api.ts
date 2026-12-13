// ============================================================
// app/lib/api.ts — ONLY file that calls fetch() for API endpoints
// All hooks must call these wrappers. Never call fetch() in components.
// ============================================================

import type {
  ApiResponse,
  DeveloperProfile,
  GitHubStats,
  Project,
  Domain,
  SkillsAnalytics,
  TimelineEntry,
  Certificate,
  AssistantRequest,
  AssistantResponse,
  ProjectFilters,
} from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? '';
const REVALIDATE = 300;

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit & { revalidate?: number } = {}
): Promise<ApiResponse<T>> {
  const { revalidate = REVALIDATE, ...rest } = options;
  const res = await fetch(`${BASE}${endpoint}`, {
    ...rest,
    next: { revalidate },
    headers: { 'Content-Type': 'application/json', ...rest.headers },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed', code: 'UNKNOWN' }));
    throw new Error((err as { error?: string })?.error ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<ApiResponse<T>>;
}

export async function fetchProfile(): Promise<DeveloperProfile> {
  return (await apiFetch<DeveloperProfile>('/api/profile')).data;
}

export async function fetchGitHubStats(): Promise<GitHubStats> {
  return (await apiFetch<GitHubStats>('/api/github/stats')).data;
}

export async function fetchProjects(filters?: ProjectFilters): Promise<Project[]> {
  const p = new URLSearchParams();
  if (filters?.domain && filters.domain !== 'All') p.set('domain',   filters.domain);
  if (filters?.search)   p.set('search',   filters.search);
  if (filters?.sort)     p.set('sort',     filters.sort);
  if (filters?.featured) p.set('featured', 'true');
  const qs = p.toString();
  return (await apiFetch<Project[]>(`/api/projects${qs ? `?${qs}` : ''}`)).data;
}

export async function fetchFeaturedProjects(): Promise<Project[]> {
  return (await apiFetch<Project[]>('/api/projects/featured')).data;
}

export async function fetchProjectBySlug(slug: string): Promise<Project> {
  return (await apiFetch<Project>(`/api/projects/${slug}`)).data;
}

export async function fetchDomains(): Promise<Domain[]> {
  return (await apiFetch<Domain[]>('/api/domains')).data;
}

export async function fetchSkillsAnalytics(): Promise<SkillsAnalytics> {
  return (await apiFetch<SkillsAnalytics>('/api/skills/analytics')).data;
}

export async function fetchTimeline(): Promise<TimelineEntry[]> {
  return (await apiFetch<TimelineEntry[]>('/api/timeline')).data;
}

export async function fetchCertificates(): Promise<Certificate[]> {
  return (await apiFetch<Certificate[]>('/api/certificates')).data;
}

export async function sendAssistantMessage(payload: AssistantRequest): Promise<AssistantResponse> {
  const res = await fetch('/api/assistant', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Assistant request failed');
  return ((await res.json()) as ApiResponse<AssistantResponse>).data;
}
