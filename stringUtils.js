// ─── String Utilities ─────────────────────────────────────────────────────

/**
 * Capitalise the first letter of every word.
 * @param {string} str
 * @returns {string}
 */
function titleCase(str) {
  if (typeof str !== "string") throw new TypeError("Expected a string");
  return str
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Truncate a string to maxLength, appending "..." if truncated.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
function truncate(str, maxLength) {
  if (typeof str !== "string") throw new TypeError("Expected a string");
  if (maxLength < 0) throw new RangeError("maxLength must be >= 0");
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

/**
 * Return true if str is a palindrome (case-insensitive, ignores spaces).
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  if (typeof str !== "string") throw new TypeError("Expected a string");
  const cleaned = str.toLowerCase().replace(/\s/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

/**
 * Count how many times `char` appears in `str`.
 * @param {string} str
 * @param {string} char
 * @returns {number}
 */
function countChar(str, char) {
  if (typeof str !== "string" || typeof char !== "string") {
    throw new TypeError("Both arguments must be strings");
  }
  if (char.length !== 1) throw new RangeError("char must be a single character");
  return str.split(char).length - 1;
}

module.exports = { titleCase, truncate, isPalindrome, countChar };
