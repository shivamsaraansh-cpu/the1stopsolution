# Multi-language Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve the six enquiry pages in Hindi under `/hi`, from the same pages and components as English, in a structure that takes more languages later.

**Architecture:** All visible text moves into typed text files, `src/i18n/<lang>/`. Components work out the language from the page URL and look text up by key. Translated pages are single files under `src/pages/[...lang]/` that build once per language. English is moved first and proven unchanged; Hindi is added after.

**Tech Stack:** Astro 7 (static), TypeScript, Node's built-in test runner. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-28-multi-language-design.md`

## Global Constraints

- **No git writes:** no commits, staging, pushes or branches (CLAUDE.md). Each task ends with a checkpoint instead: all checks pass, changes left uncommitted.
- Every existing English URL keeps its file name in `dist/`. English wording doesn't change.
- Saved lead values (`need`, `plan`) are the exact English strings used today, in every language.
- Prices in text come from `PRICES` through `inr()`. Never typed.
- Hindi: everyday spoken Hindi in Devanagari, "आप", short sentences. Same claims, prices and terms as the English.
- `/hi` has no trailing slash. Sections are `/hi#pricing`, never `/hi/#pricing`.
- No redirect by browser language or location.
- Colours come from the CSS variables in `global.css`.
- "All checks" means `npm run check && npm run build && npm test`.

## Review Focus

1. **Phone typed in Hindi digits**, alone or mixed with `+91` and spaces: accepted and saved as `+91…`. Test in Task 4.
2. **Internal links on Hindi pages** that lead nowhere, including `#section` links: every one resolves to a built page and an existing id. Test in Task 3, covers Hindi from Task 5.
3. **Plan button that doesn't match a form option:** the package would silently not be selected. Every `data-plan` equals an option value on the same page. Test in Task 4.
4. **A price or term that differs in Hindi:** each Hindi page shows the same set of ₹ amounts and percentages as its English page. Test in Task 5.
5. **Text written directly in a component**, so it stays English on Hindi pages. Test in Task 5 lists any English sentence left in Hindi HTML, including `alt`, `aria-label`, `placeholder` and meta tags.

## File Structure

| File | Responsibility |
|---|---|
| `src/i18n/config.ts` | Languages and which pages are translated. No imports. |
| `src/i18n/paths.ts` | URL rules per language. Imports only `./config.ts`. |
| `src/i18n/compare.ts` | Compares a language with English. No imports. |
| `src/i18n/index.ts` | What pages and components import: `i18n()`, `langPaths`, the loaded languages. |
| `src/i18n/en/{ui,sections,plans,faqs,pages,index}.ts` | English text. `ui`: header, footer, form, banner, quick contact, hero defaults. `sections`: shared page sections, services, process, team. `pages`: text of one page only, including its title and description. |
| `src/i18n/hi/…` | The same files in Hindi. |
| `src/scripts/phone.ts` | `normalizePhone`, moved out of `lead-form.ts` so it can be tested. |
| `src/pages/[...lang]/*.astro` | The six translated pages, moved from `src/pages/`. |
| `tests/*.test.mjs` | `paths`, `compare`, `phone` (plain logic) and `dist` (reads the built HTML). |

`config.ts`, `paths.ts`, `compare.ts` and `phone.ts` import each other with the `.ts` extension and import nothing from `src/data/`, because Node loads them directly in tests.

---

### Task 1: Language rules and test setup

**Files:** Create `src/i18n/config.ts`, `src/i18n/paths.ts`, `src/i18n/compare.ts`, `tests/paths.test.mjs`, `tests/compare.test.mjs`. Modify `package.json`.

**Interfaces, produced:**

