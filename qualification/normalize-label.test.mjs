import test from 'node:test';
import assert from 'node:assert/strict';

import { normalizeLabel } from './normalize-label.mjs';

test('normalizeLabel returns an empty string for non-string values', () => {
  assert.equal(normalizeLabel(null), '');
  assert.equal(normalizeLabel(undefined), '');
  assert.equal(normalizeLabel(42), '');
  assert.equal(normalizeLabel({ label: 'value' }), '');
});

test('normalizeLabel returns an empty string for empty strings', () => {
  assert.equal(normalizeLabel(''), '');
  assert.equal(normalizeLabel('   '), '');
  assert.equal(normalizeLabel('\t\n'), '');
});

test('normalizeLabel trims and collapses internal whitespace', () => {
  assert.equal(normalizeLabel('  hello   world  '), 'hello world');
  assert.equal(normalizeLabel('hello\t\n world'), 'hello world');
});

test('normalizeLabel preserves ordinary strings', () => {
  assert.equal(normalizeLabel('hello world'), 'hello world');
  assert.equal(normalizeLabel('Already-normalized'), 'Already-normalized');
});
