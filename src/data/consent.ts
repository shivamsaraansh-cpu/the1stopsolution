// Cookie consent (Google Consent Mode v2). Base.astro sets the consent defaults before
// GTM loads; CookieBanner.astro + scripts/consent.ts ask and store the visitor's choice.
//
// In these regions analytics and ad tags start "denied" until the visitor accepts. Google
// applies the region from its own location lookup; the banner itself is shown from the
// browser timezone (scripts/consent.ts). Everywhere else tags start "granted", and anyone
// can opt out with "Cookie settings" in the footer.

/** EEA countries, the UK and Switzerland (ISO 3166-1 codes, as Consent Mode expects). */
export const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO', 'GB', 'CH',
];

/** localStorage key of the stored choice: { v: 'granted' | 'denied', t: <ms timestamp> }. */
export const CONSENT_KEY = 't1s_consent';

/** A choice is asked again after this long. */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
