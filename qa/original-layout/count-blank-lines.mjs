/**
 * Count the number of blank lines in a string.
 *
 * A blank line contains only whitespace; this includes the empty line
 * produced by two consecutive line feeds. A completely empty string counts
 * as zero blank lines.
 *
 * @param {string} text Input text.
 * @returns {number} Number of blank lines.
 */
export function countBlankLines(text) {
  if (typeof text !== "string") {
    throw new TypeError("countBlankLines expects a string");
  }

  if (text === "") {
    return 0;
  }

  return text.split("\n").filter((line) => line.trim() === "").length;
}
