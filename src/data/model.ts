/**
 * Resolves the CV content for one language. The web and both PDFs render from this
 * model, so they can't disagree about a fact.
 */
import { pick, type Lang, type Localizable, type Localized } from '../i18n/lang';
import { translations } from '../i18n/translations';
import { splitBullets } from '../lib/bullets';
import { fill, formatExperience, formatJobDuration, formatPeriod, formatYearRange, monthsBetween, plural } from '../lib/format';
import {
  BEFORE_AFTER, CAREER_START, CLAUDE_ENGINEERING, COMPETENCIES, CONTACT, EDUCATION, HERO_LAYERS, HERO_PROOFS, HERO_STACK, JOBS, LANGUAGES,
  METRICS, PERSON, PROFILE, TERMINAL_STACK, type ComparisonFacts, type JobId,
} from './cv';
import { PROJECTS, STACK_GROUPS, type DemoState, type ProjectId, type StackGroup } from './projects';
import { ATS_SKILLS, CORE_SKILLS, FEATURED_TECH, WEB_SKILLS, type SkillCategory } from './skills';

export { STACK_GROUPS, type StackGroup };

export interface Job {
  id: JobId;
  role: string;
  company: string;
  period: string;
  duration: string;
  summary: string;
  functions: string[];
  achievements: string[];
  /** What the one-page visual PDF shows for this job, and the web before opening the detail. */
  featured: { functions: string[]; achievements: string[] };
  /** Everything that isn't featured: the web's full detail. */
  rest: { functions: string[]; achievements: string[] };
  stack: readonly string[];
}

export interface Project {
  id: ProjectId;
  name: string;
  kind: string;
  year: string;
  color: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string[];
  architecturePatterns: readonly string[];
  highlights: { title: string; summary: string }[];
  /** Every group is present; the ones a project doesn't use are empty. */
  stack: Record<StackGroup, string[]>;
  metrics: { value: string; label: string }[];
  role: string;
  demo: DemoState;
  /** Capture of the public site, or null to show the metrics instead. */
  image: string | null;
  /** What the looping walk down the site shows, or null to show `image` alone. */
  tour: string | null;
  /** Silent clip in this language, without its extension, or null. */
  video: { src: string; seconds: number; alt: string } | null;
  tech: readonly string[];
  /** Listed in the PDFs as a part of the businesses project. */
  client: boolean;
  /** Listed in both PDFs. */
  pdf: boolean;
}

export interface ProfileLink {
  url: string;
  /** "in/erick-…" / "@ErickuchoSan" */
  handle: string;
  /** URL without the protocol, as printed on the ATS PDF. */
  display: string;
}

/** A measured before and after; `value` scales the bars. */
export interface Comparison extends Omit<ComparisonFacts, 'label'> {
  label: string;
}

export interface CV {
  lang: Lang;
  name: { first: string; display: string; full: string; lines: readonly [string, string] };
  photo: string;
  role: string;
  taglines: readonly [string, string];
  /** Company of the first current job — "Actualmente en …". */
  employer: string;
  years: number;
  /** "3 años" / "3 years" */
  yearsText: string;
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
    location: string;
    city: string;
    country: string;
    linkedin: ProfileLink;
    github: ProfileLink;
    website: { url: string; display: string };
  };
  availability: string;
  summary: string;
  current: string;
  heroStack: readonly string[];
  /** The portal's rebuild, animated in the hero. Layers go from the bottom up. */
  modernization: { layers: { before: string; after: string }[]; proofs: Comparison[] };
  terminal: { stack: readonly string[]; log: string[] };
  beforeAfter: Comparison[];
  experience: Job[];
  skills: {
    featured: { name: string; proof: string }[];
    web: { id: SkillCategory; label: string; items: readonly string[] }[];
    ats: string[];
    core: string[];
  };
  competencies: { title: string; desc: string }[];
  languages: { name: string; level: string; pct: number; details: string[] }[];
  education: { degree: string; school: string; period: string }[];
  projects: Project[];
  claude: {
    capabilities: { title: string; desc: string }[];
    evidence: { value: string; label: string; basis: string }[];
    /** The best-practices framework code is written and reviewed against. */
    framework: { principles: number; summary: string; domains: { name: string; ids: string; count: number }[] };
  };
}

// With two jobs, 3 + 2 bullets each fill the one-page PDF without overflowing it.
const FEATURED_FUNCTIONS = 3;
const FEATURED_ACHIEVEMENTS = 2;

function stackOf(
  stack: Partial<Record<StackGroup, readonly Localizable[]>>,
  lang: Lang,
): Record<StackGroup, string[]> {
  const list = (group: StackGroup) => (stack[group] ?? []).map((s) => pick(s, lang));
  return {
    backend: list('backend'),
    frontend: list('frontend'),
    infra: list('infra'),
    cicd: list('cicd'),
    security: list('security'),
    observability: list('observability'),
    testing: list('testing'),
  };
}

