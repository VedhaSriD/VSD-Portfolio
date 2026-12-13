import { type NextRequest } from 'next/server';
import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchLanguages, fetchCommitCount } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { transformRepo, toSlug } from '@/lib/transformers/project-transformer';
import { getEnv } from '@/lib/env';

export const revalidate = 300;

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const { slug } = await params;

    const repos = await fetchAllRepos(GITHUB_USERNAME);
    const repo  = repos.find((r) => toSlug(r.name) === slug);

    if (!repo) return error('Project not found', 'NOT_FOUND', 404);

    const [languages, readme, commits] = await Promise.all([
      fetchLanguages(GITHUB_USERNAME, repo.name),
      fetchReadme(GITHUB_USERNAME, repo.name),
      fetchCommitCount(GITHUB_USERNAME, repo.name, repo.default_branch),
    ]);

    const project = transformRepo(
      { ...repo, topics: repo.topics ?? [], archived: repo.archived ?? false },
      languages, readme, commits,
    );

    return success(project);
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch project', 'PROJECT_ERROR');
  }
}
