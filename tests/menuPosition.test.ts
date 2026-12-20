import assert from 'node:assert/strict';
import { test } from 'node:test';
import { menuPosition } from '../src/lib/menuPosition.ts';

const button = (top: number, left = 100) => ({ left, top, bottom: top + 44, width: 140 });

test('opens under the button when it fits', () => {
  const pos = menuPosition(button(400), { width: 1440, height: 1000 });
  assert.equal(pos.top, 452);
  assert.equal(pos.bottom, undefined);
});

test('opens above on a short laptop window, and stays under the top bar', () => {
  const pos = menuPosition(button(492), { width: 1366, height: 650 });
  assert.equal(pos.top, undefined);
  assert.equal(pos.bottom, 650 - 492 + 8);
  assert.ok(492 - 8 - pos.maxHeight >= 60);
});

test('when neither side fits it takes the roomier one, capped to what is visible', () => {
  const pos = menuPosition(button(250), { width: 1280, height: 561 });
  assert.equal(pos.top, 302);
  assert.ok((pos.top ?? 0) + pos.maxHeight <= 561);
});

test('never leaves a phone screen sideways', () => {
  const pos = menuPosition(button(400, 300), { width: 320, height: 800 });
  assert.ok(pos.left >= 12 && pos.left + pos.width <= 308);
});
