import { DownloadV3 } from './Download';
import { LegacyStack } from './LegacyStack';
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

/** Name, promise and actions, readable from the first paint, next to the portal that is rebuilt on scroll. */
export function HeroV3({ data: D, lang, mode, onNav }: HeroProps) {
  const t = translations[lang].hero;

  return (
    <section id="hero" aria-labelledby="hero-name" className="hero">
      <div className="hero-track">
        <div className="hero-pin hero-copy">
          <h1 id="hero-name" style={{
            fontFamily: 'var(--font-sans)', fontStretch: '80%', fontWeight: 650,
            fontSize: 'clamp(56px, min(9vw, 14svh), 128px)', lineHeight: 0.9, letterSpacing: '-0.04em',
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
      </div>
      <LegacyStack data={D.modernization} lang={lang} />
    </section>
  );
}