```ts
// config.ts
export const LANGS = ['en', 'hi'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const LANG_INFO: Record<Lang, { name: string; dir: 'ltr' | 'rtl'; fontUrl?: string }>; // names: "English", "हिन्दी"
export const TRANSLATED_PATHS = ['/', '/website-development', '/seo-services', '/google-ads-management', '/contact', '/thank-you'];
// paths.ts — all take and return paths without ".html"
export function langOfPath(path: string): Lang;
export function basePath(path: string): string;                 // the English path
export function localePath(path: string, lang: Lang): string;   // for hrefs, may include #section
export function switchPath(path: string, to: Lang): string;     // same page in another language, else that language's home
// compare.ts — throws an Error listing every problem as "<lang>: <key.path>: <problem>"
export function assertSameShape(reference: unknown, other: unknown, lang: string): void;
```

- [ ] **Step 1: Save the baseline.** Run `npm run build`, then copy `dist/` to `<session scratchpad>/baseline-dist`. Tasks 2 to 4 compare against it.
- [ ] **Step 2: Add** `"test": "node --test \"tests/*.test.mjs\""` to `package.json` scripts.
- [ ] **Step 3: Write the failing tests.**

```js
// paths.test.mjs
const cases = [
  ['/', '/hi'], ['/#pricing', '/hi#pricing'], ['/#top', '/hi#top'],
  ['/contact', '/hi/contact'], ['/seo-services#faq', '/hi/seo-services#faq'],
  ['/privacy', '/privacy'], ['/international', '/international'],      // English only
  ['#contact', '#contact'], ['tel:+919267010800', 'tel:+919267010800'], ['https://wa.me/1', 'https://wa.me/1'],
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
// compare.test.mjs
const en = { a: 'x', list: ['1', '2'], deep: { b: 'y' }, fn: (n) => n };
const ok = { a: 'क', list: ['१', '२'], deep: { b: 'ख' }, fn: (n) => n };
test('same shape passes', () => assertSameShape(en, ok, 'hi'));
test('missing key', () => assert.throws(() => assertSameShape(en, { ...ok, deep: {} }, 'hi'), /hi: deep\.b/));
test('shorter list', () => assert.throws(() => assertSameShape(en, { ...ok, list: ['१'] }, 'hi'), /hi: list/));
test('empty text', () => assert.throws(() => assertSameShape(en, { ...ok, a: ' ' }, 'hi'), /hi: a/));
test('extra key', () => assert.throws(() => assertSameShape(en, { ...ok, z: 'x' }, 'hi'), /hi: z/));
```

- [ ] **Step 4: Run** `npm test`. Expected: FAIL, modules not found.
- [ ] **Step 5: Implement** the three files to the signatures above. Hindi `fontUrl`: `https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap`.
- [ ] **Step 6: Checkpoint.** All checks pass.

---

### Task 2: Move shared English text out of the components

**Files:** Create `src/i18n/index.ts`, `src/i18n/en/{ui,sections,plans,faqs,index}.ts`. Modify every component in `src/components/` with visible text except `IntlPricing.astro`, plus `src/data/{plans,faqs,services,process,team,site}.ts`, `src/layouts/Base.astro`, and the pages that call the changed helpers.

**Interfaces:**
- Consumes: Task 1.
- Produces:

```ts
// en/index.ts
export const en = { ui, sections, plans, faqs };   // `pages` joins in Task 3
export type Messages = typeof en;
// index.ts
export const MESSAGES: Partial<Record<Lang, Messages>> = { en };   // hi joins in Task 5
export function i18n(url: URL): { lang: Lang; t: Messages; href: (path: string) => string };
// changed helpers in src/data/
faqsById(ids: FaqId[], t: Messages): Faq[];
serviceCrumbs(id: Service['id'], url: URL): Crumb[];
homeCrumb(url: URL): Crumb;                        // replaces HOME_CRUMB
```

