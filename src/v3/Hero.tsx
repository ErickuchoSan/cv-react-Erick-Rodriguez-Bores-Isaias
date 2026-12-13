import { useEffect, useState, type CSSProperties } from 'react';
import { DownloadV3 } from './Download';
import { useReducedMotion } from './hooks';
import { THEMES, type ThemeName } from './theme';
import type { CV } from '../data/model';
import type { Lang } from '../i18n/lang';
import { translations } from '../i18n/translations';
import { fill } from '../lib/format';

interface HeroProps {
  data: CV;
  lang: Lang;
  mode: ThemeName;
  onNav: (id: string) => void;
}

/** One domain of the framework: name, its ID prefixes and a bar scaled to the largest domain. The text carries the number. */
function DomainRow({ name, ids, count, max, grown, index }: {
  name: string;
  ids: string;
  count: number;
  max: number;
  grown: boolean;
  index: number;
}) {
  const bar: CSSProperties = {
    height: 6, borderRadius: 2, background: 'var(--accent)',
    width: grown ? `${(count / max) * 100}%` : '0%',
    transition: `width 900ms cubic-bezier(.2,.8,.2,1) ${index * 40}ms`,
  };
  return (
    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 2.5em', gap: '4px 12px', alignItems: 'baseline', padding: '6px 0' }}>
      <span style={{ fontSize: 14, fontWeight: 500 }}>
        {name} <span style={{ fontFamily: 'var(--font-data)', fontSize: 11, color: 'var(--fg-muted)', whiteSpace: 'nowrap' }}>{ids}</span>
      </span>
      <span style={{ fontFamily: 'var(--font-data)', fontSize: 13, textAlign: 'right', color: 'var(--accent-ink)' }}>{count}</span>
      <span aria-hidden="true" style={{ gridColumn: '1 / -1', display: 'block' }}><span style={{ display: 'block', ...bar }} /></span>
    </li>
  );
}

export function HeroV3({ data: D, lang, mode, onNav }: HeroProps) {
  const t = translations[lang].hero;
  const reduce = useReducedMotion();
  // The text is in the first paint; only the bars grow, once, after it.
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setStarted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const grown = reduce || started;

  const { domains, principles } = D.claude.framework;
  const max = Math.max(...domains.map((d) => d.count));

  return (
    <section id="hero" aria-labelledby="hero-name" style={{ padding: 'clamp(104px, 14vh, 150px) clamp(16px, 5vw, 64px) clamp(56px, 8vw, 96px)' }}>
      <div className="hero-grid" style={{
        maxWidth: 1240, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)', gap: 'clamp(40px, 6vw, 88px)', alignItems: 'end',
      }}>
        <div>
          <h1 id="hero-name" style={{
            fontFamily: 'var(--font-sans)', fontStretch: '80%', fontWeight: 650,
            fontSize: 'clamp(56px, 10vw, 136px)', lineHeight: 0.9, letterSpacing: '-0.04em',
            margin: '0 0 28px',
          }}>{D.name.display}</h1>
          <p style={{ fontSize: 'clamp(21px, 2.3vw, 29px)', lineHeight: 1.3, fontWeight: 500, maxWidth: '24ch', margin: '0 0 20px', textWrap: 'balance' }}>
            {t.statement}
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: '46ch', margin: '0 0 8px' }}>
            {D.role}. {fill(t.bioText, { years: D.yearsText, company: D.employer })}
          </p>
          <p style={{ fontSize: 14, color: 'var(--fg-muted)', margin: '0 0 32px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />
            {t.status}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <DownloadV3 lang={lang} themeName={mode} accent={THEMES[mode].accent} />
            <button type="button" onClick={() => onNav('claude-engineering')} className="btn-secondary">{t.ctaEvidence}</button>
            <a href={`mailto:${D.contact.email}`} className="btn-link">{t.ctaContact}</a>
          </div>
        </div>

        <figure aria-labelledby="hero-chart-title" style={{
          margin: 0, padding: 'clamp(20px, 2.4vw, 32px)',
          background: 'var(--bg-2)', border: '1px solid var(--line)', borderRadius: 12,
        }}>
          <figcaption>
            <div id="hero-chart-title" style={{ fontSize: 17, fontWeight: 650, marginBottom: 4 }}>{t.chart.title}</div>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 10 }}>{t.chart.sample}</div>
          </figcaption>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {domains.map((d, i) => <DomainRow key={d.ids} {...d} max={max} grown={grown} index={i} />)}
          </ul>
          <p style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            margin: '8px 0 0', paddingTop: 12, borderTop: '1px solid var(--line-strong)', fontSize: 14, fontWeight: 700,
          }}>
            {t.chart.total}
            <span style={{ fontFamily: 'var(--font-data)', fontSize: 15, color: 'var(--accent-ink)' }}>{principles}</span>
          </p>
          <p style={{ margin: '16px 0 0', fontSize: 12, color: 'var(--fg-muted)' }}>{t.chart.source}</p>
        </figure>
      </div>
      <style>{`
        @media (max-width: 960px) { .hero-grid { grid-template-columns: 1fr !important; align-items: start !important; } }
      `}</style>
    </section>
  );
}
