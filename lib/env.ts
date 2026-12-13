const req = (k: string) => {
  const v = process.env[k]?.trim();
  if (!v) throw new Error(`[ENV] Missing: ${k}`);
  return v;
};
const opt = (k: string) => process.env[k]?.trim() || undefined;

export interface Env {
  GITHUB_TOKEN:              string;
  GITHUB_USERNAME:           string;
  SYNC_SECRET:               string;
  GEMINI_API_KEY?:           string;
  OPENROUTER_API_KEY?:       string;
  RESEND_API_KEY?:           string;
  SUPABASE_URL?:             string;
  SUPABASE_ANON_KEY?:        string;
  SUPABASE_SERVICE_ROLE_KEY?:string;
  NODE_ENV:                  string;
}

let _env: Env | null = null;

export function getEnv(): Env {
  if (_env) return _env;
  _env = {
    GITHUB_TOKEN:               req('GITHUB_TOKEN'),
    GITHUB_USERNAME:            req('GITHUB_USERNAME'),
    SYNC_SECRET:                req('SYNC_SECRET'),
    GEMINI_API_KEY:             opt('GEMINI_API_KEY'),
    OPENROUTER_API_KEY:         opt('OPENROUTER_API_KEY'),
    RESEND_API_KEY:             opt('RESEND_API_KEY'),
    SUPABASE_URL:               opt('SUPABASE_URL'),
    SUPABASE_ANON_KEY:          opt('SUPABASE_ANON_KEY'),
    SUPABASE_SERVICE_ROLE_KEY:  opt('SUPABASE_SERVICE_ROLE_KEY'),
    NODE_ENV:                   process.env.NODE_ENV ?? 'development',
  };
  return _env;
}

export function getAIProvider(): 'gemini' | 'openrouter' | 'none' {
  const e = getEnv();
  if (e.GEMINI_API_KEY)     return 'gemini';
  if (e.OPENROUTER_API_KEY) return 'openrouter';
  return 'none';
}
