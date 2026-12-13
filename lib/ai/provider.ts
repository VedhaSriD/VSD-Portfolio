import { getEnv, getAIProvider } from '@/lib/env';

function extractJSON(raw: string): string {
  const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence?.[1]) return fence[1].trim();
  const s = raw.indexOf('{'), e = raw.lastIndexOf('}');
  if (s !== -1 && e > s) return raw.slice(s, e + 1);
  return raw.trim();
}

export async function callAI(prompt: string, systemPrompt: string): Promise<string> {
  const provider = getAIProvider();
  const env      = getEnv();

  if (provider === 'gemini' && env.GEMINI_API_KEY) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents:           [{ parts: [{ text: prompt }]    }],
          generationConfig:   { temperature: 0.3, maxOutputTokens: 800 },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini ${res.status}`);
    const d = await res.json();
    return extractJSON(d?.candidates?.[0]?.content?.parts?.[0]?.text ?? '');
  }

  if (provider === 'openrouter' && env.OPENROUTER_API_KEY) {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.OPENROUTER_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct',
        messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: prompt }],
        temperature: 0.3, max_tokens: 800,
      }),
    });
    if (!res.ok) throw new Error(`OpenRouter ${res.status}`);
    const d = await res.json();
    return extractJSON(d?.choices?.[0]?.message?.content ?? '');
  }

  throw new Error('No AI provider configured');
}
