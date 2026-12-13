/**
 * Single source of truth for the CV content shown on the web and in both PDFs.
 *
 * - Facts that don't depend on the language (names, URLs, dates, tech) are plain values.
 * - Text is `Localized`: every entry carries its `es` and `en` side by side, so a
 *   missing translation fails the build and both languages can't drift apart.
 * - Durations, periods and total years are computed from the dates — never type them.
 *
 * Projects live in `projects.ts`, skills in `skills.ts`. UI labels live in
 * `src/i18n/translations.ts`.
 */
import type { Localizable, Localized } from '../i18n/lang';
import type { YearMonth } from '../lib/format';

export const PERSON = {
  firstName: 'Erick',
  displayName: 'Erick Bores',
  fullName: 'Erick Rodríguez Bores Isaías',
  /** How the name breaks across two lines in the visual PDF. */
  nameLines: ['Erick Rodríguez', 'Bores Isaías'],
  photo: '/assets/images/profile.jpg',
  role: {
    // Same headline as index.html's <title> and translations.meta.title.
    es: 'Ingeniero de Software con IA · .NET · Angular',
    en: 'AI-Native Software Engineer · .NET · Angular',
  } satisfies Localized,
  // Brand strings: identical in ES and EN on purpose — do not translate.
  taglines: ['Full Stack Developer · .NET & React', 'Claude Code Power User'],
} as const;

export const CONTACT = {
  email: 'e.bores.i@outlook.com',
  phone: '+52 55 7110 4581',
  location: 'Cuajimalpa de Morelos, CDMX',
  city: 'CDMX',
  country: { es: 'México', en: 'Mexico' } satisfies Localized,
  linkedin: 'https://www.linkedin.com/in/erick-rodriguez-bores-isaias',
  github: 'https://github.com/ErickuchoSan',
  /** Where this CV is published (index.html's og:url repeats it: keep both in sync). */
  website: 'https://eboresi.com',
} as const;

/** `{years}` is replaced with the computed experience, unit included ("3 años" / "3 years"). */
export const PROFILE = {
  summary: {
    es: 'Ingeniero de software con {years} de experiencia en sistemas empresariales. En el trabajo destaco C#/.NET 10 + Angular (portal reconstruido y en producción), SQL Server, Python para automatizar procesos y Tauri 2 + Rust (app de escritorio con cifrado AES-256-GCM); en proyectos propios y de clientes, React, Next.js, NestJS, PostgreSQL, Docker y Flutter. Uso la IA como método: mi kit de Claude Code (46 skills de buenas prácticas, hooks y agentes) y 196 principios de código (OWASP Top 10, WCAG 2.2, Core Web Vitals) contra los que reviso cada cambio. Así trabajo con el stack que pida el proyecto y entrego con calidad.',
    en: 'Software engineer with {years} of experience in enterprise systems. At work I stand out in C#/.NET 10 + Angular (a portal rebuilt and in production), SQL Server, Python for process automation and Tauri 2 + Rust (a desktop app with AES-256-GCM encryption); in my own and client projects, React, Next.js, NestJS, PostgreSQL, Docker and Flutter. AI is my method: my own Claude Code kit (46 best-practice skills, hooks and agents) and 196 code principles (OWASP Top 10, WCAG 2.2, Core Web Vitals) I review every change against. That is how I work in whatever stack a project needs and still deliver quality.',
  },
  current: {
    es: 'Actualmente como Programador de Auditoría Senior en Grupo Salinas: reconstruí, como único desarrollador, el portal de auditoría y gestión de denuncias con .NET 10, Angular 22 y SQL Server y lo puse en producción, y lidero la remediación de seguridad del sistema legado. En paralelo desarrollo la plataforma Align Designs (freelance) con NestJS 11, Next.js 16, PostgreSQL y Docker, y opero un homelab self-hosted (Docker, Forgejo Actions, SonarQube, Trivy, Cloudflare).',
    en: 'Currently a Senior Audit Programmer at Grupo Salinas: as the sole developer I rebuilt the audit and complaint-management portal with .NET 10, Angular 22 and SQL Server and put it into production, and I lead the security remediation of the legacy system. In parallel I develop the Align Designs platform (freelance) with NestJS 11, Next.js 16, PostgreSQL and Docker, and run a self-hosted homelab (Docker, Forgejo Actions, SonarQube, Trivy, Cloudflare).',
  },
  availability: {
    // The card's title already says "Abierto a nuevos retos"; no start dates: the CV is public.
    es: 'Híbrido / Remoto',
    en: 'Hybrid / Remote',
  },
} satisfies Record<string, Localized>;