function profileLink(url: string, handle: (path: string) => string): ProfileLink {
  const path = new URL(url).pathname.replace(/^\/+|\/+$/g, '');
  return { url, handle: handle(path), display: url.replace(/^https?:\/\//, '') };
}

/** Whole years since the career started (CAREER_START, or a listed job that began earlier). */
export function yearsOfExperience(now = new Date()): number {
  const starts = [CAREER_START, ...JOBS.map((job) => job.start)];
  const months = Math.max(...starts.map((start) => monthsBetween(start, null, now)));
  return Math.floor(months / 12);
}

function currentEmployer(): string {
  const job = JOBS.find((j) => j.end === null);
  if (!job) throw new Error('JOBS needs at least one current job (end: null)');
  return job.company;
}

export function buildCV(lang: Lang, now = new Date()): CV {
  const t = translations[lang];
  const tr = (value: Localized) => value[lang];
  const compare = (c: ComparisonFacts): Comparison => ({ ...c, label: tr(c.label) });
  const years = yearsOfExperience(now);
  const yearsText = `${years} ${plural(lang, years, t.time.years)}`;
  const align = PROJECTS[0];

  return {
    lang,
    name: {
      first: PERSON.firstName,
      display: PERSON.displayName,
      full: PERSON.fullName,
      lines: PERSON.nameLines,
    },
    photo: PERSON.photo,
    role: tr(PERSON.role),
    taglines: PERSON.taglines,
    employer: currentEmployer(),
    years,
    yearsText,
    contact: {
      email: CONTACT.email,
      phone: CONTACT.phone,
      phoneHref: `tel:${CONTACT.phone.replace(/\s+/g, '')}`,
      location: CONTACT.location,
      city: CONTACT.city,
      country: tr(CONTACT.country),
      linkedin: profileLink(CONTACT.linkedin, (path) => path),
      github: profileLink(CONTACT.github, (path) => `@${path}`),
      website: { url: CONTACT.website, display: new URL(CONTACT.website).host },
    },
    availability: tr(PROFILE.availability),
    summary: fill(tr(PROFILE.summary), { years: yearsText }),
    current: tr(PROFILE.current),
    heroStack: HERO_STACK,
    modernization: {
      layers: HERO_LAYERS.map((l) => ({ before: pick(l.before, lang), after: pick(l.after, lang) })),
      proofs: HERO_PROOFS.map(compare),
    },
    terminal: {
      stack: TERMINAL_STACK,
      log: [
        `a8f2c10 feat: ${align.name} → prod`,
        `9d7e453 feat: audit portal v2 → prod · ${METRICS.portalEndpoints} endpoints`,
        `3b2a891 sec: SAST ${METRICS.sastFindings} findings`,
        `7c4f912 test: ${METRICS.automatedTests} automated tests`,
      ],
    },
    beforeAfter: BEFORE_AFTER.map(compare),
    experience: JOBS.map((job) => {
      const functions = splitBullets(job.functions, FEATURED_FUNCTIONS);
      const achievements = splitBullets(job.achievements, FEATURED_ACHIEVEMENTS);
      return {
        id: job.id,
        role: tr(job.role),
        company: job.company,
        period: formatPeriod(lang, job.start, job.end),
        duration: formatJobDuration(lang, job.start, job.end, now),
        summary: tr(job.summary),
        functions: job.functions.map(tr),
        achievements: job.achievements.map(tr),
        featured: { functions: functions.featured.map(tr), achievements: achievements.featured.map(tr) },
        rest: { functions: functions.rest.map(tr), achievements: achievements.rest.map(tr) },
        stack: job.stack,
      };
    }),
    skills: {
      featured: FEATURED_TECH.map((f) => ({ name: f.name, proof: tr(f.proof) })),
      web: (Object.keys(WEB_SKILLS) as SkillCategory[]).map((id) => ({
        id,
        label: t.skills.categories[id],
        items: WEB_SKILLS[id],
      })),
      ats: ATS_SKILLS.map((skill) => {
        const name = pick(skill.name, lang);
        if (skill.since !== undefined) return `${name} (${formatExperience(lang, monthsBetween(skill.since, null, now))})`;
        if (skill.note) return `${name} (${tr(skill.note)})`;
        return name;
      }),
      core: CORE_SKILLS.map((skill) => pick(skill, lang)),
    },
    competencies: COMPETENCIES.map((c) => ({ title: tr(c.title), desc: tr(c.desc) })),
    languages: LANGUAGES.map((l) => ({
      name: tr(l.name),
      level: tr(l.level),
      pct: l.pct,
      details: l.details.map(tr),
    })),
    education: EDUCATION.map((e) => ({
      degree: tr(e.degree),
      school: tr(e.school),
      period: formatYearRange(lang, e.start, e.end),
    })),
    projects: PROJECTS.map((p) => ({
      id: p.id,
      name: p.name,
      kind: pick(p.kind, lang),
      year: p.year,
      color: p.color,
      tagline: p.tagline,
      description: tr(p.description),
      problem: tr(p.problem),
      solution: p.solution.map(tr),
      architecturePatterns: p.architecturePatterns,
      highlights: p.highlights.map((h) => ({ title: pick(h.title, lang), summary: tr(h.summary) })),
      stack: stackOf(p.stack, lang),
      metrics: p.metrics.map((m) => ({ value: m.value, label: tr(m.label) })),
      role: tr(p.role),
      demo: p.demo,
      image: p.image,
      tour: p.tour && tr(p.tour),
      video: p.video && { src: `${p.video.src}-${lang}`, seconds: p.video.seconds, alt: tr(p.video.alt) },
      tech: p.tech,
      client: p.client,
      pdf: p.pdf,
    })),
    claude: {
      capabilities: CLAUDE_ENGINEERING.capabilities.map((c) => ({ title: c.title, desc: tr(c.desc) })),
      evidence: CLAUDE_ENGINEERING.evidence.map((e) => ({ value: e.value, label: tr(e.label), basis: tr(e.basis) })),
      framework: {
        principles: CLAUDE_ENGINEERING.framework.principles,
        summary: tr(CLAUDE_ENGINEERING.framework.summary),
        domains: CLAUDE_ENGINEERING.framework.domains.map((d) => ({ name: pick(d.name, lang), ids: d.ids, count: d.count })),
      },
    },
  };
}
