import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchLanguages, fetchCommitCount } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { transformRepo, toSlug } from '@/lib/transformers/project-transformer';
import { FEATURED_SLUGS } from '@/lib/constants';
import { getEnv } from '@/lib/env';

export const revalidate = 300;

export async function GET() {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const repos = await fetchAllRepos(GITHUB_USERNAME);

    // Only process repos matching featured slugs + School Management (private)
    const targetSlugs = new Set<string>(FEATURED_SLUGS);
    const targetRepos = repos.filter((r) => targetSlugs.has(toSlug(r.name)));

    const projects = await Promise.all(
      targetRepos.map(async (repo) => {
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

    // Sort in exact FEATURED_SLUGS order
    const sorted = (FEATURED_SLUGS as readonly string[])
      .map((slug) => projects.find((p) => p.id === slug))
      .filter(Boolean);

    return success(sorted);
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch featured projects', 'FEATURED_ERROR');
  }
}
