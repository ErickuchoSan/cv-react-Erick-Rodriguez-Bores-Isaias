import type { CSSProperties, ReactNode } from 'react';
import type { ThemeName } from './theme';
import type { Lang } from '../i18n/lang';
import { translations } from '../i18n/translations';

export interface NavSection {
  id: string;
  /** Visible label. */
  label: string;
  /** Accessible name; must contain the visible label. */
  title: string;
}

const iconButton: CSSProperties = {
  height: 36, minWidth: 36, padding: '0 10px',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  background: 'transparent', color: 'var(--fg)',
  border: '1px solid var(--line-strong)', borderRadius: 8,
  fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600,
};

function ModeGlyph({ mode }: { mode: ThemeName }) {
  const base = { 'aria-hidden': true, focusable: false, width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return mode === 'dark'
    ? <svg {...base}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
    : <svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></svg>;
}

function HomeGlyph() {
  return (
    <svg aria-hidden="true" focusable={false} width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5" />
    </svg>
  );
}

/** Top bar: name, section links (wide screens), language and light/dark mode. */
export function TopBar({ active, sections, onNav, lang, mode, onToggleMode, onToggleLang }: {
  active: string;
  sections: NavSection[];
  onNav: (id: string) => void;
  lang: Lang;
  mode: ThemeName;
  onToggleMode: () => void;
  onToggleLang: () => void;
}) {
  const t = translations[lang];
  const next: ThemeName = mode === 'dark' ? 'light' : 'dark';
  return (
    <header className="topbar" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 80,
      height: 60, padding: '0 clamp(16px, 4vw, 48px)',
      display: 'flex', alignItems: 'center', gap: 24,
      background: 'color-mix(in oklab, var(--bg) 88%, transparent)',
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--line)',
    }}>
      <button type="button" className="topbar-home" onClick={() => onNav('hero')} aria-label={`Erick Bores, ${t.nav.home}`} title={t.nav.home} style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 10px', marginLeft: -10,
        border: 'none', borderRadius: 8, color: 'var(--fg)',
        fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em',
      }}><HomeGlyph />Erick Bores</button>

      <nav aria-label={t.nav.label} className="topbar-links" style={{ marginLeft: 'auto' }}>
        <ul style={{ display: 'flex', gap: 4, listStyle: 'none', margin: 0, padding: 0 }}>
          {sections.filter((s) => s.id !== 'hero').map((s) => {
            const current = active === s.id;
            return (
              <li key={s.id}>
                <button type="button" aria-label={s.title} aria-current={current ? 'location' : undefined}
                  onClick={() => onNav(s.id)} style={{
                    background: 'none', border: 'none', padding: '8px 10px',
                    fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: current ? 600 : 500,
                    color: current ? 'var(--fg)' : 'var(--fg-muted)',
                    boxShadow: current ? 'inset 0 -2px 0 var(--accent)' : 'none',
                    transition: 'color 160ms ease, box-shadow 160ms ease',
                  }}>{s.label}</button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="topbar-tools" style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={onToggleLang} aria-label={`${lang.toUpperCase()}, ${t.controls.switchLang}`} style={iconButton}>
          {lang.toUpperCase()}
        </button>
        <button type="button" onClick={onToggleMode} aria-label={`${t.controls.theme}: ${t.modes[mode]}`} aria-pressed={mode === 'dark'}
          title={t.modes[next]} style={iconButton}>
          <ModeGlyph mode={mode} />
        </button>
      </div>
      <style>{`
        .topbar-home { background: none; transition: background-color 160ms ease; }
        @media (hover: hover) and (pointer: fine) { .topbar-home:hover { background: var(--bg-3); } }
        @media (max-width: 900px) { .topbar-links { display: none; } .topbar-tools { margin-left: auto; } }
        /* No backdrop blur on phones (index.css), so the bar must be opaque. */
        @media (max-width: 768px), (pointer: coarse) { .topbar { background: var(--bg) !important; } }
      `}</style>
    </header>
  );
}

/** A row of measured figures: value, what it counts and, optionally, how it was counted. */
export function Figures({ items }: { items: readonly { value: string; label: string; basis?: string }[] }) {
  return (
    <dl className="figures">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd className="figure-value">{f.value}</dd>
          {f.basis && <dd>{f.basis}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function SectionTitle({ children, style, maxWidth = 900 }: { children: ReactNode; style?: CSSProperties; maxWidth?: number }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-sans)', fontStretch: '85%',
      fontSize: 'clamp(34px, 5vw, 64px)', fontWeight: 600,
      lineHeight: 1.04, letterSpacing: '-0.025em',
      margin: '0 0 40px', maxWidth, textWrap: 'balance',
      ...style,
    }}>{children}</h2>
  );
}
