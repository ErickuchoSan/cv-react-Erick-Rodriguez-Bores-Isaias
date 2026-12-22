import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { isCoasting, keyDir, nextStop, stageAt, stageStops, type Dir } from './heroMotion';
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

/** Same breakpoint as the hero grid in index.css. */
const ONE_COLUMN = '(max-width: 960px)';
/** How long a gesture holds the page: the longest stage in index.css, so none is cut halfway. */
const STAGE_MS = 950;
/** In one column the first gesture also brings the drawing into place. */
const ARRIVE_MS = 450;
/** A finger moves this much before it counts as a gesture. */
const MIN_SWIPE = 24;
/** A slow trackpad sends deltas of 1 or 2: they add up to this before they count as a gesture. */
const MIN_WHEEL = 4;
/** Inertia is over by then: a finger that keeps moving slowly gets the page back. */
const TAIL_MS = 1700;
/** Where the scroll keys have their own use. On links and buttons only the space bar does. */
const OWN_KEYS = 'input, select, textarea, [contenteditable], [role="dialog"], #pdf-menu';

/**
 * The rebuilt portal in three animations, one per scroll gesture: the legacy block comes apart,
 * its layers are rebuilt, the proofs show up. The scroll position only picks the stage and CSS plays
 * it by time, so none stops halfway. Wheel, touch and keys jump from stop to stop.
 * Screen readers get the layers as a list and the drawing is hidden.
 */
