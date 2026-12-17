// Currency switcher on /international (IntlPricing.astro).
//
// The page is built showing US dollars. Every piece of text that names a price is a
// [data-cur] element carrying its other versions as data-usd / data-gbp / data-eur /
// data-aed ([data-cur-html] ones hold trusted markup from src/data/international.ts),
// and plan buttons carry data-plan-usd etc. for the lead form's "Package" select. Picking
// a currency swaps them all and remembers the choice. The first guess comes from the
// browser's timezone, so no location lookup or outside service is involved.

import { CURRENCIES, type Currency } from '../data/international';

const KEY = 'currency';

// Timezones outside the euro area that still start in Europe/.
const NON_EURO_EUROPE = new Set([
  'Europe/London', 'Europe/Jersey', 'Europe/Guernsey', 'Europe/Isle_of_Man', // GBP
  'Europe/Zurich', 'Europe/Oslo', 'Europe/Stockholm', 'Europe/Copenhagen', 'Europe/Warsaw',
  'Europe/Prague', 'Europe/Budapest', 'Europe/Bucharest', 'Europe/Sofia', 'Europe/Belgrade',
  'Europe/Istanbul', 'Europe/Moscow', 'Europe/Kyiv', 'Europe/Kiev', 'Europe/Minsk',
  'Europe/Chisinau', 'Europe/Sarajevo', 'Europe/Skopje', 'Europe/Tirane',
]);

function guess(): Currency {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && (CURRENCIES as readonly string[]).includes(saved)) return saved as Currency;
  } catch {
    // Storage blocked (private mode): fall through to the timezone guess.
  }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (zone === 'Asia/Dubai') return 'AED';
  if (['Europe/London', 'Europe/Jersey', 'Europe/Guernsey', 'Europe/Isle_of_Man'].includes(zone)) return 'GBP';
  if (zone.startsWith('Europe/') && !NON_EURO_EUROPE.has(zone)) return 'EUR';
  return 'USD';
}

function show(currency: Currency): void {
  const key = currency.toLowerCase();
  document.querySelectorAll<HTMLElement>('[data-cur]').forEach((el) => {
    const text = el.dataset[key];
    if (text === undefined) return;
    if (el.hasAttribute('data-cur-html')) el.innerHTML = text;
    else el.textContent = text;
    // The lead form sends the option's value, so keep it the same as its label.
    if (el instanceof HTMLOptionElement) el.value = text;
  });
  document.querySelectorAll<HTMLElement>('[data-plan-usd]').forEach((el) => {
    el.dataset.plan = el.getAttribute('data-plan-' + key) ?? el.dataset.plan;
  });
  document.querySelectorAll<HTMLButtonElement>('.cur-switch button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.currency === currency));
  });
}

show(guess());

document.querySelectorAll<HTMLButtonElement>('.cur-switch button').forEach((b) =>
  b.addEventListener('click', () => {
    const currency = b.dataset.currency as Currency;
    show(currency);
    try {
      localStorage.setItem(KEY, currency);
    } catch {
      // Not remembered, but the page still switches.
    }
  }),
);
