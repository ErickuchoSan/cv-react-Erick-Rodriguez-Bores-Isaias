import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// ─── Shared scroll frame ─────────────────────────────────────────────────
// One passive listener, throttled to animation frames, fans out to every subscriber.
const scrollListeners = new Set<() => void>();
let scrollTicking = false;
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      scrollListeners.forEach((fn) => fn());
    });
  }, { passive: true });
}

export function onScrollFrame(fn: () => void): () => void {
  scrollListeners.add(fn);
  return () => { scrollListeners.delete(fn); };
}

// ─── Media queries ───────────────────────────────────────────────────────
/** Live media query: re-renders when it flips (resize, OS setting, input device). */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

// ─── In-view ─────────────────────────────────────────────────────────────
/** Reveal default: fire a bit before the element scrolls in. */
const REVEAL = { threshold: 0.01, rootMargin: '0px 0px 20% 0px' };

// One observer per option set, shared by every element that uses it.
const observers = new Map<string, IntersectionObserver>();
const callbacks = new WeakMap<Element, () => void>();

function observerFor(threshold: number, rootMargin: string): IntersectionObserver {
  const key = `${threshold}|${rootMargin}`;
  let io = observers.get(key);
  if (!io) {
    io = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        obs.unobserve(entry.target);
      }
    }, { threshold, rootMargin });
    observers.set(key, io);
  }
  return io;
}

// ─── Reveal queue ────────────────────────────────────────────────────────
// Reveals that come into view together (a menu jump, a tall screen) start one after another
// in document order — the order the shared observer reports them — while one that scrolls in
// alone starts at once. One queue per section: sections a menu jump scrolls past don't hold
// up the one it lands on. The wait is capped so a fast scroll never builds a backlog.
const MAX_WAIT = 700;
const queueEnds = new WeakMap<Element, number>();

function queueReveal(el: Element, slot: number): number {
  const group = el.closest('section') ?? document.body;
  const now = performance.now();
  const start = Math.min(Math.max(now, queueEnds.get(group) ?? 0), now + MAX_WAIT);
  queueEnds.set(group, start + slot);
  return Math.round(start - now);
}

/**
 * useInView for reveals: also returns how long to wait before starting, fixed the moment the
 * element comes into view. `slot` is how long it holds the queue (null: don't queue, wait 0).
 */
export function useReveal<T extends Element = HTMLElement>(slot: number | null, rootMargin = REVEAL.rootMargin) {
  const ref = useRef<T | null>(null);
  const [state, setState] = useState(() => ({ shown: typeof IntersectionObserver === 'undefined', wait: 0 }));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = observerFor(REVEAL.threshold, rootMargin);
    callbacks.set(el, () => setState({ shown: true, wait: slot === null ? 0 : queueReveal(el, slot) }));
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, [slot, rootMargin]);

  return [ref, state.shown, state.wait] as const;
}

/**
 * For a row with a bar that grows: it starts once that row is on screen, so the growth is seen.
 * With reduced motion the bar has its final size from the start.
 */
export function useGrow<T extends Element>() {
  const [ref, shown] = useReveal<T>(null, '0px 0px -10% 0px');
  const reduced = useReducedMotion();
  return [ref, shown || reduced] as const;
}
