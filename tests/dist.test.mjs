// Checks on the built site. Run "npm run build" first: these read dist/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { TRANSLATED_PATHS } from '../src/i18n/config.ts';
import { langOfPath, localePath, switchPath } from '../src/i18n/paths.ts';

if (!existsSync('dist/index.html')) throw new Error('dist/ is missing: run "npm run build" first');

const SITE_URL = 'https://the1stopsolution.in';

const decode = (s) =>
  s.replace(/&#39;/g, "'").replace(/&(?:#34|quot);/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** Ownership check files from public/, which aren't pages of the site. */
const isVerificationFile = (f) => /^openai-business-profile-\w+\.html$/.test(f);

/** Every built page by its path: "/", "/contact", "/hi", "/hi/contact". */
const pages = new Map(
  readdirSync('dist', { recursive: true })
    .filter((f) => f.endsWith('.html') && !isVerificationFile(f))
    .map((f) => ['/' + f.replaceAll('\\', '/').replace(/\.html$/, '').replace(/^index$/, ''), readFileSync(`dist/${f}`, 'utf8')]),
);

/** English pages that also exist in Hindi, as [English path, Hindi path]. */
const PAIRS = TRANSLATED_PATHS.map((path) => [path, localePath(path, 'hi')]);

/** Every demo website, by its folder name in the demos repo: each has a picture here. */
const DEMOS = readdirSync('src/assets/demos').map((f) => f.replace(/\.webp$/, '')).sort();

/** Text nodes a visitor can read. */
const textNodes = (html) =>
  html
    .replace(/<(script|style)\b.*?<\/\1>/gs, '')
    .replace(/<!--.*?-->/gs, '')
    .split(/<[^>]*>/)
    .map((t) => decode(t).replace(/\s+/g, ' ').trim())
    .filter(Boolean);

/** Title is a text node; these are the other texts search engines and social apps show. */
const metaTexts = (html) => [...html.matchAll(/<meta (?:name="description"|property="og:(?:title|description)") content="([^"]*)"/g)].map((m) => decode(m[1]));

const attrs = (html, name) => [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, 'g'))].map((m) => decode(m[1]));

test('every English page keeps its file name', () => {
  const names = ['index', 'website-development', 'seo-services', 'google-ads-management', 'demos', 'contact', 'thank-you'];
  const englishOnly = ['international', 'privacy', 'terms', 'refund', 'disclaimer', '404'];
  assert.deepEqual([...names, ...englishOnly].filter((f) => !existsSync(`dist/${f}.html`)), []);
});

