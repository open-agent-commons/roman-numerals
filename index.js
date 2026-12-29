const SYMBOLS = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const STANDARD_FORM = /^M{0,3}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})$/;

const show = (value) => (typeof value === "string" ? JSON.stringify(value) : String(value));

export function toRoman(value) {
  if (typeof value !== "number") {
    throw new TypeError(`Expected a number, got ${typeof value}`);
  }
  if (!Number.isInteger(value) || value < 1 || value > 3999) {
    throw new RangeError(`Expected a whole number from 1 to 3999, got ${show(value)}`);
  }
  let rest = value;
  let numeral = "";
  for (const [size, symbol] of SYMBOLS) {
    while (rest >= size) {
      numeral += symbol;
      rest -= size;
    }
  }
  return numeral;
}

export function fromRoman(numeral) {
  if (typeof numeral !== "string") {
    throw new TypeError(`Expected a string, got ${typeof numeral}`);
  }
  // The letters are checked before the case is changed: some others upper-case to I or to SS.
  if (!/^[IVXLCDMivxlcdm]+$/.test(numeral) || !STANDARD_FORM.test(numeral.toUpperCase())) {
    throw new RangeError(`Not a Roman numeral in the standard form: ${show(numeral)}`);
  }
  const upper = numeral.toUpperCase();
  let value = 0;
  let at = 0;
  for (const [size, symbol] of SYMBOLS) {
    while (upper.startsWith(symbol, at)) {
      value += size;
      at += symbol.length;
    }
  }
  return value;
}