/** Headline numbers reused by the stats strip, the hero terminal and the Align Designs case study. */
export const METRICS = {
  automatedTests: '~1,380',
  rowsMigrated: '4.8M',
  portalEndpoints: 145,
  sastFindings: '71 → 13',
  /** Align Designs: 47 unit test files + 19 E2E specs. */
  testSuites: '66',
  weeklyHoursSaved: '8h',
} as const;

export interface Bullet extends Localized {
  /** Shown on the one-page visual PDF (3 functions + 2 achievements per job). */
  highlight?: true;
}

export interface JobFacts {
  id: string;
  company: string;
  start: YearMonth;
  /** `null` while the job is current. */
  end: YearMonth | null;
  role: Localized;
  summary: Localized;
  /** Rendered as chips on the web and as "Stack: …" on the ATS PDF. */
  stack: readonly string[];
  functions: readonly Bullet[];
  achievements: readonly Bullet[];
}

/**
 * Start of professional experience: total years count from here, so a job can leave the
 * CV without lowering them. The model uses the earliest of this and every listed job.
 */
export const CAREER_START: YearMonth = '2023-12';

/** Display order on the web and in both PDFs. */
export const JOBS = [
  {
    id: 'grupo-salinas',
    company: 'Grupo Salinas',
    start: '2024-05',
    end: null,
    role: { es: 'Programador de Auditoría Senior', en: 'Senior Audit Programmer' },
    summary: {
      es: 'Líder técnico responsable de la arquitectura, desarrollo y evolución de sistemas críticos de auditoría interna y gestión de denuncias, y de aplicaciones de atención a fraudes.',
      en: 'Technical lead responsible for the architecture, development and evolution of critical internal audit and complaint-management systems and fraud-response applications.',
    },
    stack: ['.NET 10', 'ASP.NET Core', 'Angular 22', 'SQL Server', 'Dapper', 'C#', '.NET Core 6', 'Entity Framework', 'OAuth2/JWT', 'SAML 2.0', 'Checkmarx (SAST)', 'xUnit', 'Playwright', 'Python 3.10+', 'Tauri 2.x', 'Rust', 'React 19', 'Astro', 'HTML/Bootstrap'],
    functions: [
      {
        highlight: true,
        es: 'Reconstruí de punta a punta, como único desarrollador, el portal de auditoría y gestión de denuncias del área, y lo puse en producción. El sistema anterior (.NET Framework 4.8 + WCF + jQuery) se había creado clonando otro sistema y arrastraba tablas, columnas, métodos y pantallas que nunca se usaron. El nuevo usa .NET 10 + Angular 22 + SQL Server, con Clean Architecture, CQRS y Dapper: 145 endpoints, 134 handlers CQRS y 63 validadores; 55 componentes Angular, todos con OnPush.',
        en: 'Rebuilt end to end, as the sole developer, the department’s audit and complaint-management portal, and put it into production. The previous system (.NET Framework 4.8 + WCF + jQuery) had been created by cloning another system and carried tables, columns, methods and screens that were never used. The new one runs on .NET 10 + Angular 22 + SQL Server, with Clean Architecture, CQRS and Dapper: 145 endpoints, 134 CQRS handlers and 63 validators; 55 Angular components, all OnPush.',
      },
      {
        es: 'Diseñé el nuevo esquema, con 108 procedimientos, y la migración de ~4.8 millones de filas de 201 tablas: retiré 112 tablas, 234 columnas y 134 procedimientos sin uso. Dejé 0 tablas sin llave primaria (antes 31), 71 restricciones CHECK y 0 vistas heredadas (antes 244). El ensayo completo corre en ~7 minutos.',
        en: 'Designed the new schema, with 108 procedures, and the migration of ~4.8 million rows from 201 tables: I removed 112 tables, 234 columns and 134 procedures that were never used. I left 0 tables without a primary key (31 before), 71 CHECK constraints and 0 legacy views (244 before). The full rehearsal runs in ~7 minutes.',
      },
      {
        es: 'Integré al portal un módulo de documentación: cada pantalla tiene su guía de uso (qué hace y qué hacer), y hay diagramas entidad-relación interactivos y exportables. Así los usuarios ya no dependen de capacitación verbal.',
        en: 'Built a documentation module into the portal: every screen has its user guide (what it does and what the user must do), plus interactive, exportable entity-relationship diagrams. Users no longer depend on verbal training.',
      },
      {
        es: 'Desarrollé la API en .NET 10 que integra el portal con el sistema de denuncias del grupo financiero a través de su API gateway (JWT RS256, OAuth2), y reimplementé su cifrado híbrido RSA-OAEP + AES-256 + HMAC-SHA256, compatible byte a byte con el componente anterior.',
        en: 'Built the .NET 10 API that connects the portal to the financial group’s complaint system through its API gateway (JWT RS256, OAuth2), and reimplemented its hybrid RSA-OAEP + AES-256 + HMAC-SHA256 encryption, byte-for-byte compatible with the legacy component.',
      },
      {
        es: 'Implementé autorización por expediente validada en el servidor en cada petición: solo el equipo del caso accede, con 5 roles, JWT, límite de peticiones, HSTS/CSP y bitácora de cada escritura.',
        en: 'Implemented per-case authorization checked on the server on every request: only the case team gets access, with 5 roles, JWT, rate limiting, HSTS/CSP and an audit log of every write.',
      },
      {
        highlight: true,
        es: 'Lidero, como único desarrollador, la remediación y certificación de seguridad del sistema legado ante el área de seguridad corporativa. Son 41 controles. Bajé los hallazgos de Checkmarx (SAST) de 71 a 13, con 0 de severidad alta. Migré JWT de HS256 a RS256 con certificado de máquina e implementé la verificación de la firma SAML de Okta, sesión única con cierre por inactividad a los 10 minutos y TLS 1.2 + HSTS. Van más de 10 cambios en producción, cada uno con ensayo, plan de reverso y validación.',
        en: 'I lead, as the sole developer, the security remediation and certification of the legacy system before the corporate security team. It covers 41 controls. I brought Checkmarx (SAST) findings down from 71 to 13, with 0 high severity. I migrated JWT from HS256 to RS256 with a machine certificate and implemented Okta SAML signature verification, single session with a 10-minute idle timeout and TLS 1.2 + HSTS. More than 10 changes have reached production, each with a rehearsal, a rollback plan and validation.',
      },
      {
        highlight: true,
        es: 'Creé una extensión de Chrome/Edge (JavaScript, Manifest V3) para el trabajo diario en Jira Server: empezó como herramienta personal y el equipo de TI la adoptó formalmente en julio de 2026 (en producción desde agosto). Reúne consulta, edición en línea, creación en tanda, paso al sprint y recordatorios de higiene del trabajo.',
        en: 'Created a Chrome/Edge extension (JavaScript, Manifest V3) for daily work in Jira Server: it started as a personal tool and the IT team formally adopted it in July 2026 (in production since August). It brings together search, inline editing, batch creation, sprint planning and work-hygiene reminders.',
      },
      {
        es: 'Construí un servidor MCP en Node.js con 20 herramientas para que Claude Code consulte y actualice Jira con la sesión SSO (Okta) del navegador como proxy, sin credenciales extra, y otro de 14 en Python para Outlook.',
        en: 'Built a Node.js MCP server with 20 tools that lets Claude Code query and update Jira through the browser’s SSO (Okta) session as a proxy, with no extra credentials, plus a 14-tool Python MCP server for Outlook.',
      },
      {
        es: 'Desarrollo con Claude Code (skills, agentes y hooks propios, y el MCP de Jira para las historias de usuario); el flujo impide editar por accidente el sistema en operación y verifica cada cifra contra la base.',
        en: 'I build with Claude Code (my own skills, agents and hooks, plus the Jira MCP for user stories); the workflow blocks accidental edits to the live system and checks every figure against the database.',
      },
      {
        es: 'Automaticé 5+ procesos repetitivos con Python 3.10+ (pandas, pywin32/COM, pyodbc, Selenium): ingesta desde Outlook, extracción Excel, generación SQL transaccional y portales web internos, ~8 h/semana menos de trabajo manual. El alta de empleados corre en un pipeline de 7 pasos (aprobación con SSO, extracción desde Outlook, Selenium, pandas, registro en el sistema y correo de bienvenida) que retoma desde el paso que falló.',
        en: 'Automated 5+ repetitive processes with Python 3.10+ (pandas, pywin32/COM, pyodbc, Selenium): Outlook ingestion, Excel extraction, transactional SQL generation and internal web portals, ~8 h/week less manual work. Employee onboarding runs as a 7-step pipeline (SSO approval, Outlook extraction, Selenium, pandas, system registration and welcome email) that resumes from the step that failed.',
      },
      {
        es: 'Desarrollé APIs REST con .NET Core 6 (OAuth2, JWT, Swagger, Postman/Insomnia), entre ellas desde cero la API v2 del sistema de denuncias (6 endpoints principales), y frontend responsivo con HTML, JavaScript y Bootstrap.',
        en: 'Built REST APIs with .NET Core 6 (OAuth2, JWT, Swagger, Postman/Insomnia), including the complaint system’s v2 API from scratch (6 core endpoints), and responsive frontends with HTML, JavaScript and Bootstrap.',
      },
      {
        es: 'Diseñé y desarrollé aplicación de escritorio Windows (Tauri 2.x + React 19 + TypeScript), con backend ASP.NET .NET 10 en IIS y autenticación por OTP, para el área de fraudes: reconocimiento facial contra tres bases internas (general, listas rojas, empleados) vía la API de identidad digital del grupo. En el cliente, cifrado AES-256-GCM en Rust para las imágenes biométricas en tránsito y descifrado RSA-OAEP SHA-256 de los IDs retornados.',
        en: 'Designed and developed a Windows desktop application (Tauri 2.x + React 19 + TypeScript), with an ASP.NET .NET 10 backend on IIS and OTP authentication, for the fraud team: facial recognition against three internal databases (general, blacklists, employees) via the group’s digital identity API. On the client, AES-256-GCM encryption in Rust for biometric images in transit and RSA-OAEP SHA-256 decryption of returned IDs.',
      },
      {
        es: 'Produje con código un video de capacitación de 13 minutos: guion de 26 escenas, narración TTS (Gemini), capturas automatizadas con Playwright y subtítulos sincronizados por palabra, renderizado con HTML + GSAP y ffmpeg.',
        en: 'Produced a 13-minute training video in code: a 26-scene script, TTS narration (Gemini), automated Playwright screenshots and word-synced subtitles, rendered with HTML + GSAP and ffmpeg.',
      },
      {
        es: 'Mantengo el sitio corporativo bilingüe de una firma del grupo (Astro 7, Tailwind 4, TypeScript, Vitest + Playwright). Después de actualizar el servidor, el recorrido automatizado de 193 páginas dio 0 recursos con error; quedó con TLS 1.3 + HTTP/2 y con análisis de CVEs de Node.',
        en: 'I maintain the bilingual corporate website of one of the group’s firms (Astro 7, Tailwind 4, TypeScript, Vitest + Playwright). After the server upgrade, the automated crawl of 193 pages found 0 failing resources; it now runs TLS 1.3 + HTTP/2 with Node CVE scanning.',
      },
    ],
    achievements: [
      {
        highlight: true,
        es: 'Optimicé de punta a punta el sistema legado en producción (frontend, backend y base de datos): pantallas que tardaban de 1 a 3 minutos en cargar ahora cargan en menos de 1 minuto, y la optimización de procedimientos almacenados bajó 40% el tiempo de las consultas críticas.',
        en: 'Optimized the legacy production system end to end (frontend, backend and database): screens that took 1 to 3 minutes to load now load in under 1 minute, and stored procedure optimization cut critical query time by 40%.',
      },
      {
        highlight: true,
        es: 'Subí las pruebas automatizadas del portal de 34 a ~1,380: xUnit, Vitest, Playwright + axe e integración contra SQL Server real con Testcontainers.',
        en: 'Grew the portal’s automated tests from 34 to ~1,380: xUnit, Vitest, Playwright + axe and integration tests against a real SQL Server with Testcontainers.',
      },
      {
        es: 'Bajé la consulta principal de la API del portal de 9.9 s a 1.95 s (95% menos lecturas lógicas, salida idéntica) y eliminé un N+1 de ~110 viajes a la base dentro de una transacción.',
        en: 'Cut the portal API’s main query from 9.9 s to 1.95 s (95% fewer logical reads, identical output) and removed an N+1 of ~110 database round trips inside a transaction.',
      },
      {
        es: 'Bajé el paquete de base de datos ensayado de 10.1 a ~2 min y detecté 18 defectos de despliegue antes de producción.',
        en: 'Cut the rehearsed database package from 10.1 to ~2 min and caught 18 deployment defects in rehearsal, before production.',
      },
      {
        es: 'Diseñé y apliqué en producción la corrección de datos: 110 scripts en 3 ventanas de cambio y 1,143 casos de prueba retirados con 10,375 filas dependientes en 49 tablas, con respaldo para reverso y validación por consulta.',
        en: 'Designed and applied the data correction in production: 110 scripts across 3 change windows and 1,143 test cases removed along with 10,375 dependent rows in 49 tables, with a rollback backup and query-based validation.',
      },
      {
        es: 'Puse la app de reconocimiento facial en producción (v1.0, jun-2026) tras Checkmarx (13 › 4 hallazgos; los 4 restantes, cerrados como no explotables con evidencia) y una revisión manual de código del equipo de seguridad; decisiones documentadas en 17 ADR.',
        en: 'Put the facial recognition app into production (v1.0, Jun 2026) after Checkmarx (13 › 4 findings; the remaining 4 closed as non-exploitable with evidence) and a manual code review by the security team; decisions documented in 17 ADRs.',
      },
      {
        es: 'Publiqué 51 versiones de la extensión en unas cuatro semanas, con un actualizador de un doble clic y 614 pruebas automatizadas que frenan la compilación si fallan; el guardado en Jira bajó de 10–20 s a ~1–2 s.',
        en: 'Shipped 51 versions of the extension in about four weeks, with a one-double-click updater and 614 automated tests that stop the build when they fail; saving to Jira dropped from 10–20 s to ~1–2 s.',
      },
    ],
  },
  // Align Designs (freelance) is a project, not a job: it lives only in PROJECTS.
  {
    id: 'rizosu-it',
    company: 'Rizosu IT',
    start: '2023-12',
    end: '2024-05',
    role: { es: 'Desarrollador de Software', en: 'Software Developer' },
    summary: {
      es: 'Apoyé el desarrollo de un sistema de gestión de empleados. A través de Rizosu IT me incorporé a Grupo Salinas.',
      en: 'Supported the development of an employee management system. Through Rizosu IT I joined Grupo Salinas.',
    },
    stack: ['.NET Framework', '.NET Core 6', 'C#', 'SQL Server', 'Entity Framework', 'HTML/Bootstrap', 'jQuery'],
    functions: [],
    achievements: [],
  },
] as const satisfies readonly JobFacts[];

