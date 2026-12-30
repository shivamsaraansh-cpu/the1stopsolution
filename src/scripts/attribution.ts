// Remembers where a visitor came from (ad click ids, UTM tags, landing page, referrer) so
// a lead submitted later, even on another page or another day, records its source.
// Stored in localStorage for 90 days, the same window as a Google Ads click (gclid).
// A new visit with ad or UTM parameters replaces the stored source (last paid touch), except
// one from our own demo sites (utm_source=demos): most of those visitors opened the demo from
// this site, so the ad or search that first brought them is kept.
// Only stored when the visitor's cookie choice allows it (scripts/consent.ts, Base.astro).

const KEY = 't1s_attribution';
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'] as const;

export type Attribution = Partial<Record<(typeof PARAMS)[number] | 'landing_page' | 'referrer', string>> & { first_seen?: string };

function read(): Attribution | null {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || 'null') as Attribution | null;
    if (!a?.first_seen || Date.now() - Date.parse(a.first_seen) > MAX_AGE_MS) return null;
    return a;
  } catch {
    return null;
  }
}

function externalReferrer(): string {
  try {
    return document.referrer && new URL(document.referrer).hostname !== location.hostname ? document.referrer.slice(0, 500) : '';
  } catch {
    return '';
  }
}

/** Call on every page load. */
export function captureAttribution(): void {
  const q = new URLSearchParams(location.search);
  const found: Attribution = {};
  for (const p of PARAMS) {
    const v = q.get(p);
    if (v) found[p] = v.slice(0, 300);
  }
  if ((Object.keys(found).length === 0 || found.utm_source === 'demos') && read()) return;
  const a: Attribution = {
    ...found,
    landing_page: (location.pathname + location.search).slice(0, 500),
    referrer: externalReferrer(),
    first_seen: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
  } catch {
    // Storage blocked (e.g. some private modes): the lead is still sent, just without a source.
  }
}

/** Forget the stored source (the visitor rejected cookies). */
export function clearAttribution(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored.
  }
}

export function getAttribution(): Attribution {
  const a = read() || {};
  delete a.first_seen;
  return a;
}
