import test from 'node:test';
import assert from 'node:assert/strict';
import { captureAttribution, getAttribution } from '../src/scripts/attribution.ts';

/** Loads a page of the site as a visitor's browser would. */
function visit(path, referrer = '') {
  const url = new URL(path, 'https://the1stopsolution.in');
  globalThis.location = url;
  globalThis.document = { referrer };
  captureAttribution();
}

const FROM_DEMO = '/website-development?utm_source=demos&utm_medium=badge&utm_campaign=real-estate-farmland';

test.beforeEach(() => {
  const saved = new Map();
  globalThis.localStorage = {
    getItem: (k) => saved.get(k) ?? null,
    setItem: (k, v) => saved.set(k, v),
    removeItem: (k) => saved.delete(k),
  };
});

test('coming back from a demo keeps the ad that brought the visitor', () => {
  visit('/website-development?gclid=abc&utm_source=google');
  visit(FROM_DEMO, 'https://demos.the1stopsolution.in/');
  assert.equal(getAttribution().gclid, 'abc');
  assert.equal(getAttribution().utm_source, 'google');
});

test('coming back from a demo keeps a source without ad tags', () => {
  visit('/', 'https://www.google.com/');
  visit(FROM_DEMO, 'https://demos.the1stopsolution.in/');
  assert.equal(getAttribution().referrer, 'https://www.google.com/');
  assert.equal(getAttribution().utm_source, undefined);
});

test('a visitor who saw a demo first is recorded as coming from it', () => {
  visit(FROM_DEMO, 'https://demos.the1stopsolution.in/');
  assert.equal(getAttribution().utm_source, 'demos');
  assert.equal(getAttribution().utm_campaign, 'real-estate-farmland');
});

test('a new ad click replaces the stored source', () => {
  visit(FROM_DEMO);
  visit('/?gclid=new');
  assert.equal(getAttribution().gclid, 'new');
  assert.equal(getAttribution().utm_source, undefined);
});
