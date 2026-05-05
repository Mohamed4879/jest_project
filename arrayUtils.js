// ─── Array Utilities ──────────────────────────────────────────────────────

/**
 * Return the unique elements of an array, preserving order.
 * @param {Array} arr
 * @returns {Array}
 */
function unique(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  return [...new Set(arr)];
}

/**
 * Flatten a nested array one level deep.
 * @param {Array} arr
 * @returns {Array}
 */
function flattenOne(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  return arr.reduce(
    (acc, val) => acc.concat(Array.isArray(val) ? val : [val]),
    []
  );
}

/**
 * Group an array of objects by a given key.
 * @param {Object[]} arr
 * @param {string} key
 * @returns {Object}
 */
function groupBy(arr, key) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  return arr.reduce((groups, item) => {
    const group = item[key];
    if (group === undefined) throw new Error(`Key "${key}" not found in item`);
    groups[group] = groups[group] || [];
    groups[group].push(item);
    return groups;
  }, {});
}

/**
 * Return the sum of all numbers in an array.
 * @param {number[]} arr
 * @returns {number}
 */
function sum(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  if (arr.length === 0) return 0;
  return arr.reduce((acc, val) => {
    if (typeof val !== "number") throw new TypeError("Array must contain only numbers");
    return acc + val;
  }, 0);
}

module.exports = { unique, flattenOne, groupBy, sum };
