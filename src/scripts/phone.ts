// Phone numbers typed into the lead form. No imports, so the tests can load it directly.

// "0" in scripts whose digits visitors may type. The other nine follow it. A language that
// has its own digits (e.g. Bengali, U+09E6) gets an entry here.
const ZEROS = [0x0966]; // Devanagari: ०१२३४५६७८९

/** "९८७६५" → "98765" */
function toLatinDigits(s: string): string {
  return [...s]
    .map((c) => {
      const zero = ZEROS.find((z) => c.codePointAt(0)! >= z && c.codePointAt(0)! <= z + 9);
      return zero === undefined ? c : String(c.codePointAt(0)! - zero);
    })
    .join('');
}

/**
 * "98765 43210", "+91 98765-43210", "098765...", "९८७६५ ४३२१०" → "+919876543210"; other countries need "+".
 * On the international form (`international`) a number without a country code is not
 * assumed to be Indian, so the visitor is asked for the code instead.
 */
export function normalizePhone(raw: string, international = false): string | null {
  const s = toLatinDigits(raw).replace(/[\s\-().]/g, '');
  if (!international && /^(?:\+?91|0)?[6-9]\d{9}$/.test(s)) return '+91' + s.slice(-10);
  if (/^\+\d{8,15}$/.test(s)) return s;
  if (/^00\d{8,15}$/.test(s)) return '+' + s.slice(2);
  return null;
}