export type JobId = (typeof JOBS)[number]['id'];

export const EDUCATION = [
  {
    degree: { es: 'Ing. Sistemas Computacionales', en: 'B.S. Computer Systems Engineering' },
    school: { es: 'UTEL Universidad', en: 'UTEL University' },
    start: 2019,
    end: 2023,
  },
  {
    degree: { es: 'Maestría en Inteligencia Artificial', en: 'Master in Artificial Intelligence' },
    school: { es: 'UNIR (Universidad Internacional de La Rioja)', en: 'UNIR (International University of La Rioja)' },
    start: 2025,
    end: null,
  },
] as const satisfies readonly { degree: Localized; school: Localized; start: number; end: number | null }[];

export const LANGUAGES = [
  {
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
    pct: 100,
    details: [
      { es: 'Lengua materna', en: 'Mother tongue' },
      { es: 'Comunicación profesional', en: 'Professional communication' },
      { es: 'Redacción técnica avanzada', en: 'Advanced technical writing' },
    ],
  },
  {
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'A2-B1 Intermedio', en: 'A2-B1 Intermediate' },
    pct: 60,
    details: [
      { es: 'Lectura y comprensión de documentación técnica', en: 'Reading and understanding technical documentation' },
      { es: 'Escritura técnica intermedia', en: 'Intermediate technical writing' },
      { es: 'Conversación básica-intermedia', en: 'Basic-intermediate conversation' },
      { es: 'En constante mejora', en: 'Constantly improving' },
    ],
  },
] as const satisfies readonly { name: Localized; level: Localized; pct: number; details: readonly Localized[] }[];