Decisions:
- Every component starts with `const { t, href } = i18n(Astro.url)`. The language is never passed as a prop. Every internal `href` goes through `href()`.
- `src/data/` keeps what isn't language: `PRICES`; per plan `id, price, from, ctaStyle, formValue, featured`; plan order; FAQ order; per service `id, icon, href, need`; team `id` and `photo`; the `NAV` hrefs and `local` flags with an `id` in place of `label`; `NEEDS`.
- Text is keyed by the same ids: `t.plans.website.ticks`, `t.faqs.payments.q`, `t.sections.services.build.name`, `t.sections.team.tarun.bio`, `t.ui.nav.pricing`, `t.ui.needs['New website']`. Plans use a shared `PlanText` type with optional `suffix, plus, badge, credit`.
- `src/i18n/` may import `src/data/`. `src/data/` may import only **types** from `src/i18n/`, or `i18n()` inside a function body, to avoid an import cycle.
- Text containing markup has a key ending in `Html` and is rendered with `set:html`. Everything else is plain text.
- `t.ui.hours` is the visible opening hours. `SITE.hours.days/opens/closes` stay for JSON-LD.
- Footer legal links use `t.ui.legal[slug]`. The legal pages themselves keep using `LEGAL`.
- `/international` keeps its own text. It uses the shared components in English.

- [ ] **Step 1: Write the comparison script** in the session scratchpad, not the repo: `compare-dist.mjs <baseline> <dist>`. For every `.html` and `sitemap.xml` it decodes `&#39; &#34; &quot; &amp;`, replaces `/_astro/<name>.<hash>.` with `/_astro/<name>.`, collapses whitespace and removes it between tags, then prints the first difference per file and any file present on one side only. Exit 1 on any difference.
- [ ] **Step 2: Prove it works.** Comparing the baseline with itself gives no differences. Change one word in a copy and it is reported.
- [ ] **Step 3: Move the text**, one component at a time, building and comparing after each group (`ui`, `sections`, `plans`, `faqs`).
- [ ] **Step 4: Compare.** Run `npm run build` and the script. Expected: no differences in any file.
- [ ] **Step 5: Checkpoint.** All checks pass.

---

### Task 3: One page file for all languages

**Files:** Move `index`, `website-development`, `seo-services`, `google-ads-management`, `contact`, `thank-you` (`.astro`) from `src/pages/` to `src/pages/[...lang]/`. Create `src/i18n/en/pages.ts`, `tests/dist.test.mjs`. Modify `src/i18n/index.ts`, `src/i18n/en/index.ts`, `src/pages/sitemap.xml.ts`, `src/data/services.ts`.

**Interfaces:**
- Consumes: Task 2.
- Produces: `langPaths(): { params: { lang: string | undefined } }[]` in `src/i18n/index.ts`, one entry per key of `MESSAGES`, with `undefined` for English. Text at `t.pages.{home,build,found,leads,contact,thanks}`; headlines are `titleHtml`.

- [ ] **Step 1: Write the failing test** `tests/dist.test.mjs`. It reads `dist/` and stops with "run npm run build first" if it is missing.

```js
test('every English page keeps its file name', () => {
  for (const f of ['index','website-development','seo-services','google-ads-management','contact','thank-you',
    'international','privacy','terms','refund','disclaimer','404']) assert.ok(existsSync(`dist/${f}.html`), f);
});
test('internal links lead to a built page and an existing section', () => {
  // for each page, each href starting "/" or "#": "/" → index.html, "/x" → x.html, or the file itself for assets;
  // any "#id" must exist as id="id" in the target page. Collect all failures and assert.deepEqual(failures, []).
});
test('sitemap lists every indexable page once', () => {
  // the expected set is every dist/**/*.html without a robots noindex meta tag
});
```

- [ ] **Step 2: Run** `npm run build && npm test`. These pass on today's pages. To see each one fail, point one link at `/nope`, one at `/#nope`, and remove one sitemap entry. Undo each.
- [ ] **Step 3: Move the pages.** Each exports `export const getStaticPaths = langPaths;`. Page-only text, title and description go to `en/pages.ts`.
- [ ] **Step 4: Sitemap.** List `./*.astro` minus `EXCLUDE`, plus `TRANSLATED_PATHS` minus `/thank-you` for each loaded language. Keep the current sort order.
- [ ] **Step 5: Service JSON-LD.** `serviceSchema` takes the page `url: URL` and builds its `url` with `localePath`. The contact page's `ContactPage` URL does the same.
- [ ] **Step 6: Compare** with the baseline. Expected: no differences.
- [ ] **Step 7: Checkpoint.** All checks pass.

