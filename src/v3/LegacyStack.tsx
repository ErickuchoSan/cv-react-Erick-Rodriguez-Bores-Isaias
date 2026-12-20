import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { heroFrame, trackProgress, type HeroFrame } from './heroMotion';
import { onScrollFrame, useMediaQuery } from './hooks';
import type { CV } from '../data/model';
import type { Lang } from '../i18n/lang';
import { translations } from '../i18n/translations';

/** Nothing is pinned here and the final state shows at once. index.css repeats this query: keep both in sync. */
const STATIC_QUERY = '(prefers-reduced-motion: reduce), (max-height: 499px)';

// Geometry in em of the drawing, whose font size follows its container (index.css).
const LAYER_HEIGHT = 2.5;
const MAX_GAP = 4;
/** sin(58deg), the tilt of the drawing: how much of a layer's height is seen on screen. */
const TILT = 0.848;

const same = (a: HeroFrame, b: HeroFrame) => a.lit === b.lit && a.proofs === b.proofs && a.step === b.step;

/**
 * The rebuilt portal as a stack that scrolls apart: one legacy block becomes four new layers,
 * then the proofs show up. Screen readers get the layers as a list and the drawing is hidden.
 */
export function LegacyStack({ data, lang }: { data: CV['modernization']; lang: Lang }) {
  const t = translations[lang].hero;
  const { layers, proofs } = data;
  const still = useMediaQuery(STATIC_QUERY);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState(() => heroFrame(0));

  // Transforms go straight to the nodes on every scroll frame; React renders only when a layer,
  // a proof or the caption changes. The first measure waits for the frame, still before paint:
  // a reload mid-page starts from that point, and mounting the page doesn't force a layout.
  useLayoutEffect(() => {
    const update = () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      const stack = stackRef.current;
      if (!track || !pin || !stack) return;
      const pinnedAt = parseFloat(getComputedStyle(pin).top) || 0;
      const p = still ? 1 : trackProgress(track.getBoundingClientRect().top - pinnedAt, track.offsetHeight, pin.offsetHeight);
      const next = heroFrame(p);
      const pitch = LAYER_HEIGHT + next.gap * MAX_GAP;
      const height = pitch * (layers.length - 1) + LAYER_HEIGHT;
      stack.style.transform = `translateY(${(height * TILT) / 2}em) rotateX(58deg) rotateZ(45deg)`;
      layerRefs.current.forEach((el, i) => { if (el) el.style.transform = `translateZ(${i * pitch}em)`; });
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      setFrame((prev) => (same(prev, next) ? prev : next));
    };
    let raf = requestAnimationFrame(() => {
      flushSync(update);
      // The fades work from the second frame on: a reload mid-page must not fade in from the legacy state.
      raf = requestAnimationFrame(() => pinRef.current?.classList.add('is-live'));
    });
    const off = onScrollFrame(update);
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      off();
      window.removeEventListener('resize', update);
    };
  }, [still, layers.length]);

  const step = t.steps[frame.step];

  return (
    <div ref={trackRef} className="hero-track">
      <figure ref={pinRef} className="hero-pin legacy" aria-label={t.layersLabel}>
        <ul className="sr-only">
          {layers.map((l) => <li key={l.after}>{l.before} → {l.after}</li>)}
        </ul>

        <div className="legacy-stage" aria-hidden="true">
          <div ref={stackRef} className="legacy-stack">
            {layers.map((l, i) => (
              <div
                // Not the text: it is translated, and a remounted node loses the transform set above.
                key={i}
                ref={(el) => { layerRefs.current[i] = el; }}
                className={`legacy-layer legacy-layer--${i}${i < frame.lit ? ' is-new' : ''}`}
              >
                <div className="legacy-top"><i /></div>
                <div className="legacy-face"><span>{l.before}</span><i>{l.after}</i></div>
                <div className="legacy-side"><i /></div>
              </div>
            ))}
          </div>
        </div>

        <p className="legacy-caption" aria-hidden="true">
          <span className="legacy-bar"><span ref={barRef} /></span>
          <span><strong>{step?.title}</strong> {step?.text}</span>
        </p>

        <dl className="legacy-proofs">
          {proofs.map((proof, i) => (
            <div key={proof.label} className={i < frame.proofs ? 'is-on' : undefined}>
              <dt>{proof.label}</dt>
              <dd><span>{proof.before.text} →</span> <strong>{proof.after.text}</strong></dd>
            </div>
          ))}
        </dl>
      </figure>
    </div>
  );
}
