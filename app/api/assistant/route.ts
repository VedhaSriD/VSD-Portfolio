import { type NextRequest, NextResponse } from 'next/server';
import { isInScope, buildSystemPrompt } from '@/lib/assistant/guardrails';
import { buildAssistantContext } from '@/lib/assistant/context';
import { callAI } from '@/lib/ai/provider';
import { fetchAllRepos, fetchLanguages, fetchCommitCount } from '@/lib/github/repos';
import { fetchReadme } from '@/lib/github/readme';
import { transformRepo } from '@/lib/transformers/project-transformer';
import { getEnv } from '@/lib/env';
import type { AssistantRequest, AssistantResponse, ApiResponse } from '@/types';

export const dynamic = 'force-dynamic';

const OUT_OF_SCOPE: AssistantResponse = {
  reply:      "I'm scoped to answer only about Vedha Sri's portfolio — her projects, skills, education, certificates, and contact details. Could you ask something along those lines?",
  inScope:    false,
  confidence: 0,
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AssistantRequest;
    const { message, history = [] } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required', code: 'MISSING_MESSAGE', timestamp: new Date().toISOString() }, { status: 400 });
    }

    // Scope check — no AI call for off-topic
    if (!isInScope(message)) {
      const res: ApiResponse<AssistantResponse> = {
        data: OUT_OF_SCOPE,
        meta: { timestamp: new Date().toISOString(), cached: false, source: 'live' },
      };
      return NextResponse.json(res);
    }

    // Build context from live project data
    const { GITHUB_USERNAME } = getEnv();
    let context = '';
    try {
      const repos = await fetchAllRepos(GITHUB_USERNAME);
      const projects = await Promise.all(
        repos.slice(0, 8).map(async (repo) => {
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
      context = buildAssistantContext(projects);
    } catch {
      // Use static context if GitHub is unavailable
      context = buildAssistantContext([]);
    }

    const systemPrompt = buildSystemPrompt(context);
    const historyText  = history
      .slice(-6)
      .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
      .join('\n');
    const fullPrompt   = `${historyText ? `Previous conversation:\n${historyText}\n\n` : ''}User question: ${message}`;

    const reply = await callAI(fullPrompt, systemPrompt);

    const res: ApiResponse<AssistantResponse> = {
      data: { reply: reply || 'I could not generate a response. Please try again.', inScope: true, confidence: 0.9 },
      meta: { timestamp: new Date().toISOString(), cached: false, source: 'live' },
    };
    return NextResponse.json(res);
  } catch (err: unknown) {
    const reason = err instanceof Error ? err.message : 'Unknown error';
    const res: ApiResponse<AssistantResponse> = {
      data: {
        reply: `I'm having trouble connecting right now (${reason}). Please try again in a moment, or reach Vedha directly at dhangarvedha@gmail.com.`,
        inScope: true, confidence: 0,
      },
      meta: { timestamp: new Date().toISOString(), cached: false, source: 'fallback' },
    };
    return NextResponse.json(res);
  }
}