---

### Task 4: Lead form ready for any language

**Files:** Create `src/scripts/phone.ts`, `tests/phone.test.mjs`. Modify `src/components/Contact.astro`, `src/scripts/lead-form.ts`, `src/pages/[...lang]/thank-you.astro`, `src/i18n/en/ui.ts`, `integrations/google-sheets/lead-capture.gs`, `integrations/google-sheets/README.md`, `src/pages/privacy.astro`, `tests/dist.test.mjs`.

**Interfaces:**
- Consumes: Tasks 2 and 3.
- Produces: `normalizePhone(raw: string, international?: boolean): string | null` in `phone.ts`. `t.ui.form.script`: `{ nameRequired, phoneRequired, phoneInvalid, phoneInvalidIntl, emailInvalid, sending, failed, message: { from, name, phone, email, business, needs, package, details } }`. Lead payload gains `language: 'en' | 'hi'`.

- [ ] **Step 1: Write the failing tests.**

```js
// phone.test.mjs
const same = '+919876543210';
for (const raw of ['98765 43210', '+91 98765-43210', '09876543210', '९८७६५ ४३२१०', '+९१ ९८७६५४३२१०', '+91 ९८७६५ 43210'])
  test(`accepts ${raw}`, () => assert.equal(normalizePhone(raw), same));
test('rejects a short number', () => assert.equal(normalizePhone('९८७६५'), null));
test('international needs a country code', () => {
  assert.equal(normalizePhone('9876543210', true), null);
  assert.equal(normalizePhone('+44 7700 900123', true), '+447700900123');
});
// dist.test.mjs
test('every plan button matches a form option on its page', () => {
  // for each page with #lead-form: every data-plan value is the value of an <option> in #f-plan
  // (an option without a value attribute counts by its text, as on /international)
});
```

- [ ] **Step 2: Run** `npm test`. Expected: the phone tests FAIL.
- [ ] **Step 3: `phone.ts`.** Move the function, converting U+0966–U+096F to 0–9 first. Keep the zero digit of each script in a list so later languages add one entry.
- [ ] **Step 4: `Contact.astro`.** Options become `<option value={englishValue}>{label}</option>` with labels from `t.ui.needs` and `t.plans[id].formLabel` (new key; in English identical to `formValue`). International options are unchanged. Add `data-thanks={href('/thank-you')}` to the form, and the script text as `<script type="application/json" id="lead-form-text">` with `<` escaped as `\u003c`.
- [ ] **Step 5: `lead-form.ts`.** Read all visible text from `#lead-form-text`. The WhatsApp message uses those labels and each select's **visible option text**, skipping an empty package. The payload and the thank-you handoff use the option **values**. Redirect to `data-thanks`. Add `language: document.documentElement.lang`.
- [ ] **Step 6: Thank-you page.** "Open WhatsApp", which its script sets, comes from a data attribute rendered from `t`.
- [ ] **Step 7: Apps Script.** Add `['Language', 'language', 10]` as the **last** entry of `COLUMNS`, and `data.language ? 'Language: ' + clean_(data.language, 10) : null` to the email after `Details`. In the README, add the column to the table and these go-live steps: check nothing is to the right of `Site`; type `Language` as the next header; paste the script; publish as a **new version** of the existing deployment.
- [ ] **Step 8: Privacy policy.** "Enquiry Source" also says we record the language of the page the enquiry was sent from.
- [ ] **Step 9: Compare** with the baseline. The only differences are option `value` attributes, `data-thanks`, the JSON block, the thank-you data attribute, script file contents and the privacy sentence.
- [ ] **Step 10: Send test leads.** Run a small local server in the scratchpad that logs POST bodies, build with `PUBLIC_LEAD_ENDPOINT` set to it, and submit `/` with each button. `need`, `plan` and the WhatsApp text match today's wording, and `language` is `en`. Never submit to the live endpoint.
- [ ] **Step 11: Checkpoint.** All checks pass, after a rebuild without `PUBLIC_LEAD_ENDPOINT`.

