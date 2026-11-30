import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isBlankText } from './is-blank-text.mjs';

test('isBlankText returns true for the empty string', () => {
  assert.strictEqual(isBlankText(''), true);
});

test('isBlankText returns true for whitespace-only strings', () => {
  assert.strictEqual(isBlankText(' '), true);
  assert.strictEqual(isBlankText('\t\n\r\f\v'), true);
  assert.strictEqual(isBlankText('   \u00a0   '), true);
});

test('isBlankText returns false for nonempty text', () => {
  assert.strictEqual(isBlankText('hello'), false);
  assert.strictEqual(isBlankText('  hello  '), false);
});

test('isBlankText returns false for nonstrings', () => {
  assert.strictEqual(isBlankText(null), false);
  assert.strictEqual(isBlankText(undefined), false);
  assert.strictEqual(isBlankText(0), false);
  assert.strictEqual(isBlankText(42), false);
  assert.strictEqual(isBlankText(false), false);
  assert.strictEqual(isBlankText({}), false);
  assert.strictEqual(isBlankText([]), false);
});
