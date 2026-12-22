import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isCoasting, keyDir, nextStop, stageAt, stageStops } from '../src/v3/heroMotion.ts';

const key = (k: string, more = {}) => ({ key: k, shiftKey: false, altKey: false, ctrlKey: false, metaKey: false, ...more });

test('side by side: three gestures go through the three animations, then the page scrolls', () => {
  const stops = stageStops(600, 900, false);
  let y = 0;
  const seen = [stageAt(y, stops)];
  for (let next = nextStop(y, 1, stops, 600); next !== null; next = nextStop(y, 1, stops, 600)) {
    y = next;
    seen.push(stageAt(y, stops));
  }
  assert.deepEqual(seen, [0, 1, 2, 3]);
  assert.equal(y, 600);
});

test('and the same three on the way back', () => {
  const stops = stageStops(600, 900, false);
  assert.deepEqual([600, 400, 200, 0].map((y) => nextStop(y, -1, stops, 600)), [400, 200, 0, null]);
});

test('one column: the first gesture brings the block in and opens it, two more finish it', () => {
  const stops = stageStops(600, 800, true);
  assert.equal(stageAt(-500, stops), 0);
  assert.equal(nextStop(-900, 1, stops, 600), null, 'not in view yet: the copy scrolls on its own');
  assert.equal(nextStop(-500, 1, stops, 600), 0);
  assert.equal(nextStop(-500, -1, stops, 600), null);
  assert.equal(stageAt(0, stops), 1);
  assert.equal(nextStop(0, 1, stops, 600), 300);
  assert.equal(nextStop(300, 1, stops, 600), 600);
  assert.equal(nextStop(600, 1, stops, 600), null);
  assert.equal(nextStop(0, -1, stops, 600), null, 'going up from the first stop belongs to the page');
});

test('outside the pinned stretch nothing is held, and a stop missed by a fraction of a pixel still counts', () => {
  const stops = stageStops(600, 900, false);
  assert.equal(nextStop(-40, 1, stops, 600), null);
  assert.equal(nextStop(640, -1, stops, 600), null);
  assert.equal(nextStop(600.4, -1, stops, 600), 400);
  assert.equal(nextStop(-0.4, 1, stops, 600), 200);
});

test('a page that stops between two stages (scrollbar, middle click) shows the nearest one', () => {
  const stops = stageStops(600, 900, false);
  assert.deepEqual([99, 101, 299, 301, 501, 5000].map((y) => stageAt(y, stops)), [0, 1, 1, 2, 3, 3]);
});

test('trackpad inertia is ignored, also when rounding makes it wobble; a wheel notch or a new push is not', () => {
  assert.equal(isCoasting(12, 14, 16), true);
  assert.deepEqual([3, 2, 3, 2, 1, 2, 1].map((d) => isCoasting(d, 1, 16)), Array(7).fill(true));
  assert.equal(isCoasting(-12, -14, 16), true);
  assert.equal(isCoasting(100, 100, 60), false, 'wheel notches in a row');
  assert.equal(isCoasting(30, 12, 16), false, 'a new push grows');
  assert.equal(isCoasting(12, 14, 300), false, 'after a pause');
  assert.equal(isCoasting(-12, 14, 16), false, 'the other way');
});

test('scroll keys move a stage, except on a control or with a modifier', () => {
  assert.deepEqual(['ArrowDown', 'PageDown', ' ', 'ArrowUp', 'PageUp', 'End', 'a'].map((k) => keyDir(key(k), false)), [1, 1, 1, -1, -1, 0, 0]);
  assert.equal(keyDir(key(' ', { shiftKey: true }), false), -1);
  assert.equal(keyDir(key(' '), true), 0);
  assert.equal(keyDir(key('ArrowUp', { metaKey: true }), false), 0);
});
