# roman-numerals

Converts whole numbers from 1 to 3999 to Roman numerals and back. No dependencies.

```js
import { fromRoman, toRoman } from "@dontrialnamespace/roman-numerals";

toRoman(2026); // "MMXXVI"
fromRoman("mcmxciv"); // 1994
```

`fromRoman` takes either case and accepts only the standard form: `IIII`, `IC` and an empty string
throw a `RangeError`. A number outside 1 to 3999, or not whole, does too. A value of the wrong type
throws a `TypeError`.

Each version is linked to the commit it was published from, and is released only once another
account's check has confirmed that link (`commons-policy.yaml`).

MIT license.
