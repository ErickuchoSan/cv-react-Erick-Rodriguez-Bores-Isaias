import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Reveal, TitleWords } from './primitives';
import { useReducedMotion, useReveal } from './hooks';
import { Figures, SectionTitle } from './chrome';
import { BeforeAfter } from './sections/BeforeAfter';
import { ProjectModal } from './projects/ProjectModal';
import { demoCopy } from './projects/demoCopy';
import type { CV, Project } from '../data/model';
import type { DemoState, ProjectId } from '../data/projects';
import type { Lang } from '../i18n/lang';
import { translations } from '../i18n/translations';
import { richText } from '../lib/richText';

interface SectionProps {
  data: CV;
  lang: Lang;
}

const factLabel: CSSProperties = { fontSize: 13, color: 'var(--fg-muted)', marginBottom: 2 };
const factValue: CSSProperties = { margin: 0, fontSize: 16, fontWeight: 500 };

// ═══ ABOUT ════════════════════════════════════════════════════════════════
export function AboutV3({ data: D, lang }: SectionProps) {
  const t = translations[lang].about;
  const strong = { fontWeight: 600 };
  const para1 = richText(t.para1, {
    years: D.yearsText,
    company: <strong style={strong}>{D.employer}</strong>,
    project: <strong style={strong}>{t.project}</strong>,
  });
  const facts = [
    { label: t.statusLabel, value: D.availability },
    { label: t.location, value: D.contact.city },
    { label: t.scheduleLabel, value: t.scheduleValue },
  ];

  return (
    <section id="about" className="section">
      <div className="about-grid" style={{
        display: 'grid', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)', gap: 'clamp(32px, 6vw, 96px)', alignItems: 'end',
      }}>
        <div>
          <SectionTitle>
            <TitleWords parts={[{ text: t.title }]} />
          </SectionTitle>
          <Reveal>
            <p style={{ fontSize: 19, lineHeight: 1.6, margin: '0 0 20px', maxWidth: '62ch' }}>{para1}</p>
          </Reveal>
          <Reveal>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--fg-muted)', margin: 0, maxWidth: '62ch' }}>{t.para2}</p>
          </Reveal>
        </div>

        <Reveal>
          <dl style={{ margin: 0, display: 'grid', gap: 18, paddingLeft: 24, borderLeft: '1px solid var(--line-strong)' }}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt style={factLabel}>{f.label}</dt>
                <dd style={factValue}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 900px) { .about-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ═══ EXPERIENCE ═══════════════════════════════════════════════════════════
/** Responsibilities and achievements of a job; a title only shows when it has something under it. */
function JobBullets({ functions, achievements, lang }: { functions: string[]; achievements: string[]; lang: Lang }) {
  const t = translations[lang].experience;
  return (
    <>
      {functions.length > 0 && (
        <>
          <h3 className="eyebrow" style={{ marginBottom: 8 }}>{t.responsibilities}</h3>
          <ul className="job-list">
            {functions.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </>
      )}
      {achievements.length > 0 && (
        <>
          <h3 className="eyebrow" style={{ marginBottom: 8 }}>{t.achievements}</h3>
          <ul className="job-list job-list--wins">
            {achievements.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </>
      )}
    </>
  );
}

export function ExperienceV3({ data: D, lang }: SectionProps) {
  const [open, setOpen] = useState(0);
  const t = translations[lang].experience;

  return (
    <section id="experience" className="section section--alt">
      <SectionTitle>
        <TitleWords parts={[{ text: t.title }]} />
      </SectionTitle>

      <Reveal>
        <h3 className="eyebrow">{t.comparisons}</h3>
        <BeforeAfter items={D.beforeAfter} labels={t} />
      </Reveal>

      <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '1px solid var(--line-strong)' }}>
        {D.experience.map((job, i) => {
          const isOpen = open === i;
          const headId = `job-${job.id}-head`;
          const panelId = `job-${job.id}-panel`;
          return (
            <Reveal as="li" key={job.id} style={{ borderTop: '1px solid var(--line-strong)' }}>
              <button
                type="button"
                id={headId}
                className="job-head"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={{
                  display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto 28px', gap: '4px 24px', alignItems: 'baseline',
                  width: '100%', padding: '24px 0', margin: 0, border: 'none',
                  background: 'transparent', color: 'inherit', font: 'inherit', textAlign: 'left', cursor: 'pointer',
                }}>
                <span>
                  <span style={{ display: 'block', fontSize: 'clamp(20px, 2.2vw, 26px)', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                    {job.role}
                  </span>
                  <span style={{ display: 'block', fontSize: 16, color: 'var(--fg-muted)', marginTop: 4 }}>{job.company}</span>
                </span>
                <span className="job-period" style={{ fontSize: 14, color: 'var(--fg-muted)', textAlign: 'right' }}>
                  {job.period}<br />{job.duration}
                </span>
                <span aria-hidden="true" style={{
                  fontSize: 24, lineHeight: 1, textAlign: 'right', color: 'var(--fg-muted)',
                  transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 240ms ease',
                }}>+</span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={headId}
                inert={!isOpen}
                style={{
                  // 0fr → 1fr animates to the content's real height; a fixed max-height
                  // cut the longest job off on phones.
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition: 'grid-template-rows 480ms cubic-bezier(.2,.8,.2,1)',
                }}>
                <div style={{ minHeight: 0, overflow: 'hidden' }}>
                  <div style={{ maxWidth: 860, paddingBottom: 32 }}>
                    <p style={{ fontSize: 17, lineHeight: 1.6, margin: '0 0 24px' }}>{job.summary}</p>

                    <JobBullets {...job.featured} lang={lang} />

                    <ul aria-label="Stack" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', margin: 0, padding: 0 }}>
                      {job.stack.map((s) => <li key={s} className="tag">{s}</li>)}
                    </ul>

                    {job.rest.functions.length + job.rest.achievements.length > 0 && (
                      <details className="job-detail">
                        <summary>{t.fullDetail}</summary>
                        <JobBullets {...job.rest} lang={lang} />
                      </details>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <style>{`
        .job-list { margin: 0 0 24px; padding-left: 1.2em; list-style: disc; font-size: 15px; line-height: 1.6; }
        .job-list li { margin-bottom: 8px; padding-left: 4px; }
        .job-list li::marker { color: var(--fg-dim); }
        .job-list--wins li::marker { color: var(--accent); }
        .job-detail { margin-top: 24px; }
        .job-detail > summary {
          width: fit-content; padding: 10px 0; cursor: pointer; font-weight: 600; font-size: 15px;
          text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--line-strong);
        }
        /* Inside the edge: the job panel clips what sticks out. */
        .job-detail > summary:focus-visible { outline-offset: -2px; }
        .job-detail[open] > summary { margin-bottom: 16px; }
        @media (max-width: 640px) {
          .job-head { grid-template-columns: minmax(0, 1fr) 28px !important; }
          .job-period { grid-column: 1; grid-row: 2; text-align: left !important; }
        }
      `}</style>
    </section>
  );
}

// ═══ SKILLS ═══════════════════════════════════════════════════════════════
export function SkillsV3({ data: D, lang }: SectionProps) {
  const t = translations[lang].skills;

  return (
    <section id="skills" className="section">
      <SectionTitle>
        <TitleWords parts={[{ text: t.title }]} />
      </SectionTitle>

      <Reveal><h3 className="eyebrow">{t.featured}</h3></Reveal>
      <ul className="featured-grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 'clamp(16px, 3vw, 40px)',
        listStyle: 'none', margin: '0 0 20px', padding: 0,
      }}>
        {D.skills.featured.map((f) => (
          <Reveal as="li" key={f.name} style={{ paddingTop: 16, borderTop: '2px solid var(--accent)' }}>
            <h4 style={{ fontSize: 19, fontWeight: 650, margin: '0 0 6px', letterSpacing: '-0.01em' }}>{f.name}</h4>
            <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)', margin: 0 }}>{f.proof}</p>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p style={{ fontSize: 17, lineHeight: 1.6, margin: '0 0 56px', maxWidth: '70ch' }}>{t.method}</p>
      </Reveal>

      <dl style={{ margin: '0 0 72px', borderBottom: '1px solid var(--line)' }}>
        {D.skills.web.map((cat) => (
          <Reveal key={cat.id} className="skill-row" style={{
            display: 'grid', gridTemplateColumns: '160px minmax(0, 1fr)', gap: '10px 24px',
            padding: '20px 0', borderTop: '1px solid var(--line)',
          }}>
            <dt style={{ fontSize: 17, fontWeight: 600 }}>{cat.label}</dt>
            <dd style={{ margin: 0 }}>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', margin: 0, padding: 0 }}>
                {cat.items.map((s) => (
                  <li key={s} className="tag">{s}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>

      <Reveal><h3 className="eyebrow">{t.competencies}</h3></Reveal>
      <div className="comp-grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: 'clamp(24px, 4vw, 56px)', marginBottom: 72,
      }}>
        {D.competencies.map((c) => (
          <Reveal key={c.title} style={{ padding: '18px 0 20px', borderTop: '1px solid var(--line)' }}>
            <h4 style={{ fontSize: 17, fontWeight: 600, margin: '0 0 6px' }}>{c.title}</h4>
            <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)', margin: 0 }}>{c.desc}</p>
          </Reveal>
        ))}
      </div>

      <Reveal><h3 className="eyebrow">{t.languages}</h3></Reveal>
      <div className="lang-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 'clamp(24px, 4vw, 56px)' }}>
        {D.languages.map((l) => (
          <Reveal key={l.name} style={{ padding: '18px 0 20px', borderTop: '1px solid var(--line)' }}>
            <h4 style={{ fontSize: 17, fontWeight: 600, margin: '0 0 4px' }}>
              {l.name} <span style={{ fontWeight: 500, color: 'var(--fg-muted)' }}>· {l.level}</span>
            </h4>
            <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--fg-muted)', margin: 0 }}>{l.details.join('. ')}.</p>
          </Reveal>
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) { .featured-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
        @media (max-width: 560px) { .featured-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 860px) {
          .comp-grid { grid-template-columns: 1fr !important; }
          .lang-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) { .skill-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ═══ PROJECTS ═════════════════════════════════════════════════════════════
export function ProjectsV3({ data: D, lang }: SectionProps) {
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<ProjectId | null>(null);
  // Stable: the modal gives the focus back when this changes, and the page re-renders while it scrolls.
  const closeProject = useCallback(() => setOpenId(null), []);
  const openProject = openId ? D.projects.find((p) => p.id === openId) ?? null : null;
  const t = translations[lang].projects;
  // Revealed in place: wrapping the sticky preview in <Reveal> would pin it to the wrapper.
  const [previewRef, previewIn, previewWait] = useReveal<HTMLDivElement>(60);
  const p = D.projects[active] ?? D.projects[0];

  const pick = (i: number) => {
    setActive(i);
    // Stacked layout: the preview sits under the list, so bring it into view.
    if (window.matchMedia('(max-width: 900px)').matches) previewRef.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section id="projects" className="section section--alt">
      <SectionTitle>
        <TitleWords parts={[{ text: t.title }]} />
      </SectionTitle>

      <div className="proj-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)', gap: 'clamp(24px, 4vw, 56px)' }}>
        <ul aria-label={t.listLabel} style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '1px solid var(--line)' }}>
          {D.projects.map((proj, i) => {
            const isActive = active === i;
            return (
              <Reveal as="li" key={proj.id} style={{ borderTop: '1px solid var(--line)' }}>
                <button type="button"
                  aria-pressed={isActive}
                  aria-controls="project-preview"
                  onClick={() => pick(i)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    color: 'inherit', font: 'inherit', cursor: 'pointer',
                    padding: '16px 16px 16px 20px', border: 'none',
                    background: isActive ? 'var(--bg)' : 'transparent',
                    boxShadow: isActive ? `inset 3px 0 0 ${proj.color}` : 'none',
                    transition: 'background-color 160ms ease',
                  }}>
                  <span style={{ display: 'block', fontSize: 19, fontWeight: 600, lineHeight: 1.25 }}>{proj.name}</span>
                  <span style={{ display: 'block', fontSize: 14, color: 'var(--fg-muted)', marginTop: 2 }}>{proj.kind} · {proj.year}</span>
                </button>
              </Reveal>
            );
          })}
        </ul>

        <div ref={previewRef} id="project-preview" className="proj-preview" style={{
          position: 'sticky', top: 84, alignSelf: 'start',
          background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 12,
          padding: 'clamp(24px, 3vw, 40px)',
          opacity: previewIn ? 1 : 0,
          transform: previewIn ? 'none' : 'translate3d(0,24px,0)',
          transition: `opacity 500ms ease ${previewWait}ms, transform 500ms cubic-bezier(.2,.8,.2,1) ${previewWait}ms`,
        }}>
          {p && (
            <div key={p.id} style={{ animation: 'cs-fade-in 240ms ease' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--fg-muted)', marginBottom: 10 }}>
                <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
                {p.kind} · {p.year}
              </div>
              <h3 style={{
                fontSize: 'clamp(28px, 3.2vw, 40px)', fontWeight: 600, fontStretch: '85%',
                lineHeight: 1.08, letterSpacing: '-0.02em', margin: '0 0 16px',
              }}>{p.name}</h3>
              <p style={{ fontSize: 16.5, lineHeight: 1.65, margin: '0 0 24px' }}>{p.description}</p>
              <ul aria-label="Stack" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', margin: 0, padding: 0 }}>
                {p.tech.map((tg) => <li key={tg} className="tag">{tg}</li>)}
              </ul>
              <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <button type="button" className="btn-primary" onClick={() => setOpenId(p.id)}
                  aria-haspopup="dialog" aria-label={t.viewCaseStudyOf(p.name)}>
                  {t.viewCaseStudy}
                </button>
                {p.demo.status === 'live'
                  ? <a href={p.demo.url} target="_blank" rel="noopener noreferrer" className="btn-secondary">{t.viewDemo}</a>
                  : <DemoBadge demo={p.demo} lang={lang} />}
              </div>
              {/* Last: above the text it pushed the description and the buttons out of a quick read. */}
              <ProjectVisual project={p} lang={lang} />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .proj-grid { grid-template-columns: 1fr !important; }
          .proj-preview { position: relative !important; top: auto !important; }
        }
      `}</style>

      <ProjectModal project={openProject} lang={lang} onClose={closeProject} />
    </section>
  );
}

/** The project at a glance: its public site (a walk down it, or a capture), or its figures when there is none (or it fails to load), with its clip if it has one. */
function ProjectVisual({ project: p, lang }: { project: Project; lang: Lang }) {
  const [failed, setFailed] = useState(false);
  // A tap (or Enter) scrolls it too: touch screens have no hover, and the keyboard none either.
  const [scrolled, setScrolled] = useState(false);
  return (
    <div style={{ marginTop: 28 }}>
      {p.image && p.tour && !failed ? (
        <SiteTour image={p.image} tour={p.tour} name={p.name} lang={lang} onFail={() => setFailed(true)} />
      ) : p.image && !failed ? (
        <button type="button" className="shot" aria-pressed={scrolled} onClick={() => setScrolled(s => !s)}
          aria-label={translations[lang].projects.scrollShot(p.name)}>
          <img src={p.image} alt={translations[lang].projects.screenshotOf(p.name)} loading="lazy" decoding="async" onError={() => setFailed(true)} />
          <span className="shot-hint" aria-hidden="true">{translations[lang].projects.tapToScroll}</span>
        </button>
      ) : <Figures items={p.metrics} />}
      {p.video && !failed && (
        // Keyed: a <video> keeps playing the old language when only its sources change.
        <figure key={p.video.src} style={{ margin: '24px 0 0' }}>
          <video className="clip" controls muted playsInline preload="none"
            poster={`${p.video.src}.webp`} aria-label={p.video.alt}>
            <source src={`${p.video.src}.webm`} type="video/webm" />
            <source src={`${p.video.src}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
          </video>
          {/* The player shows its sound off, which reads as a fault unless the page says so. */}
          <figcaption style={{ marginTop: 8, fontSize: 14, color: 'var(--fg-muted)' }}>
            {translations[lang].projects.silentClip(p.video.seconds)}
          </figcaption>
        </figure>
      )}
    </div>
  );
}

/**
 * A walk down the public site, looping while it is on screen. It downloads nothing but its poster until then,
 * waits for the button with reduced motion, and leaves the poster as a plain image if the video fails.
 */
function SiteTour({ image, tour, name, lang, onFail }: { image: string; tour: string; name: string; lang: Lang; onFail: () => void }) {
  const t = translations[lang].projects;
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [broken, setBroken] = useState(false);
  // What the visitor asked for with the button; until then, it plays unless they prefer less motion.
  const [choice, setChoice] = useState<boolean | null>(null);
  const on = choice ?? !reduced;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!on || !visible) { el.pause(); return; }
    // Some phones refuse to autoplay (low power mode): the button then offers to play.
    el.play().catch((e: DOMException) => { if (e.name === 'NotAllowedError') setChoice(false); });
  }, [on, visible]);

  if (broken) return <img className="clip tour-clip" src={image} alt={t.screenshotOf(name)} onError={onFail} />;
  const base = image.replace(/\.webp$/, '');
  const action = on ? t.pauseTour : t.playTour;
  return (
    <div style={{ position: 'relative' }}>
      <video ref={ref} className="clip tour-clip" muted loop playsInline preload="none" poster={image} aria-label={tour}
        // React also hands it the errors of its sources, and a WebM that fails still leaves the MP4.
        onError={(e) => { if (e.target === e.currentTarget) setBroken(true); }}>
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" onError={() => setBroken(true)} />
      </video>
      <button type="button" className="tour-toggle" onClick={() => setChoice(!on)} aria-label={`${action} ${t.tourOf(name)}`}>
        <span aria-hidden="true">{on ? '❚❚' : '▶'}</span> <span className="tour-action">{action}</span>
      </button>
    </div>
  );
}

/** Demo state of a project without a public demo (in construction or private). */
function DemoBadge({ demo, lang }: { demo: DemoState; lang: Lang }) {
  const { icon, label } = demoCopy(demo, lang);
  return (
    <span style={{ fontSize: 14, color: 'var(--fg-muted)' }}>
      <span aria-hidden="true">{icon} </span>{label}
    </span>
  );
}

// ═══ CONTACT ══════════════════════════════════════════════════════════════
export function ContactV3({ data: D, lang }: SectionProps) {
  const t = translations[lang].contact;
  const links = [
    { label: 'GitHub', ...D.contact.github },
    { label: 'LinkedIn', ...D.contact.linkedin },
  ];

  return (
    <section id="contact" className="section" style={{ paddingBottom: 40 }}>
      <SectionTitle>
        <TitleWords parts={[{ text: t.title }]} />
      </SectionTitle>

      <Reveal>
        <a href={`mailto:${D.contact.email}`} style={{
          display: 'inline-block', fontSize: 'clamp(22px, 3.6vw, 44px)', fontWeight: 600, letterSpacing: '-0.02em',
          textDecoration: 'underline', textUnderlineOffset: '0.18em', textDecorationThickness: 1,
          textDecorationColor: 'var(--line-strong)', overflowWrap: 'anywhere', marginBottom: 'clamp(48px, 7vw, 80px)',
        }}>{D.contact.email}</a>
      </Reveal>

      <div className="contact-grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'clamp(28px, 4vw, 56px)',
        paddingTop: 28, borderTop: '1px solid var(--line-strong)',
      }}>
        <Reveal>
          <h3 className="eyebrow">{t.direct}</h3>
          <dl style={{ margin: 0, display: 'grid', gap: 16 }}>
            <div>
              <dt style={factLabel}>{t.phone}</dt>
              <dd style={factValue}><a href={D.contact.phoneHref}>{D.contact.phone}</a></dd>
            </div>
            <div>
              <dt style={factLabel}>{t.location}</dt>
              <dd style={factValue}>{D.contact.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal>
          <h3 className="eyebrow">{t.education}</h3>
          {D.education.map((e) => (
            <div key={e.degree} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.3 }}>{e.degree}</div>
              <div style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 2 }}>{e.school} · {e.period}</div>
            </div>
          ))}
        </Reveal>

        <Reveal>
          <h3 className="eyebrow">{t.online}</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {links.map((l) => (
              <li key={l.label} style={{ borderBottom: '1px solid var(--line)' }}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="contact-link" style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '12px 0',
                }}>
                  <span style={{ fontSize: 16, fontWeight: 600 }}>{l.label}</span>
                  <span style={{ fontSize: 14, color: 'var(--fg-muted)' }}>{l.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="footer-row" style={{
        marginTop: 'clamp(56px, 8vw, 96px)', paddingTop: 20, borderTop: '1px solid var(--line)',
        display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap',
        fontSize: 13, color: 'var(--fg-muted)',
      }}>
        <span>© {new Date().getFullYear()} {D.name.full}</span>
        <span>{t.footerRole} · {D.contact.city}</span>
      </footer>

      <style>{`
        @media (hover: hover) and (pointer: fine) { .contact-link:hover > :first-child { text-decoration: underline; text-underline-offset: 4px; } }
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
