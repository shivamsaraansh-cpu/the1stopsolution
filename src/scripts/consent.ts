// Cookie consent banner (CookieBanner.astro). The defaults are already set in <head>
// (Base.astro) before GTM loads; this asks visitors in the EEA, UK and Switzerland,
// stores the choice, and sends it to Google tags as a Consent Mode "update".
// Anyone can reopen the banner with a [data-cookie-settings] button (footer).

import { CONSENT_KEY, CONSENT_MAX_AGE_MS } from '../data/consent';

export type Choice = 'granted' | 'denied';

// Timezones of the EEA, UK and Switzerland that don't start with "Europe/".
const EXTRA_ZONES = ['Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Reykjavik', 'Atlantic/Faroe', 'Arctic/Longyearbyen'];

function gtag(..._args: unknown[]): void {
  window.dataLayer = window.dataLayer || [];
  // Consent commands must be pushed as an `arguments` object, like Google's own gtag().
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments as unknown as Record<string, unknown>);
}

export function storedChoice(): Choice | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null') as { v?: string; t?: number } | null;
    if (!c?.t || Date.now() - c.t > CONSENT_MAX_AGE_MS) return null;
    return c.v === 'granted' ? 'granted' : 'denied';
  } catch {
    return null;
  }
}

/** Visitor's timezone is in Europe (a guess; Google applies the real region itself). */
export function inConsentRegion(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  return zone.startsWith('Europe/') || EXTRA_ZONES.includes(zone);
}

/** May the site store ad and campaign details (attribution.ts)? */
export function trackingAllowed(): boolean {
  const c = storedChoice();
  return c ? c === 'granted' : !inConsentRegion();
}

function apply(choice: Choice): void {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: choice, t: Date.now() }));
  } catch {
    // Not remembered; the banner will ask again on the next page.
  }
  gtag('consent', 'update', {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/** Wire up the banner. `onChange` runs after the visitor accepts or rejects. */
export function initConsentBanner(onChange: (choice: Choice) => void): void {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const close = () => {
    banner.hidden = true;
  };
  const open = (focus: boolean) => {
    banner.hidden = false;
    if (focus) banner.querySelector<HTMLButtonElement>('button')?.focus();
  };

  if (!storedChoice() && inConsentRegion()) open(false);

  banner.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
    b.addEventListener('click', () => {
      const choice = b.dataset.consent === 'granted' ? 'granted' : 'denied';
      apply(choice);
      close();
      onChange(choice);
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-cookie-settings]').forEach((b) =>
    b.addEventListener('click', () => open(true)),
  );
  banner.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && storedChoice()) close();
  });
}
