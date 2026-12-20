import assert from 'node:assert/strict';
import { test } from 'node:test';
import { heroFrame, trackProgress } from '../src/v3/heroMotion.ts';

const steps = Array.from({ length: 101 }, (_, i) => heroFrame(i / 100));

test('starts as one legacy block and ends rebuilt, with every proof', () => {
  assert.deepEqual(heroFrame(0), { gap: 0, lit: 0, proofs: 0, step: 0 });
  assert.deepEqual(heroFrame(1), { gap: 1, lit: 4, proofs: 3, step: 3 });
});

test('never goes back while the progress grows', () => {
  for (let i = 1; i < steps.length; i++) {
    for (const key of ['gap', 'lit', 'proofs', 'step'] as const) {
      assert.ok(steps[i]![key] >= steps[i - 1]![key], `${key} went back at ${i}%`);
    }
  }
});

test('passes through every layer and step, and shows no proof before the last layer', () => {
  assert.deepEqual([...new Set(steps.map((f) => f.lit))], [0, 1, 2, 3, 4]);
  assert.deepEqual([...new Set(steps.map((f) => f.step))], [0, 1, 2, 3]);
  assert.ok(steps.every((f) => f.proofs === 0 || f.lit === 4));
});

test('progress stays in 0..1 and is done when there is nothing to scroll', () => {
  assert.equal(trackProgress(300, 2000, 1000), 0);
  assert.equal(trackProgress(-500, 2000, 1000), 0.5);
  assert.equal(trackProgress(-5000, 2000, 1000), 1);
  assert.equal(trackProgress(0, 1000, 1000), 1);
});
