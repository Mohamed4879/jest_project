// ─── Unit Tests: stringUtils & arrayUtils ─────────────────────────────────
const { titleCase, truncate, isPalindrome, countChar } = require("./stringUtils");
const { unique, flattenOne, groupBy, sum } = require("./arrayUtils");

// ════════════════════════════════════════════════════════════════════════════
//  STRING UTILS
// ════════════════════════════════════════════════════════════════════════════
describe("stringUtils", () => {
  describe("titleCase()", () => {
    test("capitalises every word", () => {
      expect(titleCase("hello world")).toBe("Hello World");
    });

    test("handles already-uppercase input", () => {
      expect(titleCase("HELLO WORLD")).toBe("Hello World");
    });

    test("trims leading/trailing whitespace", () => {
      expect(titleCase("  hello  ")).toBe("Hello");
    });

    test("empty string returns empty string", () => {
      expect(titleCase("")).toBe("");
    });

    test("throws TypeError for non-string", () => {
      expect(() => titleCase(42)).toThrow(TypeError);
    });
  });

  describe("truncate()", () => {
    test("does not truncate when within limit", () => {
      expect(truncate("hello", 10)).toBe("hello");
    });

    test("truncates and appends ellipsis", () => {
      expect(truncate("hello world", 5)).toBe("hello...");
    });

    test("exact-length string is not truncated", () => {
      expect(truncate("hello", 5)).toBe("hello");
    });

    test("maxLength of 0 produces '...'", () => {
      expect(truncate("hello", 0)).toBe("...");
    });

    test("throws RangeError for negative maxLength", () => {
      expect(() => truncate("hello", -1)).toThrow(RangeError);
    });

    test("throws TypeError for non-string", () => {
      expect(() => truncate(42, 5)).toThrow(TypeError);
    });
  });

  describe("isPalindrome()", () => {
    test("'racecar' is a palindrome", () => {
      expect(isPalindrome("racecar")).toBe(true);
    });

    test("case-insensitive check", () => {
      expect(isPalindrome("Racecar")).toBe(true);
    });

    test("ignores spaces", () => {
      expect(isPalindrome("a man a plan a canal panama")).toBe(true);
    });

    test("'hello' is not a palindrome", () => {
      expect(isPalindrome("hello")).toBe(false);
    });

    test("single character is a palindrome", () => {
      expect(isPalindrome("a")).toBe(true);
    });

    test("throws TypeError for non-string", () => {
      expect(() => isPalindrome(123)).toThrow(TypeError);
    });
  });

  describe("countChar()", () => {
    test("counts occurrences correctly", () => {
      expect(countChar("banana", "a")).toBe(3);
    });

    test("returns 0 when char not found", () => {
      expect(countChar("hello", "z")).toBe(0);
    });

    test("throws RangeError for multi-char second arg", () => {
      expect(() => countChar("hello", "he")).toThrow(RangeError);
    });

    test("throws TypeError for non-string first arg", () => {
      expect(() => countChar(123, "a")).toThrow(TypeError);
    });
  });
});

// ════════════════════════════════════════════════════════════════════════════
//  ARRAY UTILS
// ════════════════════════════════════════════════════════════════════════════
describe("arrayUtils", () => {
  describe("unique()", () => {
    test("removes duplicate primitives", () => {
      expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });

    test("preserves order", () => {
      expect(unique([3, 1, 2, 1, 3])).toEqual([3, 1, 2]);
    });

    test("returns empty array for empty input", () => {
      expect(unique([])).toEqual([]);
    });

    test("works with strings", () => {
      expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
    });

    test("throws TypeError for non-array", () => {
      expect(() => unique("abc")).toThrow(TypeError);
    });
  });

  describe("flattenOne()", () => {
    test("flattens one level deep", () => {
      expect(flattenOne([[1, 2], [3, 4]])).toEqual([1, 2, 3, 4]);
    });

    test("mixes nested and non-nested items", () => {
      expect(flattenOne([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
    });

    test("does not flatten more than one level", () => {
      expect(flattenOne([[1, [2]], 3])).toEqual([1, [2], 3]);
    });

    test("empty array returns empty array", () => {
      expect(flattenOne([])).toEqual([]);
    });

    test("throws TypeError for non-array", () => {
      expect(() => flattenOne(null)).toThrow(TypeError);
    });
  });

  describe("groupBy()", () => {
    const people = [
      { name: "Alice", dept: "Engineering" },
      { name: "Bob", dept: "Marketing" },
      { name: "Carol", dept: "Engineering" },
    ];

    test("groups items by the given key", () => {
      const result = groupBy(people, "dept");
      expect(result["Engineering"]).toHaveLength(2);
      expect(result["Marketing"]).toHaveLength(1);
    });

    test("throws when key does not exist on an item", () => {
      expect(() => groupBy(people, "nonexistent")).toThrow(/Key "nonexistent" not found/);
    });

    test("throws TypeError for non-array", () => {
      expect(() => groupBy({}, "key")).toThrow(TypeError);
    });
  });

  describe("sum()", () => {
    test("sums a list of numbers", () => {
      expect(sum([1, 2, 3, 4])).toBe(10);
    });

    test("returns 0 for empty array", () => {
      expect(sum([])).toBe(0);
    });

    test("handles negative numbers", () => {
      expect(sum([-1, -2, 3])).toBe(0);
    });

    test("throws TypeError when array contains non-numbers", () => {
      expect(() => sum([1, "two", 3])).toThrow(TypeError);
    });
  });
});
