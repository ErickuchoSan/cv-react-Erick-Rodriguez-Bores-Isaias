/** What the hero shows at one point of its scroll track. */
export interface HeroFrame {
  /** How far apart the layers are: 0 is one block, 1 is fully separated. */
  gap: number;
  /** Layers already rebuilt, from the bottom up (0..4). */
  lit: number;
  /** Proofs already shown (0..3). */
  proofs: number;
  /** Caption of the current step (0..3). */
  step: number;
}

const LIT_AT = [0.28, 0.36, 0.44, 0.52];
const PROOFS_AT = [0.66, 0.75, 0.84];
const STEPS_AT = [0.08, 0.56, 0.66];
const GAP = { from: 0.06, to: 0.5 };

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const reached = (marks: readonly number[], p: number) => marks.filter((mark) => p >= mark).length;

/** Progress (0..1) through a tall track whose content is pinned to the viewport. */
export function trackProgress(top: number, height: number, viewport: number): number {
  const travel = height - viewport;
  return travel <= 0 ? 1 : clamp01(-top / travel);
}

export function heroFrame(p: number): HeroFrame {
  return {
    gap: easeInOut(clamp01((p - GAP.from) / (GAP.to - GAP.from))),
    lit: reached(LIT_AT, p),
    proofs: reached(PROOFS_AT, p),
    step: reached(STEPS_AT, p),
  };
}
