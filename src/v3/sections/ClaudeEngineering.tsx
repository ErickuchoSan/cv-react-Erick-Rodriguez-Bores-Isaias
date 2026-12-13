import { Reveal, TitleWords } from '../primitives';
import { Figures, SectionTitle } from '../chrome';
import type { CV } from '../../data/model';
import type { Lang } from '../../i18n/lang';
import { translations } from '../../i18n/translations';

interface Props {
  data: CV;
  lang: Lang;
}

/** How AI is the working method: counted figures, how the kit works, and the framework charted in the hero. */
export function ClaudeEngineeringV3({ data, lang }: Props) {
  const t = translations[lang].claudeEngineering;
  const { framework } = data.claude;

  return (
    <section id="claude-engineering" className="section">
      <SectionTitle>
        <TitleWords parts={[{ text: t.title }]} />
      </SectionTitle>

      <Reveal>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--fg-muted)', maxWidth: '62ch', margin: '0 0 56px' }}>
          {t.paragraph}
        </p>
      </Reveal>

      <Reveal>
        <h3 className="eyebrow">{t.evidenceLabel}</h3>
        <Figures items={data.claude.evidence} />
        <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: '14px 0 72px', maxWidth: '70ch' }}>{t.evidenceNote}</p>
      </Reveal>

      <Reveal>
        <h3 className="eyebrow">{t.capabilitiesLabel}</h3>
      </Reveal>
      <dl className="cce-caps" style={{
        display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 'clamp(24px, 5vw, 72px)',
        margin: '0 0 72px',
      }}>
        {data.claude.capabilities.map((c) => (
          <Reveal key={c.title} style={{ padding: '18px 0 20px', borderTop: '1px solid var(--line)' }}>
            <dt style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{c.title}</dt>
            <dd style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)' }}>{c.desc}</dd>
          </Reveal>
        ))}
      </dl>

      <Reveal>
        <div className="cce-framework" style={{
          display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 2fr', gap: 'clamp(24px, 5vw, 72px)',
          paddingTop: 28, borderTop: '1px solid var(--line-strong)',
        }}>
          <div>
            <h3 className="eyebrow" style={{ marginBottom: 8 }}>{t.frameworkLabel}</h3>
            <div style={{ font: '500 clamp(44px, 5vw, 64px)/1 var(--font-data)', letterSpacing: '-0.04em' }}>{framework.principles}</div>
            <div style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 8 }}>{t.frameworkUnit}</div>
          </div>
          <div>
            <p style={{ fontSize: 16, lineHeight: 1.65, margin: '0 0 16px', maxWidth: '68ch' }}>{framework.summary}</p>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--fg-muted)', margin: 0 }}>
              <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>{t.frameworkDomains}: </strong>
              {framework.domains.map((d) => `${d.name} (${d.count})`).join(', ')}.
            </p>
          </div>
        </div>
      </Reveal>

      <style>{`
        @media (max-width: 760px) {
          .cce-caps { grid-template-columns: 1fr !important; }
          .cce-framework { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
