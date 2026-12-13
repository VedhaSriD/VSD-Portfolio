import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const token    = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME;

  if (!token)    return NextResponse.json({ error: 'GITHUB_TOKEN missing' }, { status: 500 });
  if (!username) return NextResponse.json({ error: 'GITHUB_USERNAME missing' }, { status: 500 });

  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent':  'vsd-portfolio/2.0',
        Accept:        'application/vnd.github+json',
      },
    });

    const data = await res.json();

    return NextResponse.json({
      status:         res.status,
      tokenPrefix:    token.slice(0, 8) + '...',
      username,
      githubResponse: data,
    });
  } catch (err: unknown) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}