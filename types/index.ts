// ============================================================
// types/index.ts — SINGLE SOURCE OF TRUTH
// Every shared interface lives here. No file may redefine these.
// ============================================================

// ── API wrapper ──────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    cached:    boolean;
    source:    'live' | 'cache' | 'fallback';
    cacheAge?: number;
  };
}

export interface ApiError {
  error:     string;
  code:      string;
  timestamp: string;
}

// ── Profile ──────────────────────────────────────────────
export interface DeveloperProfile {
  name:       string;
  nameShort:  string;
  initials:   string;
  title:      string;
  bio:        string;
  philosophy: string;
  location:   string;
  email:      string;
  phone:      string;
  github:     string;
  githubUser: string;
  linkedin:   string;
  roles:      string[];
  education:  Education;
}

export interface Education {
  degree:  string;
  college: string;
  cgpa:    string;
  year:    string;
}

// ── GitHub stats ─────────────────────────────────────────
export interface GitHubStats {
  totalRepos:         number;
  totalStars:         number;
  totalForks:         number;
  totalCommits:       number | null;
  totalWatchers:      number;
  contributionStreak: number | null;
  linesOfCode:        string | null;
  githubUsername:     string;
  followers:          number;
  following:          number;
  avatarUrl:          string;
}

// ── Project ──────────────────────────────────────────────
export type ProjectDomain =
  | 'AI / ML'
  | 'Full Stack'
  | 'Backend'
  | 'Databases'
  | 'Automation'
  | 'APIs'
  | 'Developer Tools'
  | 'IoT'
  | 'Frontend'
  | 'OS Concepts'
  | 'Data Viz'
  | 'Algorithms'
  | 'Systems'
  | 'Other';

export type ProjectStatus   = 'active' | 'completed' | 'archived';
export type ComplexityLevel = 'Junior' | 'Intermediate' | 'Advanced' | 'Senior';

export interface LanguageUsage {
  name:       string;
  percentage: number;
  color:      string;
  bytes?:     number;
}

export interface Project {
  id:               string;
  repoId:           number;
  title:            string;
  tagline:          string;
  description:      string;
  domain:           ProjectDomain;
  domainColor:      string;
  techStack:        string[];
  languages:        LanguageUsage[];
  status:           ProjectStatus;
  featured:         boolean;
  complexity:       ComplexityLevel;
  architectureType: string;
  duration:         string;
  githubUrl:        string | null;
  liveUrl:          string | null;
  stars:            number;
  forks:            number;
  commits:          number | null;
  watchers:         number;
  lastUpdated:      string;
  lastUpdatedRaw:   string;
  engineeringFocus: string[];
  topics:           string[];
  syncedAt:         string;
  repoPrivate:      boolean;
}

export type SortOption = 'latest' | 'stars' | 'complexity' | 'featured';

export interface ProjectFilters {
  domain?:   ProjectDomain | 'All';
  search?:   string;
  sort?:     SortOption;
  featured?: boolean;
}

// ── Domain ───────────────────────────────────────────────
export interface Domain {
  id:           string;
  label:        ProjectDomain;
  icon:         string;
  color:        string;
  description:  string;
  projectCount: number;
  technologies: string[];
  focus:        string;
}

// ── Skills ───────────────────────────────────────────────
export interface SkillsAnalytics {
  categories:           SkillCategory[];
  languageDistribution: LanguageUsage[];
  domainDistribution:   DomainStat[];
}

export interface SkillCategory {
  category: string;
  icon:     string;
  skills:   Skill[];
}

export interface Skill {
  name:  string;
  level: number;
  color: string;
}

export interface DomainStat {
  domain:     ProjectDomain;
  count:      number;
  color:      string;
  percentage: number;
}

// ── Timeline ─────────────────────────────────────────────
export type TimelineType = 'project' | 'learning' | 'achievement' | 'milestone';

export interface TimelineEntry {
  id:          string;
  date:        string;
  dateRaw:     string;
  title:       string;
  description: string;
  type:        TimelineType;
  tags:        string[];
  projectId?:  string;
}

// ── Certificates ─────────────────────────────────────────
export interface Certificate {
  id:            string;
  title:         string;
  issuer:        string;
  platform:      string;
  date:          string;
  color:         string;
  verifyUrl?:    string;
  credentialId?: string;
}

// ── Assistant ────────────────────────────────────────────
export interface AssistantMessage {
  id:      string;
  role:    'user' | 'assistant';
  content: string;
  ts:      number;
}

export interface AssistantRequest {
  message:  string;
  history?: { role: 'user' | 'assistant'; content: string }[];
}

export interface AssistantResponse {
  reply:      string;
  inScope:    boolean;
  confidence: number;
}

// ── Loading ──────────────────────────────────────────────
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