export const COMPETENCIES = [
  {
    title: { es: 'Arquitectura Limpia / DDD', en: 'Clean Architecture / DDD' },
    desc: { es: 'Diseño de soluciones con Clean Architecture y Domain-Driven Design (2 años)', en: 'Solution design with Clean Architecture and Domain-Driven Design (2 years)' },
  },
  {
    title: { es: 'Codificación Segura', en: 'Secure Coding' },
    desc: { es: 'Implementación de cifrado AES/RSA, OAuth2, JWT y prácticas de seguridad', en: 'Implementation of AES/RSA encryption, OAuth2, JWT and security practices' },
  },
  {
    title: { es: 'Optimización SQL', en: 'SQL Optimization' },
    desc: { es: 'Pantallas de un sistema en producción de 1–3 min a menos de 1 min, y consultas de 9.9 s a 1.95 s', en: 'Production screens from 1–3 min to under 1 min, and queries from 9.9 s to 1.95 s' },
  },
  {
    title: { es: 'Metodología SCRUM', en: 'SCRUM Methodology' },
    desc: { es: 'Experiencia trabajando con metodologías ágiles: sprints e historias de usuario en Jira', en: 'Experience working with agile methodologies: sprints and user stories in Jira' },
  },
  {
    title: { es: 'Pruebas y QA', en: 'Testing & QA' },
    desc: { es: 'Pruebas unitarias, pruebas de usuario y documentación técnica (Swagger)', en: 'Unit testing, user testing and technical documentation (Swagger)' },
  },
  {
    title: { es: 'Aprendizaje Autodidacta', en: 'Self-Taught Learning' },
    desc: { es: 'Capacidad demostrada para dominar nuevas tecnologías de forma independiente', en: 'Demonstrated ability to master new technologies independently' },
  },
  {
    title: { es: 'Trabajo en Equipo', en: 'Teamwork' },
    desc: { es: 'Comunicación asertiva, adaptabilidad y colaboración efectiva', en: 'Assertive communication, adaptability and effective collaboration' },
  },
  {
    title: { es: 'Flujo AI-Assisted', en: 'AI-Assisted Workflow' },
    desc: { es: 'Kit propio de Claude Code: skills de buenas prácticas por área, hooks que verifican antes de cerrar y cada tarea con implementador y revisor', en: 'My own Claude Code kit: best-practice skills per area, hooks that verify before closing and an implementer plus a reviewer on every task' },
  },
] as const satisfies readonly { title: Localized; desc: Localized }[];

