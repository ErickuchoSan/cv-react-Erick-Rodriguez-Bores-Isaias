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

export type SkillCategory = 'security' | 'backend' | 'frontend' | 'devops' | 'ai';

/**
 * What I solve at work, in order of weight (security, modernization, SQL Server, breadth),
 * shown first in the web's "Stack" section. Each proof points to a bullet of the current
 * job in `cv.ts`: keep them in sync.
 */
export const FEATURED_TECH: readonly { name: string; proof: Localized }[] = [
  {
    name: 'OAuth2 · JWT · SAML 2.0',
    proof: { es: 'Hallazgos de Checkmarx (SAST) de 71 a 13, con 0 altos; app de escritorio en Tauri 2 en producción, con cifrado AES-256-GCM en el backend.', en: 'Checkmarx (SAST) findings from 71 to 13, with 0 high; Tauri 2 desktop app in production, with AES-256-GCM encryption on the backend.' },
  },
  {
    name: '.NET 10 + Angular',
    proof: { es: 'De .NET Framework 4.8 + WCF a .NET 10 + Angular 22, como único desarrollador y en producción; pruebas de 34 a casi 1,000.', en: 'From .NET Framework 4.8 + WCF to .NET 10 + Angular 22, as the sole developer and in production; tests from 34 to nearly 1,000.' },
  },
  {
    name: 'SQL Server',
    proof: { es: 'Esquema nuevo y migración de ~2.8 M filas; consulta principal de 9.9 s a 1.95 s.', en: 'New schema and a ~2.8M-row migration; main query from 9.9 s to 1.95 s.' },
  },
  {
    name: 'Python',
    proof: { es: 'Automaticé 3 procesos y creé 2 herramientas de línea de comandos; el alta de empleados retoma desde el paso que falló.', en: 'Automated 3 processes and built 2 command-line tools; employee onboarding resumes from the step that failed.' },
  },
];

