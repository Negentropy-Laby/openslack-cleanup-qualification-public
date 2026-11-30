import test from 'node:test';
import assert from 'node:assert/strict';

import { greetName } from './greet-name.mjs';

test('greetName returns the guest greeting for a non-string value', () => {
  assert.equal(greetName(42), 'Hello, guest!');
});

test('greetName returns the guest greeting for an empty string', () => {
  assert.equal(greetName(''), 'Hello, guest!');
});

test('greetName returns the guest greeting for whitespace', () => {
  assert.equal(greetName('   '), 'Hello, guest!');
});

test('greetName trims padded names', () => {
  assert.equal(greetName('  Ada  '), 'Hello, Ada!');
});
