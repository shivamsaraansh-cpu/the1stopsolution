import test from 'node:test';
import assert from 'node:assert/strict';
import { assertSameShape } from '../src/i18n/compare.ts';

const en = { a: 'x', list: ['1', '2'], deep: { b: 'y' }, fn: (n) => n };
const ok = { a: 'क', list: ['१', '२'], deep: { b: 'ख' }, fn: (n) => n };

test('same shape passes', () => assertSameShape(en, ok, 'hi'));

test('missing key', () => assert.throws(() => assertSameShape(en, { ...ok, deep: {} }, 'hi'), /hi: deep\.b/));

test('shorter list', () => assert.throws(() => assertSameShape(en, { ...ok, list: ['१'] }, 'hi'), /hi: list/));

test('empty text', () => assert.throws(() => assertSameShape(en, { ...ok, a: ' ' }, 'hi'), /hi: a/));

test('extra key', () => assert.throws(() => assertSameShape(en, { ...ok, z: 'x' }, 'hi'), /hi: z/));

test('every problem is listed at once', () =>
  assert.throws(() => assertSameShape(en, { ...ok, a: '', deep: {} }, 'hi'), (e) => /hi: a/.test(e.message) && /hi: deep\.b/.test(e.message)));

test('text before or after a price may be empty: word order differs between languages', () => {
  const from = { from: { before: 'from', after: '' } };
  assertSameShape(from, { from: { before: '', after: 'से शुरू' } }, 'hi');
  assert.throws(() => assertSameShape(from, { from: { before: '', after: '' } }, 'hi'), /hi: from/);
});
