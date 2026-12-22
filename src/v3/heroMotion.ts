/** Which way a gesture moves the page: -1 up, 1 down, 0 not a scroll gesture. */
export type Dir = -1 | 0 | 1;

/** The drawing's states: 0 the legacy block, 1 taken apart, 2 rebuilt, 3 with its proofs. */
const LAST_STAGE = 3;

/**
 * Scroll offsets, from the point where the drawing gets pinned, at which each stage rests.
 * In one column the drawing comes from below, `approach` px before it is pinned, and its first
 * animation plays on the way in.
 */
export function stageStops(travel: number, approach: number, oneColumn: boolean): number[] {
  return oneColumn
    ? [-approach, 0, travel / 2, travel]
    : Array.from({ length: LAST_STAGE + 1 }, (_, i) => (travel * i) / LAST_STAGE);
}

/** The stage whose stop is nearest. */
export function stageAt(y: number, stops: readonly number[]): number {
  return stops.filter((stop, i) => i > 0 && y >= (stop + stops[i - 1]!) / 2).length;
}

/** Where a gesture takes the page while the drawing is in reach; null leaves the gesture to the browser. */
export function nextStop(y: number, dir: Dir, stops: readonly number[], travel: number): number | null {
  // Browsers round scroll offsets, so the ends get a pixel of slack.
  if (!dir || y < stops[0]! - 1 || y > travel + 1) return null;
  if (y < -1) return dir > 0 ? 0 : null;
  const target = stops[stageAt(y, stops) + dir];
  return target === undefined || target < 0 ? null : target;
}

/**
 * Trackpad inertia: small deltas in a row that stay close to the smallest one so far (`floor`). They
 * are rounded, so the tail goes 3, 2, 3. A new push leaves the floor behind; wheel notches are bigger.
 */
export function isCoasting(delta: number, floor: number, gapMs: number): boolean {
  return gapMs < 100 && delta * floor > 0 && Math.abs(delta) < 40 && Math.abs(delta) <= Math.abs(floor) * 1.5 + 4;
}

/** `onControl`: the key was pressed on a control, which has its own use for it. */
export function keyDir(
  e: { key: string; shiftKey: boolean; altKey: boolean; ctrlKey: boolean; metaKey: boolean },
  onControl: boolean,
): Dir {
  if (onControl || e.altKey || e.ctrlKey || e.metaKey) return 0;
  if (e.key === ' ') return e.shiftKey ? -1 : 1;
  if (e.key === 'ArrowDown' || e.key === 'PageDown') return 1;
  if (e.key === 'ArrowUp' || e.key === 'PageUp') return -1;
  return 0;
}
