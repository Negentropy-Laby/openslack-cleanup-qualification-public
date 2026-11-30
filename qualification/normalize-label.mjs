/**
 * Normalize a label value.
 *
 * Non-string values normalize to an empty string. String values are trimmed
 * and have any run of internal whitespace collapsed to a single space.
 *
 * @param {unknown} value The value to normalize.
 * @returns {string} The normalized label.
 */
export function normalizeLabel(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim().replace(/\s+/g, ' ');
}
