/**
 * Skills, one list per output. Each output needs a different granularity (web chips,
 * ATS keywords with years, 12 pills that must fit the one-page PDF), so the lists are
 * separate on purpose — but each is defined once for both languages, and years of
 * experience live only in ATS_SKILLS (computed from `since`).
 *
 * Adding a skill: put it in ATS_SKILLS with its experience; add it to WEB_SKILLS if it
 * deserves a chip on the site, and to CORE_SKILLS only if it is top-12 material.
 */
import type { Localizable, Localized } from '../i18n/lang';
import type { YearMonth } from '../lib/format';
import { CAREER_START } from './cv';

export type SkillCategory = 'backend' | 'frontend' | 'devops' | 'ai';

/**
 * The most advanced tech used at work, shown first in the web's "Stack" section.
 * Each proof points to a bullet of the current job in `cv.ts`: keep them in sync.
 */
export const FEATURED_TECH: readonly { name: string; proof: Localized }[] = [
  {
    name: 'Tauri 2 + Rust',
    proof: { es: 'App de escritorio de reconocimiento facial en producción, con cifrado AES-256-GCM en Rust.', en: 'Facial recognition desktop app in production, with AES-256-GCM encryption in Rust.' },
  },
  {
    name: '.NET 10 + Angular',
    proof: { es: 'Portal de auditoría y denuncias reconstruido de punta a punta y en producción: 145 endpoints.', en: 'Audit and complaint portal rebuilt end to end and in production: 145 endpoints.' },
  },
  {
    name: 'Python',
    proof: { es: 'Automatización de 5+ procesos: ~8 h/semana menos de trabajo manual.', en: 'Automation of 5+ processes: ~8 h/week less manual work.' },
  },
  {
    name: 'SQL Server',
    proof: { es: 'Esquema nuevo y migración de ~4.8 M filas; consulta principal de 9.9 s a 1.95 s.', en: 'New schema and a ~4.8M-row migration; main query from 9.9 s to 1.95 s.' },
  },
];

/** "Stack" section of the web, one tab per category (tab order = key order). */
export const WEB_SKILLS: Record<SkillCategory, readonly string[]> = {
  backend: [
    '.NET Core 6/8/10', 'C#', 'SQL Server', 'PostgreSQL', 'Python', 'Rust',
    'Entity Framework', 'Dapper', 'CQRS / MediatR', 'Stored Procedures', 'REST API', 'Swagger',
    'Lambda / LINQ', 'Redis', 'Microservices', 'Event-Driven',
  ],
  frontend: [
    'React 19', 'Next.js 16', 'TanStack Query', 'React Hook Form', 'Zod',
    'Framer Motion', 'Vue.js 3', 'Angular 17–22', 'JavaScript ES2024', 'Astro', 'Tauri 2', 'Flutter',
    'TypeScript 5', 'NestJS 11', 'Tailwind CSS v4', 'Bootstrap 5', 'Chrome Extensions (MV3)',
  ],
  devops: [
    'GitHub / Forgejo Actions', 'CI/CD', 'SonarQube / SonarCloud', 'Docker',
    'Linux / Ubuntu Server', 'Nginx', 'Cloudflare', 'Tailscale', 'Trivy',
    'DigitalOcean', 'Git / GitHub', 'OWASP', 'Checkmarx (SAST)', 'SAML 2.0 / Okta', 'SCRUM',
  ],
  ai: [
    'Claude Code', 'Skills + Hooks', 'Subagents', 'MCP', 'Evals (LLM-as-judge)',
    'Gemini TTS', 'ElevenLabs', 'Blender + Meshy', 'whisper.cpp',
  ],
};

export interface AtsSkill {
  name: Localizable;
  /** When this skill started ('YYYY-MM'); the duration is computed: "3 años" / "6 months". */
  since?: YearMonth;
  /** Shown in place of a duration, e.g. "(applied in projects)". */
  note?: Localized;
}

/** Skills practiced on the self-hosted server (see the homelab case study) rather than at a job. */
const HOMELAB: Localized = { es: 'homelab propio', en: 'own homelab' };

/** No skill can be older than the career. */
const CAREER = CAREER_START;

