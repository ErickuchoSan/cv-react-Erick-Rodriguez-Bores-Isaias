import { CaseStudySection } from './CaseStudySection';
import { demoCopy } from './demoCopy';
import { Figures } from '../chrome';
import { STACK_GROUPS, type Project } from '../../data/model';
import type { Lang } from '../../i18n/lang';
import { translations } from '../../i18n/translations';

interface Props {
  project: Project;
  lang: Lang;
}

const tags = { display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', margin: 0, padding: 0 } as const;
const body = { fontSize: 16, lineHeight: 1.65, margin: 0 } as const;

export function CaseStudyContent({ project: p, lang }: Props) {
  const c = translations[lang].caseStudy;
  const demo = demoCopy(p.demo, lang);

  return (
    <div style={{ color: 'var(--fg)', maxWidth: 880, margin: '0 auto' }}>
      <header style={{ paddingBottom: 24, paddingRight: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--fg-muted)', marginBottom: 10 }}>
          <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
          {demo.label}
        </div>
        <h2 id={`cs-title-${p.id}`} style={{
          fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 600, fontStretch: '85%',
          lineHeight: 1.05, letterSpacing: '-0.02em', margin: '0 0 12px',
        }}>{p.name}</h2>
        <p style={{ fontSize: 18, lineHeight: 1.5, color: 'var(--fg-muted)', margin: 0 }}>{p.tagline}</p>
      </header>

      <CaseStudySection title={c.problem}>
        <p style={body}>{p.problem}</p>
      </CaseStudySection>

      <CaseStudySection title={c.solution}>
        <ul style={{ ...body, paddingLeft: '1.2em' }}>
          {p.solution.map((s) => <li key={s} style={{ marginBottom: 8, paddingLeft: 4 }}>{s}</li>)}
        </ul>
      </CaseStudySection>

      <CaseStudySection title={c.architecture}>
        <ul aria-label={c.architecture} style={{ ...tags, marginBottom: 20 }}>
          {p.architecturePatterns.map((pat) => <li key={pat} className="tag">{pat}</li>)}
        </ul>
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', columnGap: 32, margin: 0 }}>
          {p.highlights.map((h) => (
            <div key={h.title} style={{ padding: '14px 0', borderTop: '1px solid var(--line)' }}>
              <dt style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{h.title}</dt>
              <dd style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg-muted)' }}>{h.summary}</dd>
            </div>
          ))}
        </dl>
      </CaseStudySection>

      <CaseStudySection title={c.stack}>
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, margin: 0 }}>
          {STACK_GROUPS.filter((cat) => p.stack[cat].length > 0).map((cat) => (
            <div key={cat}>
              <dt style={{ fontSize: 14, color: 'var(--fg-muted)', marginBottom: 8 }}>{c.stackGroups[cat]}</dt>
              <dd style={{ margin: 0 }}>
                <ul style={tags}>{p.stack[cat].map((it) => <li key={it} className="tag">{it}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </CaseStudySection>

      {p.metrics.length > 0 && (
        <CaseStudySection title={c.metrics}>
          <Figures items={p.metrics} />
        </CaseStudySection>
      )}

      <CaseStudySection title={c.role}>
        <p style={body}>{p.role}</p>
      </CaseStudySection>

      <CaseStudySection title={c.demo}>
        {p.demo.status === 'live' ? (
          <a href={p.demo.url} target="_blank" rel="noopener noreferrer" className="btn-primary">{demo.note}</a>
        ) : (
          <p style={{ ...body, fontSize: 15, color: 'var(--fg-muted)' }}>{demo.note}</p>
        )}
      </CaseStudySection>
    </div>
  );
}
