/**
 * Showcase projects — everything about a project lives in its entry, in display order.
 * `tech` is the headline list (web preview chips + both PDFs); `stack` is the full
 * breakdown shown in the case study. To publish a demo, set `demo` to
 * `{ status: 'live', url }` and every badge updates; `private` is for work that is
 * never exposed publicly (infrastructure), so it gets no "coming soon" promise.
 */
import type { Localizable, Localized } from '../i18n/lang';
import { METRICS } from './cv';

export type DemoState =
  | { status: 'live'; url: string }
  | { status: 'in-construction' }
  | { status: 'private' };

/** Case-study stack columns, in display order. A project lists only the ones it uses. */
export type StackGroup = 'backend' | 'frontend' | 'infra' | 'cicd' | 'security' | 'observability' | 'testing';
export const STACK_GROUPS: readonly StackGroup[] = [
  'backend', 'frontend', 'infra', 'cicd', 'security', 'observability', 'testing',
];

export interface ProjectFacts {
  id: string;
  name: string;
  color: string;
  year: string;
  kind: Localizable;
  tagline: string;
  description: Localized;
  problem: Localized;
  solution: readonly Localized[];
  architecturePatterns: readonly string[];
  highlights: readonly { title: Localizable; summary: Localized }[];
  stack: Partial<Record<StackGroup, readonly Localizable[]>>;
  metrics: readonly { value: string; label: Localized }[];
  role: Localized;
  demo: DemoState;
  tech: readonly string[];
  /** Listed in both PDFs. The visual PDF is one page and the ATS one fills 3: measure before adding. */
  pdf: boolean;
}

