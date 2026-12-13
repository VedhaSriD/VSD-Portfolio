import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchLanguages, fetchCommitCount } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { transformRepo } from '@/lib/transformers/project-transformer';
import { buildSkillsAnalytics } from '@/lib/analytics/skills';
import { getEnv } from '@/lib/env';

export const revalidate = 300;

export async function GET() {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const repos = await fetchAllRepos(GITHUB_USERNAME);

    const projects = await Promise.all(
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

    return success(buildSkillsAnalytics(projects));
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch skills analytics', 'SKILLS_ERROR');
  }
}
