import { success, error } from '@/lib/api-response';
import { fetchAllRepos, fetchUserStats, fetchCommitCount } from '@/lib/github/repos';
import { getEnv } from '@/lib/env';

export const revalidate = 300;

export async function GET() {
  try {
    const { GITHUB_USERNAME } = getEnv();
    const [repos, userStats] = await Promise.all([
      fetchAllRepos(GITHUB_USERNAME),
      fetchUserStats(GITHUB_USERNAME),
    ]);

    const totalStars    = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const totalForks    = repos.reduce((s, r) => s + r.forks_count, 0);
    const totalWatchers = repos.reduce((s, r) => s + r.watchers_count, 0);

    // Commit count: attempt for top 3 repos only to stay within rate limits
    const top3 = repos.slice(0, 3);
    const commitCounts = await Promise.all(
      top3.map((r) => fetchCommitCount(GITHUB_USERNAME, r.name, r.default_branch))
    );
    const totalCommits = commitCounts.every((c) => c === null)
      ? null
      : commitCounts.reduce<number>((s, c) => s + (c ?? 0), 0);

    return success({
      totalRepos:         userStats.publicRepos,
      totalStars,
      totalForks,
      totalCommits,
      totalWatchers,
      contributionStreak: null,
      linesOfCode:        null,
      githubUsername:     GITHUB_USERNAME,
      followers:          userStats.followers,
      following:          userStats.following,
      avatarUrl:          userStats.avatarUrl,
    });
  } catch (err: unknown) {
    return error(err instanceof Error ? err.message : 'Failed to fetch GitHub stats', 'GITHUB_ERROR');
  }
}
