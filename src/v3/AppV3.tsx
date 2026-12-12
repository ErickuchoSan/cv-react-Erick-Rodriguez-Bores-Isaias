import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { THEMES, FONTS, systemTheme, type ThemeName } from './theme';
import { TopBar } from './chrome';
import { HeroV3 } from './Hero';
import { AboutV3, ExperienceV3, SkillsV3, ProjectsV3, ContactV3 } from './sections';
import { ClaudeEngineeringV3 } from './sections/ClaudeEngineering';
import { onScrollFrame, useReducedMotion } from './hooks';
import { useLanguage } from '../context/LanguageContext';
import { buildCV } from '../data/model';
import { PROJECTS } from '../data/projects';
import { translations, type Translations } from '../i18n/translations';
import { readableOn, textOn } from '../lib/color';

const STORAGE_KEY = 'cv-mode';

/** Page order: the DOM, the nav and the scroll-spy derive from it. The AI evidence goes first. */
const SECTION_ORDER = ['hero', 'claude-engineering', 'about', 'experience', 'projects', 'skills', 'contact'] as const;
type SectionId = (typeof SECTION_ORDER)[number];

const NAV_KEY: Record<SectionId, keyof Translations['nav']['sections']> = {
  hero: 'hero',
  about: 'about',
  experience: 'experience',
  skills: 'skills',
  'claude-engineering': 'claudeEngineering',
  projects: 'projects',
  contact: 'contact',
};

function loadMode(): ThemeName {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage unavailable: follow the system */ }
  return systemTheme();
}

export function AppV3() {
  const { language, setLanguage } = useLanguage();
  const [mode, setMode] = useState<ThemeName>(loadMode);
  const [active, setActive] = useState<SectionId>('hero');
  const t = translations[language];

  const data = useMemo(() => buildCV(language), [language]);
  const th = THEMES[mode];

  useEffect(() => {
    const r = document.documentElement;
    r.setAttribute('data-theme', th.mode);
    r.style.setProperty('--bg', th.bg);
    r.style.setProperty('--bg-2', th.bg2);
    r.style.setProperty('--bg-3', th.bg3);
    r.style.setProperty('--fg', th.fg);
    r.style.setProperty('--fg-muted', th.fgMuted);
    r.style.setProperty('--fg-dim', th.fgDim);
    r.style.setProperty('--line', th.line);
    r.style.setProperty('--line-strong', th.lineStrong);
    r.style.setProperty('--accent', th.accent);
    r.style.setProperty('--fail', th.fail);
    // Text in accent/project colors must stay readable on every surface (WCAG AA).
    const surfaces = [th.bg, th.bg2, th.bg3];
    r.style.setProperty('--accent-ink', readableOn(th.accent, surfaces));
    r.style.setProperty('--fail-ink', readableOn(th.fail, surfaces));
    r.style.setProperty('--on-accent', textOn(th.accent));
    for (const p of PROJECTS) {
      r.style.setProperty(`--ink-${p.id}`, readableOn(p.color, surfaces));
      r.style.setProperty(`--on-${p.id}`, textOn(p.color));
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', th.bg);
    r.style.setProperty('--font-display', FONTS.sans);
    r.style.setProperty('--font-sans', FONTS.sans);
    r.style.setProperty('--font-mono', FONTS.sans);
    r.style.setProperty('--font-data', FONTS.data);
  }, [th]);

  useEffect(() => {
    const on = () => {
      let cur: SectionId = 'hero';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) cur = id;
      }
      setActive(cur);
    };
    const off = onScrollFrame(on);
    on();
    return off;
  }, []);

  const sectionTitles: Record<SectionId, string> = {
    hero: t.nav.home,
    about: t.about.label,
    experience: t.experience.label,
    skills: t.skills.label,
    'claude-engineering': t.claudeEngineering.label,
    projects: t.projects.label,
    contact: t.contact.label,
  };
  const navSections = SECTION_ORDER.map((id) => {
    const label = t.nav.sections[NAV_KEY[id]];
    const title = sectionTitles[id];
    // WCAG 2.5.3: the accessible name must contain the visible label.
    return { id, label, title: title.toLowerCase().includes(label.toLowerCase()) ? title : `${label}: ${title}` };
  });

  const reduceMotion = useReducedMotion();
  const onNav = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    // An explicit behavior overrides the CSS scroll-behavior, so honor reduced motion here too.
    const top = el.getBoundingClientRect().top + window.scrollY - 60;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const toggleMode = () => {
    const next: ThemeName = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable: keep the in-memory choice */ }
  };

  const sections: Record<SectionId, ReactNode> = {
    hero: <HeroV3 data={data} lang={language} mode={mode} onNav={onNav} />,
    'claude-engineering': <ClaudeEngineeringV3 data={data} lang={language} />,
    about: <AboutV3 data={data} lang={language} />,
    experience: <ExperienceV3 data={data} lang={language} />,
    projects: <ProjectsV3 data={data} lang={language} />,
    skills: <SkillsV3 data={data} lang={language} />,
    contact: <ContactV3 data={data} lang={language} />,
  };

  return (
    <>
      <TopBar
        active={active}
        sections={navSections}
        onNav={onNav}
        lang={language}
        mode={mode}
        onToggleMode={toggleMode}
        onToggleLang={() => setLanguage(language === 'es' ? 'en' : 'es')}
      />
      <main>
        {SECTION_ORDER.map((id) => <Fragment key={id}>{sections[id]}</Fragment>)}
      </main>
      <Analytics />
    </>
  );
}
