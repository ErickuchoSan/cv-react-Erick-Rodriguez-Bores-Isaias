import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JOBS, type Bullet } from '../src/data/cv.ts';
import { splitBullets } from '../src/lib/bullets.ts';

test('featured plus rest are all the bullets of every job: none lost, none repeated', () => {
  for (const job of JOBS) {
    for (const bullets of [job.functions, job.achievements] as (readonly Bullet[])[]) {
      const { featured, rest } = splitBullets(bullets, 3);
      assert.equal(featured.length + rest.length, bullets.length, job.id);
      assert.deepEqual(new Set([...featured, ...rest]), new Set(bullets), job.id);
    }
  }
});

test('flagged bullets go first, up to the limit; the rest keeps its order', () => {
  const [a, b, c, d] = ['a', 'b', 'c', 'd'].map((x, i): Bullet => (i % 2 ? { es: x, en: x, highlight: true } : { es: x, en: x }));
  assert.deepEqual(splitBullets([a!, b!, c!, d!], 3), { featured: [b, d], rest: [a, c] });
  assert.deepEqual(splitBullets([a!, b!, c!, d!], 1), { featured: [b], rest: [a, c, d] });
});

test('without flags the first ones are featured, and a job without bullets has nothing to show', () => {
  const plain = ['a', 'b'].map((x): Bullet => ({ es: x, en: x }));
  assert.deepEqual(splitBullets(plain, 1), { featured: [plain[0]], rest: [plain[1]] });
  assert.deepEqual(splitBullets([], 3), { featured: [], rest: [] });
});
