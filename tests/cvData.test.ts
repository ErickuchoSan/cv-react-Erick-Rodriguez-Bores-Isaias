import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COMPARISONS, HERO_LAYERS, HERO_PROOFS } from '../src/data/cv.ts';

/** "1,000+" → 1000, "~2 min" → 2 */
const numberIn = (text: string) => Number(text.replace(/,/g, '').match(/[\d.]+/)?.[0]);

test('the hero has one layer per rebuilt part and three proofs', () => {
  assert.equal(HERO_LAYERS.length, 4);
  assert.equal(HERO_PROOFS.length, 3);
});

test('the bars of a comparison are drawn from the same figures its text shows', () => {
  for (const { label, before, after } of Object.values(COMPARISONS)) {
    assert.equal(numberIn(before.text), before.value, `${label.es}: before`);
    assert.equal(numberIn(after.text), after.value, `${label.es}: after`);
  }
});

test('the SAST findings belong to the legacy system, never to the rebuilt portal in the hero', () => {
  assert.ok(!(HERO_PROOFS as readonly unknown[]).includes(COMPARISONS.sast));
  assert.match(COMPARISONS.sast.label.es, /legado/);
  assert.match(COMPARISONS.sast.label.en, /legacy/);
});