/** Stats strip under "About" — the first stat (years) is computed and prepended by the model. */
export const STATS = [
  { value: METRICS.automatedTests, label: { es: 'Pruebas automatizadas', en: 'Automated tests' } },
  { value: METRICS.rowsMigrated, label: { es: 'Filas migradas', en: 'Rows migrated' } },
  { value: METRICS.weeklyHoursSaved, label: { es: 'Horas/semana ahorradas', en: 'Hours/week saved' } },
] as const satisfies readonly { value: string; label: Localized }[];

/** Tech strip in the hero. */
export const HERO_STACK = ['.NET', 'React', 'PostgreSQL', 'Docker', 'NestJS'] as const;

/** Output of `stack --json` in the hero terminal. */
export const TERMINAL_STACK = ['.NET Core 10', 'React 19 · Next.js 16', 'PostgreSQL · SQL Server', 'NestJS 11 · Docker'] as const;

export const CLAUDE_ENGINEERING = {
  // Kit facts counted on 2026-12-12 (git log + file listing); the case study is PROJECTS 'claude-code-kit'.
  capabilities: [
    { title: 'Skill Engineering', desc: { es: '46 skills propias: 45 rúbricas de expertos con principios de ID estable y una fábrica que investiga en fuentes primarias antes de escribir una nueva.', en: '46 skills of my own: 45 expert rubrics with stable-ID principles, plus a factory skill that checks primary sources before writing a new one.' } },
    { title: 'Code Principles', desc: { es: 'Escribo y reviso contra 196 principios con ID estable (SEC-003, DB-007…): la revisión cita una regla concreta, no una opinión, y el agente carga solo los dominios que toca.', en: 'I write and review against 196 principles with stable IDs (SEC-003, DB-007…): a review cites a concrete rule, not an opinion, and the agent loads only the domains it touches.' } },
    { title: 'Hook Guardrails', desc: { es: 'Hooks en 8 eventos: bloquean comandos prohibidos y frenan el "listo" sin verificación. Falsas alarmas de 237 a 31 sobre 8,567 prompts reales.', en: 'Hooks on 8 events: they block forbidden commands and stop a "done" without verification. False alarms from 237 to 31 over 8,567 real prompts.' } },
    { title: 'Agent Orchestration', desc: { es: 'Implementador + revisor por tarea, plan revisado en contexto limpio y modelo por tarea: chico para lo mecánico, grande para la revisión final.', en: 'Implementer + reviewer per task, plans reviewed in a fresh context and a model per task: small for mechanical work, large for the final review.' } },
    { title: 'MCP Integration', desc: { es: 'Servidores MCP propios (Jira vía SSO del navegador, Outlook vía COM) para que el agente trabaje con las herramientas reales del equipo; Blender por MCP para 3D.', en: 'My own MCP servers (Jira through the browser’s SSO, Outlook through COM) so the agent works with the team’s real tools; Blender over MCP for 3D.' } },
    { title: 'Learning Memory', desc: { es: 'Cada error repetido se anota en un vault de Obsidian al momento; a la tercera vez se propone como hook, lint o prueba.', en: 'Every repeated mistake goes to an Obsidian vault on the spot; the third time it is proposed as a hook, lint rule or test.' } },
    { title: 'Multimodal Pipelines', desc: { es: 'Narración con Gemini TTS y ElevenLabs, video con HTML + GSAP, 3D de Meshy a Blender por script y transcripción con whisper.cpp en GPU propia.', en: 'Narration with Gemini TTS and ElevenLabs, video with HTML + GSAP, 3D from Meshy to Blender by script and transcription with whisper.cpp on my own GPU.' } },
    { title: 'Reproducible Kit', desc: { es: 'Instalador por capas con simulación y verificación, 17 áreas de trabajo y 1,915 pruebas: el mismo flujo en cualquier máquina.', en: 'Layered installer with a dry run and verification, 17 work areas and 1,915 tests: the same workflow on any machine.' } },
  ],
  /**
   * Figures with how each was counted (2026-12-12, kit repos). No MCP count on purpose:
   * knowing how to use them matters, not how many.
   */
  evidence: [
    { value: '46', label: { es: 'skills propias', en: 'skills of my own' }, basis: { es: '45 son rúbricas de buenas prácticas por área', en: '45 are best-practice rubrics, one per area' } },
    { value: '237 → 31', label: { es: 'falsas alarmas de los hooks', en: 'hook false alarms' }, basis: { es: 'sobre 8,567 prompts reales', en: 'over 8,567 real prompts' } },
    { value: '1,915', label: { es: 'pruebas automatizadas', en: 'automated tests' }, basis: { es: 'del kit y su instalador', en: 'for the kit and its installer' } },
    { value: '~980', label: { es: 'commits en 7 semanas', en: 'commits in 7 weeks' }, basis: { es: 'según el git log', en: 'per the git log' } },
  ],
  framework: {
    /** Unique IDs in eb-code-principles' master index on 2026-12-12. */
    principles: 196,
    summary: {
      es: 'Escribo y reviso código contra un marco de principios de diseño de software: cada uno tiene ID estable, severidad y excepciones válidas, así una revisión cita reglas concretas en vez de opiniones. Lo complementan 40 principios de proceso para requisitos, tickets y reportes de bugs.',
      en: 'I write and review code against a software design framework: every principle has a stable ID, a severity and its valid exceptions, so a review cites concrete rules instead of opinions. It is complemented by 40 process principles for requirements, tickets and bug reports.',
    },
    /** Principles per domain file and their ID prefixes, counted from the master index; they add up to `principles`. */
    domains: [
      { name: { es: 'Fundamentos y código limpio', en: 'Fundamentals & clean code' }, ids: 'FUND · CLEAN · ERR', count: 28 },
      { name: { es: 'Infraestructura y Git', en: 'Infrastructure & Git' }, ids: 'INFRA · GIT', count: 24 },
      { name: { es: 'Frontend y UX · WCAG 2.2', en: 'Frontend & UX · WCAG 2.2' }, ids: 'FE · UX', count: 23 },
      { name: { es: 'APIs y eventos', en: 'APIs & events' }, ids: 'API · JOB · MSG', count: 22 },
      { name: { es: 'Datos y transacciones', en: 'Data & transactions' }, ids: 'DB · TX', count: 19 },
      { name: { es: 'IA y agentes', en: 'AI & agents' }, ids: 'AI', count: 17 },
      { name: { es: 'Seguridad · OWASP 2025', en: 'Security · OWASP 2025' }, ids: 'SEC', count: 15 },
      { name: { es: 'Backend y concurrencia', en: 'Backend & concurrency' }, ids: 'BE · CONC', count: 14 },
      { name: 'Performance', ids: 'PERF', count: 13 },
      { name: { es: 'Arquitectura', en: 'Architecture' }, ids: 'ARCH', count: 11 },
      { name: 'Testing', ids: 'TEST', count: 10 },
    ],
  },
} as const satisfies {
  capabilities: readonly { title: string; desc: Localized }[];
  evidence: readonly { value: string; label: Localized; basis: Localized }[];
  framework: { principles: number; summary: Localized; domains: readonly { name: Localizable; ids: string; count: number }[] };
};
