import assert from "node:assert/strict";
import { test } from "node:test";
import { fromRoman, toRoman } from "../index.js";

const KNOWN = [
  [1, "I"],
  [4, "IV"],
  [9, "IX"],
  [14, "XIV"],
  [40, "XL"],
  [90, "XC"],
  [400, "CD"],
  [1994, "MCMXCIV"],
  [2026, "MMXXVI"],
  [3888, "MMMDCCCLXXXVIII"],
  [3999, "MMMCMXCIX"],
];

test("formats and parses known numerals", () => {
  for (const [value, numeral] of KNOWN) {
    assert.equal(toRoman(value), numeral);
    assert.equal(fromRoman(numeral), value);
  }
});

test("every number from 1 to 3999 has a numeral of its own that parses back to it", () => {
  const seen = new Set();
  for (let value = 1; value <= 3999; value++) {
    const numeral = toRoman(value);
    seen.add(numeral);
    assert.equal(fromRoman(numeral), value);
  }
  assert.equal(seen.size, 3999);
});

test("parses lower and mixed case", () => {
  assert.equal(fromRoman("mmxxvi"), 2026);
  assert.equal(fromRoman("McMxCiV"), 1994);
});

test("toRoman refuses a number out of range or not whole", () => {
  for (const value of [0, -1, 4000, 1.5, NaN, Infinity]) {
    assert.throws(() => toRoman(value), RangeError);
  }
  assert.throws(() => toRoman(4000), /from 1 to 3999, got 4000/);
});

test("fromRoman refuses what is not in the standard form", () => {
  for (const numeral of ["", "IIII", "VV", "IC", "IXI", "MMMM", "CMC", "ABC", " X", "X\n", "\u0131", "\u2160"]) {
    assert.throws(() => fromRoman(numeral), RangeError, JSON.stringify(numeral));
  }
  assert.throws(() => fromRoman("IIII"), /standard form: "IIII"/);
});

test("both refuse a value of another type", () => {
  assert.throws(() => toRoman("10"), TypeError);
  assert.throws(() => toRoman(10n), TypeError);
  assert.throws(() => fromRoman(10), TypeError);
  assert.throws(() => fromRoman(null), TypeError);
});
