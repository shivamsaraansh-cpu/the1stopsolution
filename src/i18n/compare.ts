// Checks that a translation has everything English has: every text, and every list with the
// same number of items. index.ts runs it when the site is built, so a gap stops the deploy.
// No imports, so the tests can load it directly.

type Tree = Record<string, unknown>;

function kind(value: unknown): string {
  return Array.isArray(value) ? 'list' : typeof value;
}

/** Text around a price, { before, after }: one side is empty, depending on word order. */
function isAround(value: Tree): boolean {
  return typeof value.before === 'string' && typeof value.after === 'string';
}

function problems(reference: unknown, other: unknown, path: string): string[] {
  if (other === undefined) return [`${path}: missing`];
  if (kind(reference) !== kind(other)) return [`${path}: should be a ${kind(reference)}, is a ${kind(other)}`];
  if (typeof other === 'string') return other.trim() ? [] : [`${path}: empty`];
  if (Array.isArray(reference) && Array.isArray(other)) {
    if (reference.length !== other.length) return [`${path}: has ${other.length} items, English has ${reference.length}`];
    return reference.flatMap((item, i) => problems(item, other[i], `${path}.${i}`));
  }
  if (typeof reference !== 'object' || reference === null) return [];
  const a = reference as Tree;
  const b = other as Tree;
  if (isAround(a) && isAround(b)) return `${b.before}${b.after}`.trim() ? [] : [`${path}: empty`];
  const at = (key: string) => (path ? `${path}.${key}` : key);
  return [
    ...Object.keys(a).flatMap((key) => problems(a[key], b[key], at(key))),
    ...Object.keys(b).filter((key) => !(key in a)).map((key) => `${at(key)}: not in English`),
  ];
}

/** Throws an error listing every difference between English (`reference`) and `other`. */
export function assertSameShape(reference: unknown, other: unknown, lang: string): void {
  const found = problems(reference, other, '');
  if (found.length) throw new Error('Translation problems:\n' + found.map((p) => `${lang}: ${p}`).join('\n'));
}