export function LegacyStack({ data, lang }: { data: CV['modernization']; lang: Lang }) {
  const t = translations[lang].hero;
  const { layers, proofs } = data;
  const still = useMediaQuery(STATIC_QUERY);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLElement>(null);
  const [scrolled, setStage] = useState(0);
  const stage = still ? 3 : scrolled;

  // The first measure waits for the frame, still before paint: a reload mid-page starts from that
  // point, and mounting the page doesn't force a layout.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const pin = pinRef.current;
    const hero = track?.closest('section');
    if (still || !track || !pin || !hero) return;

    const measure = () => {
      const pinnedAt = parseFloat(getComputedStyle(pin).top) || 0;
      const travel = track.offsetHeight - pin.offsetHeight;
      const y = pinnedAt - track.getBoundingClientRect().top;
      // From where the drawing starts to show, or from the top of the page if it already does there.
      const approach = Math.min(window.innerHeight - pinnedAt, window.scrollY - y);
      return {
        y,
        travel,
        stops: stageStops(travel, approach, window.matchMedia(ONE_COLUMN).matches),
      };
    };
    const update = () => {
      const { y, stops } = measure();
      setStage(stageAt(y, stops));
    };

    let heldUntil = 0;
    /** Who took the last gesture. Its inertia goes no further: neither another stage nor the page. */
    let owner: 'stage' | 'page' | null = null;
    /** Zoomed in with two fingers, a gesture pans what is on screen. */
    const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
    /** Plays the next stage; false when the gesture belongs to the page. */
    const step = (dir: Dir) => {
      const { y, travel, stops } = measure();
      const target = nextStop(y, dir, stops, travel);
      if (target === null) return false;
      const arriving = y < -1;
      heldUntil = performance.now() + STAGE_MS + (arriving ? ARRIVE_MS : 0);
      owner = 'stage';
      // Once pinned nothing in view moves, so the jump itself can't be seen.
      window.scrollBy({ top: target - y, behavior: arriving ? 'smooth' : 'instant' });
      return true;
    };

    let last = { floor: 0, at: 0 };
    let sum = 0;
    const onWheel = (e: WheelEvent) => {
      // Ctrl + wheel and pinching are zoom; sideways is the browser's back gesture.
      if (!e.cancelable || isZoomed() || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const coasting = isCoasting(e.deltaY, last.floor, now - last.at);
      last = { floor: coasting && Math.abs(last.floor) < Math.abs(e.deltaY) ? last.floor : e.deltaY, at: now };
      if (now < heldUntil || (coasting && owner === 'stage' && now < heldUntil + TAIL_MS)) {
        e.preventDefault();
        return;
      }
      const { y, travel, stops } = measure();
      const dir = Math.sign(e.deltaY) as Dir;
      if (nextStop(y, dir, stops, travel) === null) {
        owner = 'page';
        return;
      }
      e.preventDefault();
      if (coasting && owner === 'page') return;
      owner = null;
      sum = sum * e.deltaY > 0 ? sum + e.deltaY : e.deltaY;
      if (Math.abs(sum) < MIN_WHEEL) return;
      sum = 0;
      step(dir);
    };

    let touch: { x: number; y: number; played: boolean } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const finger = e.touches.length === 1 ? e.touches[0] : undefined;
      touch = finger ? { x: finger.clientX, y: finger.clientY, played: false } : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const finger = e.touches[0];
      // Two fingers zoom; once the browser scrolls, the gesture can't be taken back.
      if (!touch || !finger || e.touches.length !== 1 || !e.cancelable || isZoomed()) return;
      const up = touch.y - finger.clientY;
      if (touch.played || performance.now() < heldUntil) {
        e.preventDefault();
        return;
      }
      if (Math.abs(finger.clientX - touch.x) > Math.abs(up)) return;
      const { y, travel, stops } = measure();
      const dir = Math.sign(up) as Dir;
      if (nextStop(y, dir, stops, travel) === null) return;
      e.preventDefault();
      if (Math.abs(up) >= MIN_SWIPE) touch.played = step(dir);
    };

    const onKey = (e: KeyboardEvent) => {
      const owners = e.key === ' ' ? `a, button, ${OWN_KEYS}` : OWN_KEYS;
      const dir = keyDir(e, e.target instanceof Element && e.target.closest(owners) !== null);
      if (!dir || e.defaultPrevented) return;
      if (performance.now() < heldUntil || step(dir)) e.preventDefault();
    };

    let raf = requestAnimationFrame(() => {
      flushSync(update);
      // The fades work from the second frame on: a reload mid-page must not fade in from the legacy state.
      raf = requestAnimationFrame(() => pinRef.current?.classList.add('is-live'));
    });
    const off = onScrollFrame(update);
    window.addEventListener('resize', update);
    // The bar covers the hero: after a click on the name, the pointer is still there.
    const wheelAreas = [hero, document.querySelector<HTMLElement>('.topbar')];
    wheelAreas.forEach((el) => el?.addEventListener('wheel', onWheel, { passive: false }));
    hero.addEventListener('touchstart', onTouchStart, { passive: true });
    hero.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      off();
      window.removeEventListener('resize', update);
      wheelAreas.forEach((el) => el?.removeEventListener('wheel', onWheel));
      hero.removeEventListener('touchstart', onTouchStart);
      hero.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [still]);

  const pitch = LAYER_HEIGHT + (stage > 0 ? MAX_GAP : 0);
  const height = pitch * (layers.length - 1) + LAYER_HEIGHT;
  const caption = t.steps[stage];

  return (
    <div ref={trackRef} className="hero-track">
      <figure ref={pinRef} className="hero-pin legacy" aria-label={t.layersLabel}>
        <ul className="sr-only">
          {layers.map((l) => <li key={l.after}>{l.before} → {l.after}</li>)}
        </ul>

        <div className="legacy-stage" aria-hidden="true">
          <div className="legacy-stack" style={{ transform: `translateY(${(height * TILT) / 2}em) rotateX(58deg) rotateZ(45deg)` }}>
            {layers.map((l, i) => (
              <div
                // Not the text: it is translated, and a remounted node would play its animation again.
                key={i}
                className={`legacy-layer legacy-layer--${i}${stage > 1 ? ' is-new' : ''}`}
                style={{ transform: `translateZ(${i * pitch}em)` }}
              >
                <div className="legacy-top"><i /></div>
                <div className="legacy-face"><span>{l.before}</span><i>{l.after}</i></div>
                <div className="legacy-side"><i /></div>
              </div>
            ))}
          </div>
        </div>

        <p className="legacy-caption" aria-hidden="true">
          <span className="legacy-bar"><span style={{ transform: `scaleX(${stage / 3})` }} /></span>
          <span><strong>{caption?.title}</strong> {caption?.text}</span>
        </p>

        <dl className="legacy-proofs">
          {proofs.map((proof, i) => (
            <div key={proof.label} className={stage > 2 ? 'is-on' : undefined} style={{ transitionDelay: `${i * 120}ms` }}>
              <dt>{proof.label}</dt>
              <dd><span>{proof.before.text} →</span> <strong>{proof.after.text}</strong></dd>
            </div>
          ))}
        </dl>
      </figure>
    </div>
  );
}