/** "Stack" section of the web, one tab per category (tab order = key order). */
export const WEB_SKILLS: Record<SkillCategory, readonly string[]> = {
  security: [
    'OAuth2 / JWT', 'SAML 2.0 / Okta', 'OWASP', 'Checkmarx (SAST)', 'AES / RSA',
    'SonarQube / SonarCloud', 'Trivy',
  ],
  backend: [
    '.NET Core 6/8/10', 'C#', 'SQL Server', 'Stored Procedures', 'CQRS / MediatR', 'Dapper',
    'Entity Framework', 'REST API', 'Swagger', 'Lambda / LINQ', 'Microservices', 'Event-Driven',
    'Python', 'Rust', 'PostgreSQL', 'Redis',
  ],
  frontend: [
    'Angular 17–22', 'TypeScript 5', 'React 19', 'Next.js 16', 'TanStack Query', 'React Hook Form', 'Zod',
    'Framer Motion', 'Vue.js 3', 'JavaScript ES2024', 'Astro', 'Tauri 2', 'Flutter',
    'NestJS 11', 'Tailwind CSS v4', 'Bootstrap 5', 'Chrome Extensions (MV3)',
  ],
  devops: [
    'GitHub / Forgejo Actions', 'CI/CD', 'Docker', 'Linux / Ubuntu Server', 'Nginx',
    'Cloudflare', 'Tailscale', 'DigitalOcean', 'Git / GitHub', 'SCRUM',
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
  { name: 'OAuth2 / JWT + Refresh Token Rotation', since: '2024-09' },
  { name: 'SAML 2.0 (Okta)', since: '2026-10' },
  { name: 'OWASP Top 10', note: { es: 'aplicado en proyectos', en: 'applied in projects' } },
  { name: 'Checkmarx — SAST', since: '2026-06' },
  { name: { es: 'Cifrado AES/RSA', en: 'AES/RSA Encryption' }, since: '2024-05' },
  { name: 'OTP (bcrypt + SHA-256)', since: '2026-03' },
  { name: 'CSRF (HMAC-SHA256)', since: '2026-03' },
  { name: 'Helmet / Security Headers', since: '2026-03' },
  { name: 'C# / .NET Core 6/8/10 · .NET Framework', since: CAREER },
  { name: { es: 'Arquitectura Limpia / DDD', en: 'Clean Architecture / DDD' }, since: '2024-09' },
  { name: 'SOLID', since: '2024-09' },
  { name: 'Dapper · MediatR (CQRS) · FluentValidation · Serilog', since: '2026-07' },
  { name: 'Entity Framework', since: CAREER },
  { name: 'REST API', since: CAREER },
  { name: 'Swagger / OpenAPI', since: '2024-09' },
  { name: { es: 'Expresiones Lambda / LINQ', en: 'Lambda Expressions / LINQ' }, since: CAREER },
  { name: 'xUnit · Moq · Testcontainers · Playwright + axe', since: '2026-07' },
  { name: { es: 'Pruebas Unitarias — Jest + Vitest', en: 'Unit Testing — Jest + Vitest' }, since: '2026-03' },
  { name: 'Event-Driven Architecture', since: '2026-03' },
  { name: { es: 'Microservicios', en: 'Microservices' }, since: '2025-09' },
  { name: 'SQL Server / T-SQL', since: CAREER },
  { name: { es: 'Procedimientos Almacenados', en: 'Stored Procedures' }, since: CAREER },
  { name: 'PostgreSQL 15/16', since: '2025-09' },
  { name: 'Redis — Cache', since: '2026-03' },
  { name: 'Prisma ORM', since: '2026-03' },
  { name: 'Claude Code + MCP (Model Context Protocol) — servidores propios para Jira y Outlook' },
  { name: { es: 'Ingeniería con IA: skills, hooks, subagentes y evals propios (Claude, Gemini)', en: 'AI engineering: own skills, hooks, subagents and evals (Claude, Gemini)' } },
  { name: 'Angular 17–22', since: '2025-09' },
  { name: 'TypeScript 5/6', since: '2025-09' },
  { name: 'React 19', since: '2024-12' },
  { name: 'Next.js 16', since: '2025-10' },
  { name: 'Python 3.x', since: '2025-09' },
  { name: 'TanStack Query', since: '2026-03' },
  { name: 'React Hook Form + Zod', since: '2026-03' },
  // v4 shipped in Jan 2025; first used on Align Designs.
  { name: 'Tailwind CSS v4', since: '2025-10' },
  { name: 'Framer Motion', since: '2026-03' },
  { name: 'jQuery', since: CAREER },
  { name: 'Vue.js 3', since: '2025-09' },
  { name: 'JavaScript ES2024', since: CAREER },
  { name: 'Node.js 18/20', since: CAREER },
  { name: 'NestJS 11', since: '2025-10' },
  { name: 'Astro', since: '2026-10' },
  { name: 'Tauri 2', since: '2026-04' },
  // The facial recognition app's client-side AES-256-GCM module.
  { name: 'Rust', since: '2026-04' },
  { name: 'Flutter / Dart', note: { es: 'apps propias', en: 'own apps' } },
  { name: { es: 'GSAP / HyperFrames — video por código', en: 'GSAP / HyperFrames — video as code' }, since: '2026-10' },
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
  { name: 'pnpm Workspaces — Monorepo', since: '2026-03' },
  { name: 'ApiDog / Postman / Insomnia' },
  { name: 'Chrome Extensions (Manifest V3) · Service Workers · Jira Server REST API · JQL · Okta SSO/MFA', note: { es: 'extensión interna que usa el equipo', en: 'internal extension used by the team' } },
];

/** Sidebar pills of the one-page visual PDF. Keep it at 12 so the page doesn't overflow. */
export const CORE_SKILLS: readonly Localizable[] = [
  'OAuth2 / JWT / SAML',
  'OWASP · SAST',
  { es: 'Cifrado AES / RSA', en: 'AES / RSA Encryption' },
  'C# / .NET Core 6/8/10',
  'Angular 17–22',
  'Clean Arch / CQRS',
  'SQL Server / T-SQL',
  { es: 'Migración de datos', en: 'Data migration' },
  'Claude Code + MCP',
  'Tauri 2',
  'Python',
  'React / TypeScript',
];
