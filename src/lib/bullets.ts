import type { Bullet } from '../data/cv';

/**
 * Splits a job's bullets into the ones shown up front and the rest. Flagged bullets are
 * featured, or the first ones if none is flagged; `rest` is everything else, in order.
 */
export function splitBullets(bullets: readonly Bullet[], limit: number): { featured: Bullet[]; rest: Bullet[] } {
  const flagged = bullets.filter((b) => b.highlight);
  const featured = (flagged.length > 0 ? flagged : bullets).slice(0, limit);
  return { featured, rest: bullets.filter((b) => !featured.includes(b)) };
}