test('internal links lead to a built page and an existing section', () => {
  const broken = [];
  for (const [path, html] of pages) {
    for (const href of attrs(html, 'href').filter((h) => /^[/#]/.test(h))) {
      const [target, id] = href.split('#');
      const page = target === '' ? html : pages.get(target);
      const ok = page ? !id || attrs(page, 'id').includes(id) : existsSync(`dist${target}`) && /\.\w+$/.test(target);
      if (!ok) broken.push(`${path} → ${href}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('every page has a share picture in its own language', () => {
  for (const [path, html] of pages) {
    const image = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? '';
    assert.ok(image.startsWith(`${SITE_URL}/og/`) && image.endsWith(`-${langOfPath(path)}.jpg`), `${path}: ${image}`);
    assert.ok(existsSync(image.replace(SITE_URL, 'dist')), `${path}: ${image} is missing`);
  }
});

test('sitemap lists every indexable page once', () => {
  const listed = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
  const indexable = [...pages].filter(([, html]) => !/<meta name="robots" content="noindex"/.test(html)).map(([path]) => SITE_URL + path).sort();
  assert.deepEqual(listed, indexable);
});

/** Demos linked from a page's #demos section, after checking each link and its picture. */
function linkedDemos(path) {
  const section = pages.get(path)?.match(/<section id="demos".*?<\/section>/s)?.[0] ?? '';
  const links = [...section.matchAll(/<a [^>]*data-demo=[^>]*>/g)].map((m) => m[0]);
  const ids = links.map((a) => attrs(a, 'data-demo')[0]);
  assert.deepEqual(links.map((a) => attrs(a, 'href')[0]), ids.map((id) => `https://demos.the1stopsolution.in/${id}/`), path);
  for (const a of links) assert.match(a, /target="_blank" rel="noopener"/, path);
  const images = attrs(section, 'src');
  assert.equal(images.length, ids.length, path);
  images.forEach((src, i) => assert.ok(src.includes(`/${ids[i]}.`) && existsSync(`dist${src}`), `${path}: ${src}`));
  return ids;
}

const bothLanguages = (path) => [path, localePath(path, 'hi')];

test('the demos page lists every demo once', () => {
  for (const path of bothLanguages('/demos')) assert.deepEqual(linkedDemos(path).sort(), DEMOS, path);
});

test('home and website pages show three demos and link to the demos page', () => {
  for (const [path, demosPage] of ['/', '/website-development'].flatMap((p) => bothLanguages(p).map((q, i) => [q, bothLanguages('/demos')[i]]))) {
    assert.equal(new Set(linkedDemos(path)).size, 3, path);
    assert.match(pages.get(path).match(/<section id="demos".*?<\/section>/s)[0], new RegExp(`href="${demosPage}"`), path);
  }
});

/** Values the form's select would submit: the value attribute, or the text without one. */
function optionValues(html, selectId) {
  const select = html.match(new RegExp(`<select id="${selectId}"[^>]*>(.*?)</select>`, 's'))[1];
  return [...select.matchAll(/<option([^>]*)>([^<]*)<\/option>/g)].map(([, a, text]) => decode(a.match(/\svalue="([^"]*)"/)?.[1] ?? text.trim()));
}

test('every plan button matches a form option on its page', () => {
  const unmatched = [];
  for (const [path, html] of pages) {
    if (!html.includes('id="lead-form"')) continue;
    const options = optionValues(html, 'f-plan');
    for (const plan of attrs(html, 'data-plan')) if (!options.includes(plan)) unmatched.push(`${path}: ${plan}`);
  }
  assert.deepEqual(unmatched, []);
});

test('form options are saved in English on every page', () => {
  const english = optionValues(pages.get('/'), 'f-need');
  assert.equal(english[0], 'New website');
  for (const [path, html] of pages) {
    if (!html.includes('id="lead-form"')) continue;
    assert.deepEqual(optionValues(html, 'f-need'), english, path);
    if (path !== '/international') assert.deepEqual(optionValues(html, 'f-plan'), optionValues(pages.get('/'), 'f-plan'), path);
    // Without a value attribute the visible label would be submitted instead.
    const needs = html.match(/<select id="f-need".*?<\/select>/s)[0];
    assert.doesNotMatch(needs, /<option(?![^>]*\svalue=)/, `${path}: option without a value`);
  }
});

test('Hindi pages exist and are marked as Hindi', () => {
  for (const [, path] of PAIRS) {
    assert.ok(pages.has(path), `${path} is missing`);
    assert.match(pages.get(path), /<html lang="hi" dir="ltr">/, path);
  }
});

test('Hindi pages have the same numbers as English: prices, percentages, days, months', () => {
  // Every number with its repeats, in any order: the word order differs between languages.
  const numbers = (path) => ([...textNodes(pages.get(path)), ...metaTexts(pages.get(path))].join(' ').match(/[₹$]?\d[\d,]*%?/g) ?? []).map((n) => n.replace(/,+$/, '')).sort();
  for (const [en, hi] of PAIRS) assert.deepEqual(numbers(hi), numbers(en), hi);
});

/** Text a Hindi page may show without any Hindi in it: names, and the link to English. */
const NOT_TRANSLATED = [
  'The 1 Stop Solution', 'info@the1stopsolution.in', 'info@', 'the1stopsolution.in', // us
  '545k New Colony Para', 'Lucknow', 'Uttar Pradesh', 'India',
  'WhatsApp', 'LinkedIn', 'Instagram', 'Facebook', 'YouTube', 'Shopify', 'WooCommerce', 'SEO',
  'English',
];

/** True if a Hindi reader would meet English here. */
function isEnglish(text) {
  if (/[\u0900-\u097F]/.test(text)) return false;
  return /[A-Za-z]{2,}/.test(NOT_TRANSLATED.reduce((t, name) => t.replaceAll(name, ''), text));
}

test('no English left on Hindi pages', () => {
  const left = [];
  for (const [, path] of PAIRS) {
    const html = pages.get(path);
    const read = [...textNodes(html), ...metaTexts(html), ...['alt', 'aria-label', 'placeholder', 'title', 'data-whatsapp-label'].flatMap((a) => attrs(html, a))];
    for (const text of read) if (isEnglish(text)) left.push(`${path}: ${text}`);
  }
  assert.deepEqual([...new Set(left)], []);
});

test('no English in what the lead form says on Hindi pages', () => {
  const texts = (value) => (typeof value === 'string' ? [value] : Object.values(value).flatMap(texts));
  for (const [, path] of PAIRS) {
    const json = pages.get(path).match(/id="lead-form-text">(.*?)<\/script>/s)?.[1];
    if (json) assert.deepEqual(texts(JSON.parse(json)).filter(isEnglish), [], path);
  }
});

test('only Hindi pages load the Hindi font', () => {
  for (const [path, html] of pages) assert.equal(html.includes('Noto Sans Devanagari'), path === '/hi' || path.startsWith('/hi/'), path);
});

test('fonts come from this site, not from Google', () => {
  for (const [path, html] of pages) {
    assert.doesNotMatch(html, /fonts\.(googleapis|gstatic)\.com/, path);
    const files = [...html.matchAll(/url\("(\/[^"]+\.woff2)"\)/g)].map((m) => m[1]);
    assert.ok(files.length > 0, path);
    for (const file of files) assert.ok(existsSync(`dist${file}`), `${path}: ${file} is missing`);
  }
});

test('the business logo and image given to Google exist', () => {
  for (const [path, html] of pages) {
    const business = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])[0];
    for (const url of [business.logo, business.image]) assert.ok(existsSync(url.replace(SITE_URL, 'dist')), `${path}: ${url} is missing`);
  }
});

test('translated pages list all their versions for search engines', () => {
  const links = (html) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  const translated = new Set();
  for (const [en, hi] of PAIRS.filter(([p]) => p !== '/thank-you')) {
    const expected = [['en', SITE_URL + en], ['hi', SITE_URL + hi], ['x-default', SITE_URL + en]];
    for (const path of [en, hi]) {
      translated.add(path);
      assert.deepEqual(links(pages.get(path)), expected, path);
      assert.match(pages.get(path), new RegExp(`<link rel="canonical" href="${SITE_URL}${path}"`), path);
    }
  }
  for (const [path, html] of pages) if (!translated.has(path)) assert.deepEqual(links(html), [], path);
});

test('every page has one language switch, in the header and outside the mobile menu', () => {
  for (const [path, html] of pages) {
    assert.equal(html.match(/class="lang-switch"/g)?.length, 1, path);
    const header = html.match(/<header>.*?<\/header>/s)[0];
    const link = header.replace(/<nav class="mobile-menu".*?<\/nav>/s, '').match(/<a class="lang-switch"([^>]*)>([^<]*)<\/a>/);
    assert.ok(link, path);
    const to = langOfPath(path) === 'hi' ? 'en' : 'hi';
    assert.equal(link[2].trim(), to === 'hi' ? 'हिन्दी' : 'English', path);
    for (const name of ['lang', 'hreflang']) assert.deepEqual(attrs(link[1], name), [to], path);
    assert.deepEqual(attrs(link[1], 'href'), [switchPath(path, to)], path);
  }
});

test('the 404 page offers Hindi', () => {
  const main = pages.get('/404').match(/<main.*?<\/main>/s)[0];
  assert.match(main, /<a [^>]*href="\/hi"[^>]*lang="hi"[^>]*>[^<]*[\u0900-\u097F]/);
});
