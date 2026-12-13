'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { LoadingState, ProjectFilters } from '@/types';
import {
  fetchProfile, fetchGitHubStats, fetchProjects,
  fetchFeaturedProjects, fetchDomains, fetchSkillsAnalytics,
  fetchTimeline, fetchCertificates,
} from '@/app/lib/api';

function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data,   setData]   = useState<T | null>(null);
  const [status, setStatus] = useState<LoadingState>('idle');
  const [error,  setError]  = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  const execute = useCallback(async () => {
    abort.current?.abort();
    abort.current = new AbortController();
    setStatus('loading');
    setError(null);
    try {
      const result = await fn();
      setData(result);
      setStatus('success');
    } catch (err: unknown) {
      if ((err as Error)?.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    execute();
    return () => abort.current?.abort();
  }, [execute]);

  return { data, status, error, refetch: execute, isLoading: status === 'loading' };
}

export const useProfile         = () => useAsync(() => fetchProfile(),          []);
export const useGitHubStats     = () => useAsync(() => fetchGitHubStats(),      []);
export const useFeaturedProjects = () => useAsync(() => fetchFeaturedProjects(), []);
export const useDomains         = () => useAsync(() => fetchDomains(),          []);
export const useSkillsAnalytics = () => useAsync(() => fetchSkillsAnalytics(),  []);
export const useTimeline        = () => useAsync(() => fetchTimeline(),         []);
export const useCertificates    = () => useAsync(() => fetchCertificates(),     []);

export function useProjects(filters?: ProjectFilters) {
  const key = JSON.stringify(filters ?? {});
  return useAsync(() => fetchProjects(filters), [key]);
}