export const PROJECTS = [
  {
    id: 'align-designs',
    name: 'Align Designs Platform',
    color: '#ff5b2e',
    year: '2025—',
    kind: { es: 'SaaS · Diseño de Interiores', en: 'SaaS · Interior Design' },
    tagline: 'SaaS · Interior Design · Multi-role',
    description: {
      es: 'SaaS full-stack para gestión de proyectos de diseño de interiores — pipeline multi-fase, facturación, RBAC 3 roles y CI/CD automatizado.',
      en: 'Full-stack SaaS for interior design project management — multi-phase pipeline, billing, 3-role RBAC and automated CI/CD.',
    },
    problem: {
      es: 'Estudio de diseño de interiores operaba con procesos fragmentados: seguimiento de proyectos por correo, facturación manual, archivos sin versionar y sin separación de acceso entre staff interno y clientes externos.',
      en: 'An interior design studio operated with fragmented processes: project tracking via email, manual billing, unversioned files and no access separation between internal staff and external clients.',
    },
    solution: [
      {
        es: 'Construí SaaS multi-tenant para gestión del ciclo completo del cliente: brief → entregables → facturación → cierre.',
        en: 'Built multi-tenant SaaS managing the full client lifecycle: brief → deliverables → billing → close.',
      },
      {
        es: 'Implementé RBAC con 3 roles (Admin / Cliente / Empleado) + sub-cliente invitado con acceso por proyecto, OTP email auth, JWT + Redis blacklist.',
        en: 'Implemented RBAC with 3 roles (Admin / Client / Employee) + guest sub-client access scoped per project, OTP email auth, JWT + Redis blacklist.',
      },
      {
        es: 'Diseñé pipeline de proyecto de 5 fases con stage-gating, ciclos de aprobación de archivos en 2 niveles (admin → cliente) y versionado de entregables.',
        en: 'Designed 5-phase project pipeline with stage-gating, 2-level file approval cycles (admin → client) and deliverable versioning.',
      },
      {
        es: 'Construí sistema de facturación con ítems dinámicos, flujo de aprobación de pagos, entrega automática por email y sync de estado en tiempo real.',
        en: 'Built invoice system with dynamic line items, payment approval flow, automated email delivery and real-time status sync.',
      },
      {
        es: 'CI/CD completo: GitHub Actions → auto-deploy a dev, deploys a producción con rollback automático por health check fallido.',
        en: 'Full CI/CD: GitHub Actions → auto-deploy to dev, gated production deploys with automatic rollback on health check failure.',
      },
    ],
    architecturePatterns: ['Clean Architecture', 'DDD', 'SOLID', 'Modular Monorepo', 'Repository Pattern', 'Domain Events'],
    highlights: [
      {
        title: 'Auth & RBAC',
        summary: {
          es: 'JWT + refresh rotation (admins) y OTP bcrypt (clientes). CSRF HMAC-SHA256, Helmet (CSP/HSTS), rate limiting y account lockout tras 5 intentos.',
          en: 'JWT + refresh rotation (admins) and OTP bcrypt (clients). CSRF HMAC-SHA256, Helmet (CSP/HSTS), rate limiting and account lockout after 5 attempts.',
        },
      },
      {
        title: { es: 'Facturación', en: 'Billing' },
        summary: {
          es: 'Ítems dinámicos, flujo de aprobación de pagos, entrega automatizada por email y sincronización de estado en tiempo real.',
          en: 'Dynamic line items, payment approval flow, automated email delivery and real-time status sync.',
        },
      },
      {
        title: 'CI/CD',
        summary: {
          es: 'GitHub Actions multi-stage con SonarCloud, Codecov, Lighthouse y Playwright E2E, rollback automático.',
          en: 'Multi-stage GitHub Actions with SonarCloud, Codecov, Lighthouse and Playwright E2E, automatic rollback.',
        },
      },
    ],
    stack: {
      backend: ['NestJS 11', 'Prisma', 'PostgreSQL 15', 'Redis', 'TypeScript 5'],
      frontend: ['Next.js 16', 'React 19', 'TanStack Query', 'Tailwind v4', 'Zod'],
      infra: ['Docker', 'DigitalOcean', 'GitHub Actions', 'Nginx'],
      testing: ['Jest', 'Vitest', 'Playwright'],
    },
    metrics: [
      { value: METRICS.testSuites, label: { es: 'Suites de tests', en: 'Test suites' } },
      { value: '3', label: { es: 'Roles + RBAC', en: 'Roles + RBAC' } },
      { value: '5', label: { es: 'Fases de pipeline', en: 'Pipeline phases' } },
    ],
    role: {
      es: 'Solo developer · End-to-end · Diseño, arquitectura, implementación, deployment y mantenimiento.',
      en: 'Solo developer · End-to-end · Design, architecture, implementation, deployment and maintenance.',
    },
    demo: { status: 'live', url: 'https://aligndesignsllc-dev.org/' },
    tech: ['NestJS 11', 'Next.js 16', 'PostgreSQL 15', 'Prisma', 'Redis', 'Docker', 'DigitalOcean', 'JWT/OTP'],
    // Both PDFs already list it as a job with its bullets.
    pdf: false,
  },
  {
    id: 'claude-code-kit',
    name: 'Claude Code Toolkit',
    color: '#d97757',
    year: '2026—',
    kind: { es: 'Ingeniería con IA · Herramientas', en: 'AI engineering · Tooling' },
    tagline: 'Skills · Agents · Hooks · Evals',
    description: {
      es: 'Kit propio de Claude Code: 46 skills medidas con y sin skill (~100% vs ~50% de criterios), hooks que verifican antes de cerrar e instalador reproducible.',
      en: 'My own Claude Code kit: 46 skills measured with and without the skill (~100% vs ~50% of criteria), hooks that verify before closing and a reproducible installer.',
    },
    problem: {
      es: 'Un asistente de IA sin reglas repite errores, inventa cifras y declara "listo" sin probar nada. Quería saber, con números, si cada instrucción que le doy mejora el resultado o solo gasta contexto, y que el mismo flujo funcione en cualquier máquina y para cualquier oficio.',
      en: 'An AI assistant without rules repeats mistakes, makes up numbers and says "done" without testing anything. I wanted to know, with numbers, whether each instruction I give it improves the result or just spends context, and to have the same workflow work on any machine and for any trade.',
    },
    solution: [
      {
        es: 'Escribí 46 skills propias: 45 rúbricas de expertos (código, seguridad, datos, UX, infraestructura, video, contabilidad…) con principios de ID estable, y una fábrica que investiga contra fuentes primarias y verifica cada dato antes de escribir una skill nueva.',
        en: 'Wrote 46 skills of my own: 45 expert rubrics (code, security, data, UX, infrastructure, video, accounting…) with stable-ID principles, plus a factory skill that researches primary sources and verifies every fact before writing a new skill.',
      },
      {
        es: 'Mido cada skill con y sin ella sobre 402 tareas calificadas: un modelo responde, otro califica a ciegas en orden aleatorio y los totales los suma un script, porque el calificador contaba mal los denominadores. Las 45 rúbricas salen mejor con skill: ~100% vs ~50% de criterios.',
        en: 'I measure every skill with and without it on 402 graded tasks: one model answers, another grades blind in random order, and a script adds up the totals because the grader miscounted denominators. All 45 rubrics score higher with the skill: ~100% vs ~50% of criteria.',
      },
      {
        es: 'Hooks propios en 8 eventos del ciclo de Claude Code: bloquean comandos prohibidos, frenan el "listo" si no corrió la verificación, enrutan cada pedido a sus expertos y avisan cuando el contexto se llena. Ajusté sus falsas alarmas con 8,567 prompts reales: de 237 a 31.',
        en: 'Custom hooks on 8 Claude Code lifecycle events: they block forbidden commands, stop a "done" when verification never ran, route each request to its experts and warn as the context fills up. I tuned their false alarms on 8,567 real prompts: from 237 down to 31.',
      },
      {
        es: 'Orquestación con modelo y esfuerzo por tarea: implementador + revisor por cada paso, revisión del plan en contexto limpio, modelos chicos para lo mecánico y el grande para la revisión final. Agentes en paralelo cuando el trabajo se divide: 6 tradujeron un portal completo.',
        en: 'Orchestration with a model and effort level per task: implementer + reviewer for each step, plan review in a fresh context, small models for mechanical work and the large one for the final review. Parallel agents when the work splits: 6 of them translated a whole portal.',
      },
      {
        es: 'Un instalador con capas (configuración, plugins, skills, MCP), simulación previa y verificación instala el kit en otra máquina; 17 áreas de trabajo dejan elegir solo lo que cada persona usa. 1,915 pruebas en verde.',
        en: 'A layered installer (config, plugins, skills, MCP) with a dry run and a verify step sets the kit up on another machine; 17 work areas let each person pick only what they use. 1,915 tests passing.',
      },
      {
        es: 'Memoria que aprende: cada error repetido o corrección se anota en un vault de Obsidian al momento, y a la tercera vez se propone convertirlo en hook, lint o prueba. Una auditoría semanal automática en mi servidor vuelve a medir las skills.',
        en: 'Memory that learns: every repeated mistake or correction is written to an Obsidian vault on the spot, and the third time it is proposed as a hook, lint rule or test. A weekly automated audit on my server re-measures the skills.',
      },
    ],
    architecturePatterns: ['Eval-driven Development', 'LLM-as-Judge (blind)', 'Implementer + Reviewer', 'Guardrails as Hooks', 'Configuration as Code', 'Progressive Disclosure'],
    highlights: [
      {
        title: { es: 'Medido, no supuesto', en: 'Measured, not assumed' },
        summary: {
          es: '402 tareas calificadas a ciegas, con y sin skill. Las 45 rúbricas mejoran el resultado: ~100% vs ~50% de criterios cumplidos.',
          en: '402 blind-graded tasks, with and without the skill. All 45 rubrics improve the result: ~100% vs ~50% of criteria met.',
        },
      },
      {
        title: { es: 'Guardas en hooks', en: 'Guardrails in hooks' },
        summary: {
          es: 'Lo que no debe pasar no depende de que el modelo lo recuerde: un hook lo frena. Falsas alarmas de 237 a 31 sobre 8,567 prompts reales.',
          en: 'What must not happen doesn’t depend on the model remembering it: a hook stops it. False alarms from 237 down to 31 over 8,567 real prompts.',
        },
      },
      {
        title: { es: 'Reproducible', en: 'Reproducible' },
        summary: {
          es: 'Instalador por capas con simulación y verificación, 17 áreas, 5 agentes y 1,915 pruebas. Funciona igual en mi casa, en el trabajo y para otras personas.',
          en: 'Layered installer with a dry run and verification, 17 areas, 5 agents and 1,915 tests. Works the same at home, at work and for other people.',
        },
      },
    ],
    stack: {
      backend: ['Python', 'pytest', 'Bash'],
      infra: ['Claude Code', 'Claude API', 'MCP', 'Obsidian'],
      cicd: ['GitHub', 'Forgejo Actions', 'cron'],
      testing: [{ es: 'Evals con y sin skill', en: 'With/without-skill evals' }, { es: 'Pruebas de disparo', en: 'Trigger tests' }, 'pytest'],
    },
    metrics: [
      { value: '~100% vs ~50%', label: { es: 'Criterios con y sin skill', en: 'Criteria with vs without skill' } },
      { value: '46', label: { es: 'Skills propias medidas', en: 'Own skills, measured' } },
      { value: '~980', label: { es: 'Commits en 7 semanas', en: 'Commits in 7 weeks' } },
    ],
    role: {
      es: 'Autor único · Diseño del kit, skills, hooks, evals e instalador. Repositorios privados.',
      en: 'Sole author · Kit design, skills, hooks, evals and installer. Private repositories.',
    },
    demo: { status: 'private' },
    tech: ['Claude Code', 'Skills', 'Hooks', 'Subagents', 'MCP', 'Evals', 'Python', 'pytest'],
    pdf: true,
  },
  {
    id: 'ginx-estudio',
    name: 'Ginx Estudio',
    color: '#c026d3',
    year: '2026—',
    kind: { es: 'Cliente freelance · Web + panel', en: 'Freelance client · Website + panel' },
    tagline: 'Website · Ops panel · Local SEO · AI video',
    description: {
      es: 'Sitio y panel interno para un negocio de fiestas infantiles en CDMX: clientes, cotizaciones y mensajes de WhatsApp, más marca, SEO local y video hecho con IA.',
      en: 'Website and internal panel for a kids’ party business in Mexico City: clients, quotes and WhatsApp messages, plus brand, local SEO and AI-made video.',
    },
    problem: {
      es: 'Un negocio chico que vive de WhatsApp y recomendaciones no aparecía en Google, llevaba clientes y cotizaciones a mano y no tenía con qué mostrar su trabajo.',
      en: 'A small business living on WhatsApp and referrals didn’t show up on Google, tracked clients and quotes by hand and had nothing to show its work with.',
    },
    solution: [
      {
        es: 'Sitio en React 19 + Vite con prerender, servido por nginx en mi servidor detrás de Cloudflare (HTTPS obligatorio, HSTS, TLS 1.2+), con CI en cada PR y análisis de SonarQube.',
        en: 'React 19 + Vite site with prerendering, served by nginx on my server behind Cloudflare (forced HTTPS, HSTS, TLS 1.2+), with CI on every PR and SonarQube analysis.',
      },
      {
        es: 'Panel interno de clientes, cotizaciones y mensajes: plantillas de WhatsApp con el nombre del cliente y clientes activos o dormidos según su último contacto, que se reactivan solos al escribirles.',
        en: 'Internal panel for clients, quotes and messages: WhatsApp templates with the client’s name, and active or dormant clients by last contact that reactivate on their own when messaged.',
      },
      {
        es: 'SEO local: sitemap con hreflang, Search Console, Bing y perfil de Google. Lighthouse móvil: 100 en SEO y accesibilidad.',
        en: 'Local SEO: sitemap with hreflang, Search Console, Bing and Google Business Profile. Mobile Lighthouse: 100 for SEO and accessibility.',
      },
      {
        es: 'Pruebas que cuidan al cliente: 1,070 en el panel y 347 en el sitio. Una prueba que dependía de la fecha se detectó antes de que rompiera el CI.',
        en: 'Tests that protect the client: 1,070 in the panel and 347 on the site. A date-dependent test was caught before it broke CI.',
      },
      {
        es: 'Contenido con IA: reels con narración de Gemini TTS y ElevenLabs renderizados con HTML, fotos recortadas y escaladas con modelos locales (BiRefNet, Real-ESRGAN) y una mascota 3D de Meshy con esqueleto en Blender.',
        en: 'AI content: reels narrated with Gemini TTS and ElevenLabs and rendered from HTML, photos cut out and upscaled with local models (BiRefNet, Real-ESRGAN) and a 3D mascot from Meshy rigged in Blender.',
      },
      {
        es: 'Revisé el diseño contra una rúbrica de principios con 3 agentes en paralelo: de 42 a ~48 de 55 criterios.',
        en: 'Reviewed the design against a principles rubric with 3 parallel agents: from 42 to ~48 of 55 criteria.',
      },
    ],
    architecturePatterns: ['Prerendered SPA', 'Monorepo (web + panel)', 'Optimistic Concurrency', 'Local SEO', 'CI per PR'],
    highlights: [
      {
        title: { es: 'Panel a la medida', en: 'Custom panel' },
        summary: {
          es: 'Clientes, cotizaciones y mensajes de WhatsApp en un solo lugar, con 1,070 pruebas.',
          en: 'Clients, quotes and WhatsApp messages in one place, with 1,070 tests.',
        },
      },
      {
        title: { es: 'Encontrable', en: 'Findable' },
        summary: {
          es: 'SEO local con hreflang, Search Console y perfil de Google; Lighthouse móvil 100 en SEO y accesibilidad.',
          en: 'Local SEO with hreflang, Search Console and Google Business Profile; mobile Lighthouse 100 for SEO and accessibility.',
        },
      },
      {
        title: { es: 'Video con IA', en: 'AI video' },
        summary: {
          es: 'Reels narrados con voces de IA y renderizados desde HTML, sin editor de video.',
          en: 'Reels narrated with AI voices and rendered from HTML, no video editor needed.',
        },
      },
    ],
    stack: {
      backend: ['Node.js', 'SQLite'],
      frontend: ['React 19', 'Vite', 'TypeScript'],
      infra: ['nginx', 'Cloudflare', 'Docker'],
      cicd: ['Forgejo Actions', 'SonarQube'],
      testing: ['Vitest', 'Playwright', 'Lighthouse'],
    },
    metrics: [
      { value: '1,070', label: { es: 'Pruebas del panel', en: 'Panel tests' } },
      { value: '100', label: { es: 'SEO y accesibilidad (Lighthouse móvil)', en: 'SEO and accessibility (mobile Lighthouse)' } },
      { value: '3', label: { es: 'Agentes auditando el diseño', en: 'Agents auditing the design' } },
    ],
    role: {
      es: 'Único desarrollador · Sitio, panel, despliegue, SEO, marca y video.',
      en: 'Sole developer · Website, panel, deployment, SEO, brand and video.',
    },
    demo: { status: 'live', url: 'https://ginxestudio.com' },
    tech: ['React 19', 'Vite', 'Node.js', 'SQLite', 'nginx', 'Cloudflare', 'Forgejo Actions', 'Gemini TTS'],
    pdf: false,
  },
  {
    id: 'sos-sistemas',
    name: 'SOS Sistemas',
    color: '#2563eb',
    year: '2026—',
    kind: { es: 'Negocio familiar · Web + operación', en: 'Family business · Website + operations' },
    tagline: 'Bilingual website · Ops panel · Automation',
    description: {
      es: 'Sitio bilingüe y panel de operación para un taller de reparación de computadoras y redes en Aguascalientes: trabajos, recolección, entrega y agenda, más SEO local y publicación automatizada en redes.',
      en: 'Bilingual website and operations panel for a computer and network repair shop in Aguascalientes: jobs, pickup, delivery and scheduling, plus local SEO and automated social posting.',
    },
    problem: {
      es: 'El taller llevaba los equipos de sus clientes en notas sueltas, su ficha de Google no mostraba la ubicación y publicar en redes le quitaba horas cada semana.',
      en: 'The shop tracked its clients’ devices in loose notes, its Google listing didn’t show its location and posting on social media took hours every week.',
    },
    solution: [
      {
        es: 'Sitio bilingüe en React con quality gate de SonarQube: un PR se frenó por 3.5% de código duplicado, sobre el límite de 3%.',
        en: 'Bilingual React site with a SonarQube quality gate: one PR was blocked for 3.5% duplicated code, over the 3% limit.',
      },
      {
        es: 'Formulario de dirección con el catálogo de 1,487 colonias de SEPOMEX y un combobox accesible (ARIA) en lugar del datalist que fallaba en el celular.',
        en: 'Address form with the 1,487-neighborhood SEPOMEX catalog and an accessible (ARIA) combobox replacing the datalist that failed on phones.',
      },
      {
        es: 'Panel de operación con SQLite: trabajos, recolección, entrega, notas y agenda, en dos áreas de negocio. Cada migración se ensaya sobre una copia de la base antes de producción.',
        en: 'Operations panel on SQLite: jobs, pickup, delivery, notes and scheduling, across two business areas. Every migration is rehearsed on a copy of the database before production.',
      },
      {
        es: 'Revisión responsive con Playwright: 13 páginas en 7 tamaños, de 360 a 2560 px, sin desbordes.',
        en: 'Responsive review with Playwright: 13 pages at 7 sizes, from 360 to 2560 px, with no overflow.',
      },
      {
        es: 'Publicación en Facebook e Instagram automatizada con Playwright: 10–20 s por pieza contra 96–160 s a mano.',
        en: 'Facebook and Instagram posting automated with Playwright: 10–20 s per post versus 96–160 s by hand.',
      },
      {
        es: 'Incidentes resueltos con método: los emojis de los enlaces de WhatsApp llegaban dañados (lo encontré con curl y cambié de formato de enlace), y una emisión accidental de documentos se revirtió restaurando el respaldo, con un paso de confirmación nuevo.',
        en: 'Incidents handled methodically: emojis in WhatsApp links arrived corrupted (I found it with curl and switched link formats), and an accidental document run was reverted by restoring the backup, with a new confirmation step.',
      },
    ],
    architecturePatterns: ['Prerendered SPA', 'Rehearsed Migrations', 'Accessible Combobox', 'Browser Automation', 'Quality Gate'],
    highlights: [
      {
        title: { es: 'Operación en un panel', en: 'Operations in one panel' },
        summary: {
          es: 'Trabajos, recolección, entrega y agenda en SQLite, con migraciones ensayadas antes de producción.',
          en: 'Jobs, pickup, delivery and scheduling on SQLite, with migrations rehearsed before production.',
        },
      },
      {
        title: { es: 'Probado en 7 tamaños', en: 'Tested at 7 sizes' },
        summary: {
          es: '13 páginas de 360 a 2560 px revisadas con Playwright, y un combobox ARIA para el celular.',
          en: '13 pages from 360 to 2560 px checked with Playwright, plus an ARIA combobox for phones.',
        },
      },
      {
        title: { es: 'Redes en segundos', en: 'Social posts in seconds' },
        summary: {
          es: 'Publicar una pieza bajó de 96–160 s a 10–20 s con automatización.',
          en: 'Posting one piece went from 96–160 s down to 10–20 s with automation.',
        },
      },
    ],
    stack: {
      backend: ['Hono (Node.js)', 'SQLite'],
      frontend: ['React 19', 'Vite', 'TypeScript'],
      infra: ['nginx', 'Cloudflare', 'Docker'],
      cicd: ['Forgejo Actions', 'SonarQube'],
      testing: ['Playwright', 'Vitest'],
    },
    metrics: [
      { value: '1,487', label: { es: 'Colonias en el catálogo', en: 'Neighborhoods in the catalog' } },
      { value: '13 × 7', label: { es: 'Páginas × tamaños probados', en: 'Pages × sizes tested' } },
      { value: '~8×', label: { es: 'Más rápido publicar en redes', en: 'Faster social posting' } },
    ],
    role: {
      es: 'Único desarrollador · Sitio, panel, SEO local y automatización.',
      en: 'Sole developer · Website, panel, local SEO and automation.',
    },
    demo: { status: 'live', url: 'https://sossistemags.com' },
    tech: ['React 19', 'Vite', 'Hono', 'SQLite', 'Playwright', 'nginx', 'Cloudflare', 'SonarQube'],
    pdf: false,
  },
  {
    id: 'homelab-devsecops',
    name: 'Homelab DevSecOps',
    color: '#34d399',
    year: '2026—',
    kind: { es: 'Infraestructura · DevSecOps', en: 'Infrastructure · DevSecOps' },
    tagline: 'Self-hosted · CI/CD · DevSecOps',
    description: {
      es: 'Servidor propio con 23 contenedores: Git y CI/CD propios, Cloudflare Tunnel sin puertos abiertos, CVEs escaneados a diario y restauración probada cada semana.',
      en: 'My own server with 23 containers: own Git and CI/CD, Cloudflare Tunnel with no open ports, daily CVE scans and a restore tested every week.',
    },
    problem: {
      es: 'Quería dominar el ciclo completo de entrega —del git push a producción— sin servicios gestionados que lo resolvieran por mí: CI/CD, análisis de calidad, seguridad de red, monitoreo y recuperación ante fallos, sobre hardware propio.',
      en: 'I wanted to master the full delivery cycle —from git push to production— without managed services doing it for me: CI/CD, quality analysis, network security, monitoring and failure recovery, on my own hardware.',
    },
    solution: [
      {
        es: 'Monté un servidor Ubuntu Server 24.04 LTS sobre una laptop reutilizada: 23 contenedores con Docker Compose, en producción desde junio de 2026, con la configuración versionada en Git.',
        en: 'Set up an Ubuntu Server 24.04 LTS host on a repurposed laptop: 23 containers on Docker Compose, in production since June 2026, with its configuration versioned in Git.',
      },
      {
        es: 'Git self-hosted con Forgejo y runner propio de Forgejo Actions (sin privilegios y con límite de memoria por job): más de 160 ejecuciones de pipeline con análisis en SonarQube, despliegue por SSH, health check y rollback automático con git revert.',
        en: 'Self-hosted Git with Forgejo and my own Forgejo Actions runner (unprivileged, with a per-job memory cap): 160+ pipeline runs with SonarQube analysis, SSH deploys, health checks and automatic rollback via git revert.',
      },
      {
        es: 'Seguridad por capas: la única entrada pública es un Cloudflare Tunnel (el router no reenvía ningún puerto), Nginx Proxy Manager con TLS, Tailscale para administración y UFW. Como Docker publica puertos por encima de UFW, los servicios internos escuchan solo en loopback, y la base de datos vive en una red que los jobs de CI no ven.',
        en: 'Defense in depth: the only public entry is a Cloudflare Tunnel (the router forwards no ports), Nginx Proxy Manager with TLS, Tailscale for administration and UFW. Since Docker publishes ports ahead of UFW, internal services listen on loopback only, and the database lives on a network CI jobs can’t see.',
      },
      {
        es: 'Operación automatizada con alertas a Telegram: escaneo diario de CVEs con Trivy, revisión semanal de parches e imágenes viejas, y un vigilante externo en otro host que revisa los sitios cada 5 min y distingue si cayó el servidor, el proxy o un solo contenedor. Respaldos diarios y semanales, copia off-site cifrada y una restauración real cada semana comparada contra los datos vivos.',
        en: 'Automated operations with Telegram alerts: daily Trivy CVE scans, a weekly check for pending patches and stale images, and an external watchdog on a separate host that checks the sites every 5 min and tells apart a downed server, proxy or single container. Daily and weekly backups, an encrypted off-site copy and a real restore every week compared against live data.',
      },
      {
        es: 'Reglas de cadena de suministro: imágenes con versión fijada (sin :latest), secretos fuera del YAML y tres vigilantes complementarios — Watchtower (solo avisa, nunca actualiza solo), Diun (versiones nuevas) y Trivy (CVEs). En un día bajé de 34 a 23 los CVE críticos con cuatro PRs; los restantes son de imágenes de terceros sin parche publicado.',
        en: 'Supply-chain rules: pinned image versions (no :latest), secrets kept out of YAML and three complementary watchers — Watchtower (alerts only, never auto-updates), Diun (new versions) and Trivy (CVEs). In one day I cut critical CVEs from 34 to 23 with four PRs; the rest sit in third-party images with no published fix.',
      },
      {
        es: 'Llevé esos patrones a una propuesta de pipeline DevSecOps corporativo 100% open source: GitLab CE, 11 pasos con 4 capas de escaneo (SonarQube, GitLeaks, SCA, Trivy), imágenes inmutables en Harbor, migraciones con DbUp/Flyway tras un respaldo y approval gate a producción.',
        en: 'Scaled those patterns into a 100% open-source corporate DevSecOps pipeline proposal: GitLab CE, 11 steps with 4 scanning layers (SonarQube, GitLeaks, SCA, Trivy), immutable images in Harbor, DbUp/Flyway migrations after a snapshot and a production approval gate.',
      },
    ],
    architecturePatterns: ['DevSecOps', 'Shift-left Security', 'Defense in Depth', 'Configuration as Code', 'Least Privilege', 'Immutable Artifacts'],
    highlights: [
      {
        title: 'CI/CD self-hosted',
        summary: {
          es: 'Forgejo + runner propio: análisis en SonarQube, despliegue por SSH con llaves de comando forzado, health check y rollback automático. Más de 160 ejecuciones de pipeline.',
          en: 'Forgejo + own runner: SonarQube analysis, SSH deploys with forced-command keys, health checks and automatic rollback. 160+ pipeline runs.',
        },
      },
      {
        title: { es: 'Seguridad y operación', en: 'Security & operations' },
        summary: {
          es: 'Cloudflare Tunnel sin puertos abiertos, TLS, Tailscale, UFW y servicios internos en loopback. Vigilante externo, CVEs críticos de 34 a 23 en un día y restauración probada cada semana.',
          en: 'Cloudflare Tunnel with no open ports, TLS, Tailscale, UFW and internal services on loopback. External watchdog, critical CVEs from 34 to 23 in a day and a restore tested every week.',
        },
      },
      {
        title: { es: 'Propuesta DevSecOps', en: 'DevSecOps proposal' },
        summary: {
          es: 'Approval gate con evidencia, matriz de accesos por perfil federada por LDAP/OIDC y 12 pruebas de control destructivas. Implementación por fases, sin costo de licencias.',
          en: 'Evidence-based approval gate, per-profile access matrix federated via LDAP/OIDC and 12 destructive control tests. Phased rollout, zero license cost.',
        },
      },
    ],
    stack: {
      infra: ['Ubuntu Server 24.04 LTS', 'Docker Compose', 'Nginx Proxy Manager', 'Cloudflare Tunnel'],
      cicd: ['Forgejo', 'Forgejo Actions', 'SonarQube'],
      security: ['Tailscale', 'UFW', 'Trivy', { es: 'Respaldos cifrados (rclone crypt)', en: 'Encrypted backups (rclone crypt)' }],
      observability: ['Uptime Kuma', 'Dozzle', 'Diun', 'Watchtower', { es: 'Vigilante externo', en: 'External watchdog' }, 'Bash + cron → Telegram'],
    },
    metrics: [
      { value: '23', label: { es: 'Contenedores en producción', en: 'Containers in production' } },
      { value: '34 › 23', label: { es: 'CVE críticos en un día', en: 'Critical CVEs in one day' } },
      { value: '0', label: { es: 'Puertos abiertos en el router', en: 'Ports open on the router' } },
    ],
    role: {
      es: 'Solo · End-to-end · Arquitectura, instalación, hardening y operación del servidor; autor de la propuesta DevSecOps.',
      en: 'Solo · End-to-end · Server architecture, setup, hardening and operations; author of the DevSecOps proposal.',
    },
    demo: { status: 'private' },
    tech: ['Docker Compose', 'Forgejo Actions', 'SonarQube', 'Trivy', 'Nginx', 'Cloudflare Tunnel', 'Tailscale', 'Ubuntu Server'],
    pdf: true,
  },
  {
    id: 'car-culture',
    name: 'Car Culture',
    color: '#f5a524',
    year: '2026—',
    kind: { es: 'Videojuego móvil · 3D con IA', en: 'Mobile game · AI-driven 3D' },
    tagline: 'Godot 4 · Blender pipeline · Idle tycoon',
    description: {
      es: 'Juego móvil de taller de autos en Godot 4 (en desarrollo). Sus modelos 3D salen de un pipeline con scripts de Blender que escribí con Claude Code: clasifica cada pieza, ajusta triángulos por perfil y verifica el resultado con un render.',
      en: 'Car-workshop mobile game in Godot 4 (in development). Its 3D models come from a pipeline of Blender scripts I wrote with Claude Code: it classifies every part, budgets triangles per profile and checks the result with a render.',
    },
    problem: {
      es: 'Un juego de colección necesita decenas de autos, personas y máquinas en 3D que corran en un celular. Modelarlos a mano no escala, y los modelos generados por IA llegan con millones de triángulos, sin piezas separadas ni materiales útiles.',
      en: 'A collection game needs dozens of 3D cars, people and machines that run on a phone. Modeling them by hand doesn’t scale, and AI-generated models arrive with millions of triangles, no separate parts and no usable materials.',
    },
    solution: [
      {
        es: 'Pipeline de autos: exporto modelos de Meshy separados por pieza, los limpio con glTF-Transform (dequantize, weld, simplify) y un script de Blender en modo headless asigna a cada pieza su rol (carrocería, rin, llanta, espejo, interior).',
        en: 'Car pipeline: I export Meshy models split by part, clean them with glTF-Transform (dequantize, weld, simplify), and a headless Blender script assigns each part its role (body, rim, tire, mirror, interior).',
      },
      {
        es: 'Dos perfiles con presupuesto propio: 15 autos de taller de ~0.45 MB y 35 de colección de ~1.56 MB, con interior y rines detallados. Rines y llantas van instanciados, así la malla pesa una vez y no cuatro, y la carrocería se pinta aparte.',
        en: 'Two profiles, each with its own budget: 15 workshop cars at ~0.45 MB and 35 collectible ones at ~1.56 MB, with detailed interiors and rims. Rims and tires are instanced, so the mesh weighs once instead of four times, and the body is painted separately.',
      },
      {
        es: 'Verificación automática: otro script renderiza cada auto y pinta de rojo cualquier pieza mal clasificada, así un error se ve antes de llegar al juego.',
        en: 'Automatic verification: another script renders each car and paints any misclassified part red, so a mistake shows up before it reaches the game.',
      },
      {
        es: 'Personas, máquinas y utilería también salen de scripts de Blender, no de archivos a mano: una persona base con todas las prendas que cada oficio tiñe por rol, y máquinas que suben de nivel con el juego.',
        en: 'People, machines and props also come from Blender scripts, not hand-made files: a base person with every garment that each trade tints by role, and machines that level up with the game.',
      },
      {
        es: 'Sistemas del juego: línea de reparación por salas, 47 gerentes con cartas y rarezas, 99 autos coleccionables, 6 garajes, torneos de 52 capítulos y guardado con migraciones de la versión 1 a la 14.',
        en: 'Game systems: a room-based repair line, 47 managers with cards and rarities, 99 collectible cars, 6 garages, 52-chapter tournaments and saves with migrations from version 1 to 14.',
      },
    ],
    architecturePatterns: ['Procedural Asset Pipeline', 'Data-driven Design', 'Save Migrations', 'Mesh Instancing', 'Automated Visual QA'],
    highlights: [
      {
        title: { es: 'Blender por script', en: 'Scripted Blender' },
        summary: {
          es: 'Clasificación de piezas, presupuesto de triángulos por perfil y render de verificación, todo en Python headless y repetible.',
          en: 'Part classification, per-profile triangle budgets and a verification render, all in headless, repeatable Python.',
        },
      },
      {
        title: { es: 'Optimizado para móvil', en: 'Built for mobile' },
        summary: {
          es: 'De exportaciones de millones de triángulos a autos de ~0.45 MB, con rines y llantas instanciados.',
          en: 'From exports with millions of triangles to ~0.45 MB cars, with instanced rims and tires.',
        },
      },
      {
        title: { es: 'Juego completo', en: 'A full game loop' },
        summary: {
          es: '47 gerentes, 99 autos, 6 garajes y torneos; guardado con 14 versiones de migración.',
          en: '47 managers, 99 cars, 6 garages and tournaments; saves with 14 migration versions.',
        },
      },
    ],
    stack: {
      backend: ['GDScript', 'Python (Blender bpy)', 'Bash'],
      frontend: ['Godot 4.7', 'Blender 4.5', 'glTF-Transform', 'Meshy'],
      cicd: ['Forgejo'],
    },
    metrics: [
      { value: '409', label: { es: 'Commits (jul–oct 2026)', en: 'Commits (Jul–Oct 2026)' } },
      { value: '99', label: { es: 'Autos coleccionables', en: 'Collectible cars' } },
      { value: '~0.45 MB', label: { es: 'Por auto de taller', en: 'Per workshop car' } },
    ],
    role: {
      es: 'Autor único · Diseño del juego, programación y pipeline 3D con Claude Code. En desarrollo.',
      en: 'Sole author · Game design, programming and 3D pipeline with Claude Code. In development.',
    },
    demo: { status: 'in-construction' },
    tech: ['Godot 4.7', 'GDScript', 'Blender', 'Python', 'glTF-Transform', 'Meshy', 'Claude Code'],
    pdf: false,
  },
] as const satisfies readonly ProjectFacts[];

export type ProjectId = (typeof PROJECTS)[number]['id'];
