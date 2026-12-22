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
  /**
   * First frame of `tour`, 1200px wide: its poster, and what stays if the video fails. `null` shows
   * `metrics` instead (private work, or a client who prefers not to appear).
   */
  image: string | null;
  /**
   * What the looping walk down the public site shows, checked by eye: no prices, addresses, phones or faces.
   * It plays from the `.webm` and `.mp4` named like `image`; `scripts/record_site.py` makes all three.
   */
  tour: Localized | null;
  /**
   * Silent clip for private work, drawn and checked by eye: no code, names, addresses or real screens.
   * `src` has no language or extension: `<src>-es.webm`, `.mp4` and `.webp` (poster), and the same for `-en`.
   * `alt` says what it shows, for whoever can't see it.
   */
  video: { src: string; seconds: number; alt: Localized } | null;
  tech: readonly string[];
  /** Built for a business: the PDFs list these together, as one project with a part each. */
  client: boolean;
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
        es: 'Construí un SaaS para la gestión del ciclo completo del cliente: brief → entregables → facturación → cierre.',
        en: 'Built a SaaS managing the full client lifecycle: brief → deliverables → billing → close.',
      },
      {
        es: 'Implementé RBAC con 3 roles (Admin / Cliente / Empleado) + sub-cliente invitado con acceso por proyecto, acceso sin contraseña con códigos por correo y sesiones JWT revocables.',
        en: 'Implemented RBAC with 3 roles (Admin / Client / Employee) + guest sub-client access scoped per project, passwordless sign-in with emailed codes and revocable JWT sessions.',
      },
      {
        es: 'Diseñé pipeline de proyecto de 5 fases con stage-gating, ciclos de aprobación de archivos en 2 niveles (admin → cliente) y versionado de entregables.',
        en: 'Designed 5-phase project pipeline with stage-gating, 2-level file approval cycles (admin → client) and deliverable versioning.',
      },
      {
        es: 'Construí sistema de facturación con ítems dinámicos, flujo de aprobación de pagos, entrega automática por email y notificaciones dentro de la plataforma.',
        en: 'Built invoice system with dynamic line items, payment approval flow, automated email delivery and in-app notifications.',
      },
      {
        es: 'CI/CD completo: Forgejo Actions › auto-deploy a dev con rollback automático si falla el health check; a producción solo pasa la versión ya verificada en dev, con respaldo previo y vuelta atrás en un paso.',
        en: 'Full CI/CD: Forgejo Actions › auto-deploy to dev with automatic rollback on health check failure; production only takes the version already verified in dev, with a backup first and a one-step rollback.',
      },
      {
        es: 'Rediseñé el sitio público con una portada en video 3D hecha en Blender: el plano de una casa se levanta y se ilumina de noche. Con ahorro de datos o movimiento reducido se muestra una imagen fija.',
        en: 'Redesigned the public site around a 3D hero film made in Blender: a floor plan rises into a house and lights up at night. With data saver or reduced motion on, it shows a still image instead.',
      },
    ],
    architecturePatterns: ['Layered Architecture', 'SOLID', 'Modular Monorepo', 'Repository Pattern', 'Dependency Injection'],
    highlights: [
      {
        title: 'Auth & RBAC',
        summary: {
          es: 'Acceso sin contraseña: códigos OTP guardados con SHA-256, con 5 intentos por código, y JWT con rotación de refresh tokens. CSRF HMAC-SHA256, Helmet (CSP/HSTS) y rate limiting.',
          en: 'Passwordless sign-in: OTP codes stored as SHA-256 hashes, with 5 attempts per code, and JWT with refresh token rotation. CSRF HMAC-SHA256, Helmet (CSP/HSTS) and rate limiting.',
        },
      },
      {
        title: { es: 'Facturación', en: 'Billing' },
        summary: {
          es: 'Ítems dinámicos, flujo de aprobación de pagos, entrega automatizada por email y notificaciones dentro de la plataforma.',
          en: 'Dynamic line items, payment approval flow, automated email delivery and in-app notifications.',
        },
      },
      {
        title: 'CI/CD',
        summary: {
          es: 'Forgejo Actions: lint, pruebas con cobertura, build y auditoría de dependencias en cada PR; SonarQube propio frena el deploy si el quality gate falla.',
          en: 'Forgejo Actions: lint, tests with coverage, build and dependency audit on every PR; a self-hosted SonarQube stops the deploy when the quality gate fails.',
        },
      },
    ],
    stack: {
      backend: ['NestJS 12', 'Prisma 7', 'PostgreSQL 18', 'TypeScript 6'],
      frontend: ['Next.js 16', 'React 19', 'TanStack Query', 'Tailwind v4', 'GSAP', 'Zod'],
      infra: ['Docker', 'DigitalOcean', 'Forgejo Actions', 'SonarQube', 'Nginx'],
      testing: ['Jest', 'Vitest', 'Playwright'],
    },
    metrics: [
      { value: METRICS.alignTestFiles, label: { es: 'Archivos de prueba', en: 'Test files' } },
      { value: '3', label: { es: 'Roles + RBAC', en: 'Roles + RBAC' } },
      { value: '5', label: { es: 'Fases de pipeline', en: 'Pipeline phases' } },
    ],
    role: {
      es: 'Solo developer · End-to-end · Diseño, arquitectura, implementación, deployment y mantenimiento.',
      en: 'Solo developer · End-to-end · Design, architecture, implementation, deployment and maintenance.',
    },
    // The production domain (the site's canonical); the -dev.org host is staging.
    demo: { status: 'live', url: 'https://aligndesignsllc.com/' },
    image: '/assets/projects/align-designs.webp',
    tour: {
      es: 'Recorrido sin sonido por el inicio de Align Designs: el plano de una casa se levanta, se vuelve fachada y se ilumina de noche; siguen los estilos de cocina, los proyectos, la galería 3D que corre de lado, los recorridos virtuales y el contacto, hasta el pie. Los nombres, las direcciones y los datos de contacto van difuminados.',
      en: 'Silent walk down the Align Designs home page: a floor plan rises into a house and lights up at night; then come the kitchen styles, the projects, the 3D gallery that moves sideways, the virtual tours and the contact form, down to the footer. Names, addresses and contact details are blurred.',
    },
    video: null,
    tech: ['NestJS 12', 'Next.js 16', 'PostgreSQL 18', 'Prisma', 'TypeScript 6', 'Docker', 'DigitalOcean', 'JWT/OTP'],
    client: true,
    // Not a job any more: the PDFs list it here, as a project.
    pdf: true,
  },
  {
    id: 'claude-code-kit',
    name: 'Claude Code Toolkit',
    color: '#d97757',
    year: '2026—',
    kind: { es: 'Ingeniería con IA · Herramientas', en: 'AI engineering · Tooling' },
    tagline: 'Skills · Agents · Hooks · Code principles',
    description: {
      es: 'Kit propio de Claude Code: 56 skills de buenas prácticas por área, código revisado contra 196 principios con ID, hooks que verifican antes de cerrar e instalador reproducible.',
      en: 'My own Claude Code kit: 56 best-practice skills per area, code reviewed against 196 principles with IDs, hooks that verify before closing and a reproducible installer.',
    },
    problem: {
      es: 'Un asistente de IA sin reglas repite errores, inventa cifras y declara "listo" sin probar nada. Quería que trabajara con las buenas prácticas de cada área, que lo que no debe pasar no dependa de su memoria y que el mismo flujo funcione en cualquier máquina y para cualquier oficio.',
      en: 'An AI assistant without rules repeats mistakes, makes up numbers and says "done" without testing anything. I wanted it to work with each area’s best practices, to make what must not happen independent of its memory, and to have the same workflow work on any machine and for any trade.',
    },
    solution: [
      {
        es: 'Escribí 56 skills propias: expertos por área (código, seguridad, datos, UX, infraestructura, video, contabilidad…) con principios de ID estable, una fábrica que investiga contra fuentes primarias y verifica cada dato antes de escribir una skill nueva, y un enrutador que elige cuál usar en cada pedido.',
        en: 'Wrote 56 skills of my own: per-area experts (code, security, data, UX, infrastructure, video, accounting…) with stable-ID principles, a factory skill that researches primary sources and verifies every fact before writing a new skill, and a router that picks which to use for each request.',
      },
      {
        es: 'El código se escribe y se revisa contra 196 principios de diseño con ID estable, severidad y excepciones válidas (fundamentos, arquitectura, datos, APIs, seguridad OWASP 2025, frontend y WCAG 2.2, performance, testing, infraestructura e IA). Cada tarea carga solo los dominios que toca y la revisión cita la regla (SEC-003, DB-007…).',
        en: 'Code is written and reviewed against 196 design principles with stable IDs, severities and valid exceptions (fundamentals, architecture, data, APIs, OWASP 2025 security, frontend and WCAG 2.2, performance, testing, infrastructure and AI). Each task loads only the domains it touches and the review cites the rule (SEC-003, DB-007…).',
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
        es: 'Memoria que aprende: cada error repetido o corrección se anota en un vault de Obsidian al momento, y a la tercera vez se propone convertirlo en hook, lint o prueba. Una auditoría semanal automática en mi servidor revisa el kit.',
        en: 'Memory that learns: every repeated mistake or correction is written to an Obsidian vault on the spot, and the third time it is proposed as a hook, lint rule or test. A weekly automated audit on my server reviews the kit.',
      },
    ],
    architecturePatterns: ['Principles with Stable IDs', 'Implementer + Reviewer', 'Guardrails as Hooks', 'Configuration as Code', 'Progressive Disclosure'],
    highlights: [
      {
        title: { es: 'Principios, no opiniones', en: 'Principles, not opinions' },
        summary: {
          es: '196 principios de código con ID estable y severidad: cada revisión cita la regla que se rompió y por qué.',
          en: '196 code principles with stable IDs and severities: every review cites the rule that was broken and why.',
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
      testing: [{ es: 'Pruebas de disparo', en: 'Trigger tests' }, 'pytest'],
    },
    metrics: [
      { value: '196', label: { es: 'Principios de código con ID', en: 'Code principles with IDs' } },
      { value: '56', label: { es: 'Skills propias', en: 'Skills of my own' } },
      { value: '~980', label: { es: 'Commits en 7 semanas', en: 'Commits in 7 weeks' } },
    ],
    role: {
      es: 'Autor único · Diseño del kit, skills, hooks e instalador. Repositorios privados.',
      en: 'Sole author · Kit design, skills, hooks and installer. Private repositories.',
    },
    demo: { status: 'private' },
    image: null,
    tour: null,
    video: {
      src: '/assets/projects/claude-code-kit',
      seconds: 42,
      alt: {
        es: 'Video sin sonido: una IA dice «listo» sin probar nada; con el kit, el «listo» se detiene hasta que pasan las pruebas, y las falsas alarmas de los avisos automáticos bajan de 237 a 31.',
        en: 'Silent video: an AI says “done” without testing anything; with the kit, “done” is held back until the tests pass, and false alarms from the automatic checks drop from 237 to 31.',
      },
    },
    tech: ['Claude Code', 'Skills', 'Hooks', 'Subagents', 'MCP', 'Python', 'pytest'],
    client: false,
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
    image: '/assets/projects/ginx-estudio.webp',
    tour: {
      es: 'Recorrido sin sonido por el inicio de Ginx Estudio: los dibujos caen en una caja de regalo que se cierra con un moño; siguen los servicios, los paquetes, la galería y la cotización, hasta el pie. Las caras, los precios y los datos de contacto van difuminados.',
      en: 'Silent walk down the Ginx Estudio home page: drawings drop into a gift box that closes with a bow; then come the services, packages, gallery and quote form, down to the footer. Faces, prices and contact details are blurred.',
    },
    video: null,
    tech: ['React 19', 'Vite', 'Node.js', 'SQLite', 'nginx', 'Cloudflare', 'Forgejo Actions', 'Gemini TTS'],
    client: true,
    pdf: true,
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
    image: '/assets/projects/sos-sistemas.webp',
    tour: {
      es: 'Recorrido sin sonido por el inicio de SOS Sistemas: una laptop desarmada se limpia, se arma y se enciende, y su pantalla muestra los servicios de software; siguen las reparaciones, las opiniones y el contacto, hasta el pie. Los nombres, las reseñas y los datos de contacto van difuminados.',
      en: 'Silent walk down the SOS Sistemas home page: a laptop in pieces is cleaned, put together and turned on, and its screen shows the software services; then come the repairs, reviews and contact form, down to the footer. Names, reviews and contact details are blurred.',
    },
    video: null,
    tech: ['React 19', 'Vite', 'Hono', 'SQLite', 'Playwright', 'nginx', 'Cloudflare', 'SonarQube'],
    client: true,
    pdf: true,
  },
  {
    id: 'homelab-devsecops',
    name: 'Homelab DevSecOps',
    color: '#34d399',
    year: '2026—',
    kind: { es: 'Infraestructura · DevSecOps', en: 'Infrastructure · DevSecOps' },
    tagline: 'Self-hosted · CI/CD · DevSecOps',
    description: {
      es: 'Servidor propio con 23 contenedores: mi «GitHub» privado (Forgejo con runner de CI propio), SonarQube propio, Cloudflare Tunnel sin puertos abiertos, CVEs escaneados a diario y restauración probada cada semana.',
      en: 'My own server with 23 containers: my private "GitHub" (Forgejo with its own CI runner), my own SonarQube, Cloudflare Tunnel with no open ports, daily CVE scans and a restore tested every week.',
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
        es: 'Forgejo es mi «GitHub» privado: ahí viven mis repositorios y los de clientes (por eso mi GitHub público tiene poco; con gusto lo muestro en una entrevista). Tiene su runner propio de Forgejo Actions, sin privilegios y con límite de memoria por job: más de 160 ejecuciones de pipeline con análisis en SonarQube, despliegue por SSH, health check y rollback automático con git revert.',
        en: 'Forgejo is my private "GitHub": my repositories and my clients’ live there (which is why my public GitHub has little; happy to show it in an interview). It has its own Forgejo Actions runner, unprivileged and with a per-job memory cap: 160+ pipeline runs with SonarQube analysis, SSH deploys, health checks and automatic rollback via git revert.',
      },
      {
        es: 'SonarQube propio (Community, con su PostgreSQL) en lugar de un servicio en la nube: cada repositorio lo analiza en su CI con un quality gate que frena un PR con duplicación por encima del 3%. Actualizarlo entra en el barrido de CVEs.',
        en: 'My own SonarQube (Community, with its PostgreSQL) instead of a cloud service: every repository runs its analysis in CI with a quality gate that stops a PR with more than 3% duplication. Keeping it updated is part of the CVE sweep.',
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
        title: { es: 'Forgejo y SonarQube propios', en: 'My own Forgejo and SonarQube' },
        summary: {
          es: 'Git, CI/CD y análisis de calidad en casa: runner propio, quality gate en cada PR, despliegue por SSH con llaves de comando forzado, health check y rollback automático. Más de 160 ejecuciones de pipeline.',
          en: 'Git, CI/CD and quality analysis at home: own runner, a quality gate on every PR, SSH deploys with forced-command keys, health checks and automatic rollback. 160+ pipeline runs.',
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
    image: null,
    tour: null,
    video: {
      src: '/assets/projects/homelab-devsecops',
      seconds: 45,
      alt: {
        es: 'Video sin sonido: un cambio va del git push a producción, pasa por SonarQube y, si falla, la versión anterior vuelve sola. Después se ven las capas de seguridad y el respaldo cifrado que se restaura cada semana.',
        en: 'Silent video: a change goes from git push to production, through SonarQube, and if it fails the previous version returns on its own. Then come the security layers and the encrypted backup that is restored every week.',
      },
    },
    tech: ['Docker Compose', 'Forgejo Actions', 'SonarQube', 'Trivy', 'Nginx', 'Cloudflare Tunnel', 'Tailscale', 'Ubuntu Server'],
    client: false,
    pdf: true,
  },
] as const satisfies readonly ProjectFacts[];

export type ProjectId = (typeof PROJECTS)[number]['id'];