---

### Task 5: Hindi pages

**Files:** Create `src/i18n/hi/{ui,sections,plans,faqs,pages,index}.ts`. Modify `src/i18n/index.ts`, `src/layouts/Base.astro`, `src/styles/global.css`, `tests/dist.test.mjs`.

**Interfaces:**
- Consumes: Tasks 1 to 4.
- Produces: `hi: Messages`. `MESSAGES` becomes `Record<Lang, Messages>`, and `index.ts` runs `assertSameShape(en, MESSAGES[lang], lang)` for every other language when loaded, so a gap fails the build.

- [ ] **Step 1: Write the failing tests** in `dist.test.mjs`, for each page in `TRANSLATED_PATHS`.

```js
test('Hindi pages exist and are marked as Hindi', () => { /* dist/hi.html, dist/hi/<page>.html, <html lang="hi" dir="ltr"> */ });
test('Hindi pages show the same amounts as English', () => {
  // the set of /₹[\d,]+/ and of /\d+%/ matches in visible text is equal for each English/Hindi pair
});
test('no English sentences left on Hindi pages', () => {
  // text nodes, title, meta description, og:title, og:description, alt, aria-label, placeholder:
  // fail on any with 3+ Latin words and no Devanagari, except the ALLOWED list
  // (business name, street address, email, domain, payload values in attributes, JSON-LD, scripts)
});
test('English pages do not load the Hindi font', () => { /* no "Noto+Sans+Devanagari" in English files */ });
```

- [ ] **Step 2: Run** `npm run build && npm test`. Expected: FAIL, `dist/hi.html` missing.
- [ ] **Step 3: Write the Hindi text**, file by file, with the word list below. `needs` and `formLabel` are Hindi labels; keys stay English. Links to English-only pages end with "(अंग्रेज़ी में)": the four legal links, international pricing, the form note and the cookie policy.

| English | Hindi | English | Hindi |
|---|---|---|---|
| Services | सेवाएँ | Pricing | कीमतें |
| How we work | काम का तरीका | Team | टीम |
| FAQ | सवाल-जवाब | Contact | संपर्क |
| Free consultation | मुफ़्त सलाह | Enquiry | पूछताछ |
| Lead (in reports) | लीड | Written quote | लिखित कोटेशन |
| One-time | एक बार | Per month | हर महीने |
| from (price) | से शुरू (after the amount) | Ad budget | विज्ञापन का बजट |
| Care plan | केयर प्लान | Milestone | चरण |
| Send on WhatsApp | WhatsApp पर भेजें | Send enquiry | पूछताछ भेजें |
| Website, app, online store | वेबसाइट, ऐप, ऑनलाइन स्टोर | SEO, Google, WhatsApp, GST | unchanged |

- [ ] **Step 4: Price word order.** "from" comes before the amount in English and after it in Hindi. Use `t.ui.priceFrom: { before: string; after: string }` in `PlanCard` and `CostBreakdown`. The unused side is an empty string; `assertSameShape` allows empty text only under a key named `before` or `after`. Add that case to `compare.test.mjs`.
- [ ] **Step 5: `Base.astro`.** Set `lang` and `dir` from `LANG_INFO`, and load `fontUrl` when there is one.
- [ ] **Step 6: CSS** under `html:lang(hi)`: body font `'Plus Jakarta Sans','Noto Sans Devanagari',system-ui,sans-serif`; `letter-spacing:0` wherever a rule sets it; heading `line-height:1.35`; enough block padding on `.hero h1 em` that the gradient doesn't cut off marks above and below letters.
- [ ] **Step 7: Prove the build guard.** Delete one Hindi bullet: `npm run build` fails and names the key. Restore it. Do the same with one whole text.
- [ ] **Step 8: Compare English** with the output from the end of Task 4. Expected: only `dir="ltr"` on `<html>`.
- [ ] **Step 9: Checkpoint.** All checks pass.

