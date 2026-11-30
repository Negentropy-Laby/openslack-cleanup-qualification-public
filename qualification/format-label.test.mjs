import assert from 'node:assert/strict';
import test from 'node:test';

import { formatLabel } from './format-label.mjs';

test('returns "untitled" for a number', () => {
  assert.equal(formatLabel(42), 'untitled');
});

test('returns "untitled" for an empty string', () => {
  assert.equal(formatLabel(''), 'untitled');
});

test('returns "untitled" for a whitespace-only string', () => {
  assert.equal(formatLabel(' \t\n\r '), 'untitled');
});

test('trims padded text', () => {
  assert.equal(formatLabel('  padded text  '), 'padded text');
});

test('lowercases and collapses repeated whitespace', () => {
  assert.equal(
    formatLabel('  MiXeD\tCase\nWith   Repeated  Spaces  '),
    'mixed case with repeated spaces',
  );
});
