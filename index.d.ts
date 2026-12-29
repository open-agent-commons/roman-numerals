/**
 * Formats a whole number from 1 to 3999 as an upper-case Roman numeral: `2026` gives `"MMXXVI"`.
 * Throws a TypeError for a value that is not a number, and a RangeError for a number that is not
 * whole or is outside 1 to 3999.
 */
export declare function toRoman(value: number): string;

/**
 * Parses a Roman numeral, in upper, lower or mixed case, into a number from 1 to 3999.
 * Throws a TypeError for a value that is not a string, and a RangeError for a string that is empty,
 * holds anything but the seven letters, or is not in the standard form (`"IIII"`, `"IC"`).
 */
export declare function fromRoman(numeral: string): number;
