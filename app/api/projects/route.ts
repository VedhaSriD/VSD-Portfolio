import { type NextRequest } from 'next/server';
import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchLanguages, fetchCommitCount } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { transformRepo } from '@/lib/transformers/project-transformer';
import { FEATURED_SLUGS } from '@/lib/constants';
import { getEnv } from '@/lib/env';
import type { Project, ProjectDomain, SortOption } from '@/types';

export const revalidate = 300;

const COMPLEXITY_ORDER: Record<string, number> = { Senior: 4, Advanced: 3, Intermediate: 2, Junior: 1 };

export async function GET(req: NextRequest) {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const sp       = new URL(req.url).searchParams;
    const domain   = sp.get('domain') ?? 'All';
    const search   = sp.get('search')?.toLowerCase() ?? '';
    const sort     = (sp.get('sort') ?? 'featured') as SortOption;
    const featured = sp.get('featured') === 'true';

    const repos = await fetchAllRepos(GITHUB_USERNAME);

    const projects: Project[] = await Promise.all(
      repos.map(async (repo) => {
        const [languages, readme, commits] = await Promise.all([
          fetchLanguages(GITHUB_USERNAME, repo.name),
          fetchReadme(GITHUB_USERNAME, repo.name),
          fetchCommitCount(GITHUB_USERNAME, repo.name, repo.default_branch),
        ]);
        return transformRepo(
          { ...repo, topics: repo.topics ?? [], archived: repo.archived ?? false },
          languages, readme, commits,
        );
      })
    );

    let filtered = projects;
    if (domain !== 'All') filtered = filtered.filter((p) => p.domain === (domain as ProjectDomain));
    if (search)           filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(search) ||
      p.tagline.toLowerCase().includes(search) ||
      p.techStack.some((t) => t.toLowerCase().includes(search))
    );
    if (featured)         filtered = filtered.filter((p) => p.featured);

    if (sort === 'featured') {
      filtered.sort((a, b) => {
        const ai = (FEATURED_SLUGS as readonly string[]).indexOf(a.id);
        const bi = (FEATURED_SLUGS as readonly string[]).indexOf(b.id);
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        if (ai !== -1 && bi !== -1) return ai - bi;
        return b.stars - a.stars;
      });
    } else if (sort === 'latest') {
      filtered.sort((a, b) => new Date(b.lastUpdatedRaw).getTime() - new Date(a.lastUpdatedRaw).getTime());
    } else if (sort === 'stars') {
      filtered.sort((a, b) => b.stars - a.stars);
    } else if (sort === 'complexity') {
      filtered.sort((a, b) => (COMPLEXITY_ORDER[b.complexity] ?? 0) - (COMPLEXITY_ORDER[a.complexity] ?? 0));
    }

    return success(filtered);
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch projects', 'PROJECTS_ERROR');
  }
}