---

### Task 6: Language switcher and search tags

**Files:** Modify `src/components/Header.astro`, `src/layouts/Base.astro`, `src/pages/404.astro`, `src/styles/global.css`, `tests/dist.test.mjs`.

**Interfaces:** Consumes `switchPath`, `LANG_INFO`, `TRANSLATED_PATHS`, `langPaths`.

- [ ] **Step 1: Write the failing tests.**

```js
test('hreflang', () => {
  // each translated page except thank-you, in both languages, has exactly:
  //   en → https://the1stopsolution.in<English path>, hi → …<Hindi path>, x-default → the English URL
  // both versions list identical sets; its canonical is its own URL; thank-you and English-only pages have none
});
test('language switcher', () => {
  // every page has exactly one a.lang-switch, inside <header> and outside .mobile-menu
  // English page: text "हिन्दी", lang and hreflang "hi", href = switchPath(path, 'hi')
  // Hindi page: text "English", lang and hreflang "en", href = the English path
});
test('404 offers Hindi', () => { /* dist/404.html main content links to /hi with Devanagari text and lang="hi" */ });
```

- [ ] **Step 2: Run** `npm run build && npm test`. Expected: these three FAIL.
- [ ] **Step 3: Implement.** The switcher is the first item in `.nav-cta`, a plain link at every width, with a tap area at least 44px high. The 404 line is `हिन्दी में देखें` linking to `/hi`.
- [ ] **Step 4: Checkpoint.** All checks pass.

---

### Task 7: Look at it, document it, hand over for review

**Files:** Modify `CLAUDE.md`, and any file that needs a fix found here.

- [ ] **Step 1: Look at all six Hindi pages** in a browser at 360, 480, 900, 1000 and 1100px, and the English home page at the same widths. Check: header on one line with the switcher visible; no sideways scrolling; no cut-off marks on letters, including the gradient headline; buttons and plan cards not overflowing. If Hindi menu labels don't fit at 900px, shorten them first, then raise the mobile-menu breakpoint.
- [ ] **Step 2: Use the Hindi form** against the local logging server from Task 4: submit empty (Hindi errors), then with `९८७६५ ४३२१०` through each button, starting from a plan button. The payload has English `need` and `plan`, `phone: "+919876543210"`, `page: "/hi"`, `language: "hi"`. The WhatsApp text is Hindi. It ends on `/hi/thank-you` with the name shown.
- [ ] **Step 3: Update `CLAUDE.md`.** Text lives in `src/i18n/`; changing English text means updating the other languages in the same change; use `href()` for internal links; how to add a page and a language; the switcher in the header-width note; form values versus labels; `npm test` joins the "done when" line and runs after a build.
- [ ] **Step 4: Final run.** All checks pass. `git status` shows only intended files, nothing staged.
- [ ] **Step 5: Hand over** with the pages to review at `npm run dev` (`/hi`, `/hi/website-development`, `/hi/seo-services`, `/hi/google-ads-management`, `/hi/contact`, `/hi/thank-you`), the phrases Claude is least sure of, and the go-live list below.

## Go-live (Tarun, after the Hindi review)

1. Commit, and push to `develop`. Check `/hi` and `/hi/seo-services` on the dev site.
2. Update the leads Sheet header and the Apps Script, following the README.
3. Release to `main`. Check the same two addresses on the live site, and send one test enquiry from `/hi`.
4. Ask Claude to update the team's Website Guide sheet (Pages tab and Change log).
