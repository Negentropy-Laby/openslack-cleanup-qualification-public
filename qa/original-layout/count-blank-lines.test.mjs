import test from "node:test";
import assert from "node:assert/strict";

import { countBlankLines } from "./count-blank-lines.mjs";

test("counts zero blank lines for an empty string", () => {
  assert.equal(countBlankLines(""), 0);
});

test("counts zero blank lines when every line has content", () => {
  assert.equal(countBlankLines("alpha\nbeta\ngamma"), 0);
});

test("counts whitespace-only lines", () => {
  assert.equal(countBlankLines("   \n\t\n  \t "), 3);
});

test("counts blank lines mixed with content", () => {
  assert.equal(countBlankLines("first\n\nsecond\n   \n\t\nthird"), 3);
});
