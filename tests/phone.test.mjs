import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePhone } from '../src/scripts/phone.ts';

const accepted = ['98765 43210', '+91 98765-43210', '09876543210', '९८७६५ ४३२१०', '+९१ ९८७६५४३२१०', '+91 ९८७६५ 43210'];
for (const raw of accepted) test(`accepts ${raw}`, () => assert.equal(normalizePhone(raw), '+919876543210'));

test('rejects a short number', () => assert.equal(normalizePhone('९८७६५'), null));

test('international needs a country code', () => {
  assert.equal(normalizePhone('9876543210', true), null);
  assert.equal(normalizePhone('+44 7700 900123', true), '+447700900123');
});
