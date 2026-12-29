import test from 'node:test';
import assert from 'node:assert/strict';
import { basePath, langOfPath, localePath, switchPath } from '../src/i18n/paths.ts';

const cases = [
  ['/', '/hi'],
  ['/#pricing', '/hi#pricing'],
  ['/#top', '/hi#top'],
  ['/contact', '/hi/contact'],
  ['/seo-services#faq', '/hi/seo-services#faq'],
  // English only: the link stays as it is
  ['/privacy', '/privacy'],
  ['/international', '/international'],
  // Not a page of ours, or a section of the same page
  ['#contact', '#contact'],
  ['tel:+919267010800', 'tel:+919267010800'],
  ['https://wa.me/1', 'https://wa.me/1'],
];

test('localePath: Hindi', () => cases.forEach(([from, to]) => assert.equal(localePath(from, 'hi'), to)));

test('localePath: English is unchanged', () => cases.forEach(([from]) => assert.equal(localePath(from, 'en'), from)));

test('langOfPath', () => {
  assert.equal(langOfPath('/hi'), 'hi');
  assert.equal(langOfPath('/hi/contact'), 'hi');
  assert.equal(langOfPath('/'), 'en');
  assert.equal(langOfPath('/hiring'), 'en');
});

test('basePath', () => {
  assert.equal(basePath('/hi'), '/');
  assert.equal(basePath('/hi/contact'), '/contact');
  assert.equal(basePath('/contact'), '/contact');
});

test('switchPath', () => {
  assert.equal(switchPath('/seo-services', 'hi'), '/hi/seo-services');
  assert.equal(switchPath('/hi/seo-services', 'en'), '/seo-services');
  assert.equal(switchPath('/hi', 'en'), '/');
  assert.equal(switchPath('/privacy', 'hi'), '/hi');
  assert.equal(switchPath('/404', 'hi'), '/hi');
});
