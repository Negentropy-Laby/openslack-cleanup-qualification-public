/**
 * Determines whether a value is blank text: a string that is empty or
 * contains only whitespace.
 *
 * Non-string values are never considered blank text.
 *
 * @param {unknown} value Value to inspect.
 * @returns {boolean} True when value is a blank string, false otherwise.
 */
export function isBlankText(value) {
  return typeof value === 'string' && value.trim() === '';
}