/** "Technical skills" line of the ATS PDF — the only place that states years per skill. */
export const ATS_SKILLS: readonly AtsSkill[] = [
  { name: 'C# / .NET Core 6/8/10 · .NET Framework', since: CAREER },
  { name: 'SQL Server / T-SQL', since: CAREER },
  { name: { es: 'Procedimientos Almacenados', en: 'Stored Procedures' }, since: CAREER },
  { name: 'PostgreSQL 15/16', since: '2025-09' },
  { name: 'Redis — Cache', since: '2026-03' },
  { name: 'Python 3.x', since: '2025-09' },
  { name: { es: 'Expresiones Lambda / LINQ', en: 'Lambda Expressions / LINQ' }, since: CAREER },
  { name: 'React 19', since: '2024-12' },
  { name: 'Next.js 16', since: '2025-10' },
  { name: 'TanStack Query', since: '2026-03' },
  { name: 'React Hook Form + Zod', since: '2026-03' },
  // v4 shipped in Jan 2025; first used on Align Designs.
  { name: 'Tailwind CSS v4', since: '2025-10' },
  { name: 'Framer Motion', since: '2026-03' },
  { name: 'jQuery', since: CAREER },
  { name: 'Vue.js 3', since: '2025-09' },
  { name: 'Angular 17–22', since: '2025-09' },
  { name: 'TypeScript 5/6', since: '2025-09' },
  { name: 'JavaScript ES2024', since: CAREER },
  { name: 'Node.js 18/20', since: CAREER },
  { name: 'NestJS 11', since: '2025-10' },
  { name: 'Astro', since: '2026-10' },
  { name: 'Tauri 2', since: '2026-04' },
  // The facial recognition app's client-side AES-256-GCM module.
  { name: 'Rust', since: '2026-04' },
  { name: 'Flutter / Dart', note: { es: 'apps propias', en: 'own apps' } },
  { name: { es: 'GSAP / HyperFrames — video por código', en: 'GSAP / HyperFrames — video as code' }, since: '2026-10' },
  { name: 'REST API', since: CAREER },
  { name: 'Swagger / OpenAPI', since: '2024-09' },
  { name: 'Entity Framework', since: CAREER },
  { name: 'Dapper · MediatR (CQRS) · FluentValidation · Serilog', since: '2026-07' },
  { name: 'Prisma ORM', since: '2026-03' },
  { name: 'OAuth2 / JWT + Refresh Token Rotation', since: '2024-09' },
  { name: 'SAML 2.0 (Okta)', since: '2026-10' },
  { name: 'OTP (bcrypt + SHA-256)', since: '2026-03' },
  { name: { es: 'Cifrado AES/RSA', en: 'AES/RSA Encryption' }, since: '2024-05' },
  { name: 'CSRF (HMAC-SHA256)', since: '2026-03' },
  { name: 'Helmet / Security Headers', since: '2026-03' },
  { name: 'Checkmarx — SAST', since: '2026-06' },
  { name: 'OWASP Top 10', note: { es: 'aplicado en proyectos', en: 'applied in projects' } },
  { name: { es: 'Pruebas Unitarias — Jest + Vitest', en: 'Unit Testing — Jest + Vitest' }, since: '2026-03' },
  { name: 'xUnit · Moq · Testcontainers · Playwright + axe', since: '2026-07' },
  { name: 'SonarCloud', since: '2026-03' },
  { name: 'SCRUM', since: '2025-11' },
  { name: 'Docker', since: '2025-09' },
  { name: 'GitHub Actions / CI/CD', since: '2025-09' },
  { name: 'DigitalOcean — VPS + Spaces (S3)', since: '2026-03' },
  { name: 'Linux — Ubuntu Server 24.04 LTS', note: HOMELAB },
  { name: 'SonarQube + Forgejo Actions (self-hosted)', note: HOMELAB },
  { name: 'Nginx Proxy Manager / Cloudflare / Tailscale', note: HOMELAB },
  { name: { es: 'Trivy — Escaneo de CVEs', en: 'Trivy — CVE Scanning' }, note: HOMELAB },
  { name: 'Git / GitHub', since: CAREER },
  { name: 'SOLID', since: '2024-09' },
  { name: { es: 'Arquitectura Limpia / DDD', en: 'Clean Architecture / DDD' }, since: '2024-09' },
  { name: 'Event-Driven Architecture', since: '2026-03' },
  { name: { es: 'Microservicios', en: 'Microservices' }, since: '2025-09' },
  { name: 'pnpm Workspaces — Monorepo', since: '2026-03' },
  { name: 'ApiDog / Postman / Insomnia' },
  { name: 'Claude Code + MCP (Model Context Protocol) — servidores propios para Jira y Outlook' },
  { name: 'Chrome Extensions (Manifest V3) · Service Workers · Jira Server REST API · JQL · Okta SSO/MFA', note: { es: 'extensión interna en producción', en: 'internal extension in production' } },
  { name: { es: 'Ingeniería con IA: skills, hooks, subagentes y evals propios (Claude, Gemini)', en: 'AI engineering: own skills, hooks, subagents and evals (Claude, Gemini)' } },
];

/** Sidebar pills of the one-page visual PDF. Keep it at 12 so the page doesn't overflow. */
export const CORE_SKILLS: readonly Localizable[] = [
  'C# / .NET Core 6/8/10',
  'Angular 17–22',
  'SQL Server / T-SQL',
  'Python',
  'Tauri 2 + Rust',
  'TypeScript 5/6',
  'React 19 / Next.js 16',
  'Entity Framework',
  'OAuth2 / JWT',
  { es: 'Cifrado AES / RSA', en: 'AES / RSA Encryption' },
  'Docker',
  'SOLID / Clean Arch',
];
