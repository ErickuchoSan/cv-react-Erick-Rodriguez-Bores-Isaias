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

const pct = ([passed, total]: readonly [number, number]) => (passed / total) * 100;
const fraction = ([passed, total]: readonly [number, number], lang: Lang) =>
  `${passed.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US')}/${total.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US')}`;

/** Paired bars: with the skill (solid) and without it (hatched). The text carries the numbers. */
function EvalRow({ name, withSkill, without, grown, strong, lang }: {
  name: string;
  withSkill: readonly [number, number];
  without: readonly [number, number];
  grown: boolean;
  strong?: boolean;
  lang: Lang;
}) {
  const bar = (value: number, style: CSSProperties, delay: number): CSSProperties => ({
    height: strong ? 12 : 8, borderRadius: 2,
    width: grown ? `${value}%` : '0%',
    transition: `width 900ms cubic-bezier(.2,.8,.2,1) ${delay}ms`,
    ...style,
  });
  return (
    <li style={{ display: 'grid', gridTemplateColumns: 'minmax(96px, 9.5em) 1fr', gap: '6px 16px', alignItems: 'center', padding: strong ? '16px 0 0' : '9px 0' }}>
      <span style={{ fontSize: 14, fontWeight: strong ? 700 : 500 }}>{name}</span>
      <span aria-hidden="true" style={{ display: 'grid', gap: 4 }}>
        <span style={bar(pct(withSkill), { background: 'var(--accent)' }, 0)} />
        <span style={bar(pct(without), {
          background: 'repeating-linear-gradient(135deg, var(--fail) 0 2px, transparent 2px 5px)',
          boxShadow: 'inset 0 0 0 1px var(--fail)',
        }, 120)} />
      </span>
      <span style={{ gridColumn: 2, display: 'flex', gap: 14, fontFamily: 'var(--font-data)', fontSize: 11.5, color: 'var(--fg-muted)' }}>
        <span style={{ color: 'var(--accent-ink)' }}>{fraction(withSkill, lang)}</span>
        <span style={{ color: 'var(--fail-ink)' }}>{fraction(without, lang)}</span>
      </span>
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

  const { sample, total } = D.claude.evals;
  const legendSwatch = (style: CSSProperties) => <span aria-hidden="true" style={{ width: 14, height: 8, borderRadius: 2, display: 'inline-block', ...style }} />;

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
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginBottom: 14 }}>{t.chart.sample}</div>
            <div style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--fg-muted)', marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>{legendSwatch({ background: 'var(--accent)' })}{t.chart.withSkill}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {legendSwatch({ background: 'repeating-linear-gradient(135deg, var(--fail) 0 2px, transparent 2px 5px)', boxShadow: 'inset 0 0 0 1px var(--fail)' })}
                {t.chart.withoutSkill}
              </span>
            </div>
          </figcaption>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {sample.map((e) => <EvalRow key={e.name} name={e.name} withSkill={e.with} without={e.without} grown={grown} lang={lang} />)}
          </ul>
          <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: 0, borderTop: '1px solid var(--line-strong)' }}>
            <EvalRow name={t.chart.total} withSkill={total.with} without={total.without} grown={grown} strong lang={lang} />
          </ul>
          <p style={{ margin: '16px 0 0', fontSize: 12, color: 'var(--fg-muted)' }}>{t.chart.source}</p>
        </figure>
      </div>
      <style>{`
        @media (max-width: 960px) { .hero-grid { grid-template-columns: 1fr !important; align-items: start !important; } }
      `}</style>
    </section>
  );
}
