// Business details used across the whole site: visible markup, JSON-LD, the lead form
// script and WhatsApp links all read from here. Change a detail once, here.

export const SITE = {
  name: 'The 1 Stop Solution',
  domain: 'the1stopsolution.in',
  url: 'https://the1stopsolution.in',
  email: 'info@the1stopsolution.in',
  phone: {
    tel: '+919267010800', // for tel: links
    display: '+91 92670 10800', // shown to visitors
    schema: '+91-9267010800', // JSON-LD format
  },
  whatsapp: '919267010800', // wa.me number: country code, no "+"
  address: {
    street: '545k New Colony Para',
    locality: 'Lucknow',
    region: 'Uttar Pradesh',
    postalCode: '226017',
    country: 'IN',
    countryName: 'India',
  },
  hours: {
    display: 'Mon–Sat, 10am–7pm', // shown to visitors
    // JSON-LD openingHoursSpecification
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00',
  },
  themeColor: '#0b1736',
  // Google Tag Manager only loads on these hostnames, so the dev site
  // (dev.the1stopsolution.in) and local previews don't count as traffic.
  gtmId: 'GTM-T2XGS6KG',
  prodHosts: ['the1stopsolution.in', 'www.the1stopsolution.in'],
} as const;

/**
 * Google Apps Script web app that saves form leads to the Google Sheet and emails the
 * team (code and setup: integrations/google-sheets/). Paste the deployment's "/exec" URL
 * here. Set PUBLIC_LEAD_ENDPOINT at build time to send leads somewhere else (e.g. tests).
 * While this is empty, "Send enquiry" falls back to opening the visitor's email app.
 */
export const LEAD_ENDPOINT: string =
  import.meta.env.PUBLIC_LEAD_ENDPOINT ||
  'https://script.google.com/macros/s/AKfycbwSfmLHGXaBLaob_3T996sTCdPB3Wp1PXz1a-kEPZ-fR1NnKeG6RUaJOrqlMuCj2BPKrw/exec';

/**
 * Social media profiles. Shown in the footer and on /contact, and listed as `sameAs` in the
 * business JSON-LD so Google ties the profiles to the site. `network` picks the icon.
 */
export const SOCIAL = [
  { network: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/the1stopsolution-team-0b1104456' },
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/the1stopsolutions' },
  { network: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597108319604' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@the1stopsolution' },
] as const;
export type SocialNetwork = (typeof SOCIAL)[number]['network'];

/** JSON-LD @id of the business, so service pages can point at it as the provider. */
export const BUSINESS_ID = `${SITE.url}/#business`;

/** Opens a WhatsApp chat with us, with `text` already typed in (usually `t.ui.whatsapp.text`). */
export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Public path of a page, without ".html": "/" for home, "/seo-services" for a service page.
 * (At build time Astro.url.pathname is "/index.html" / "/seo-services.html".)
 */
export function pagePath(url: URL): string {
  return url.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
}

/** Google Maps search for the office address. */
export function mapsLink(): string {
  const a = SITE.address;
  const query = `${SITE.name}, ${a.street}, ${a.locality} ${a.postalCode}, ${a.countryName}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Indian-format rupee amount, e.g. 150000 -> "₹1,50,000". */
export function inr(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

/**
 * Header and mobile-menu links, labelled from `t.ui.nav`. Both navs render from this one
 * list. `local` marks the sections every service landing page also has: on those pages
 * (`localNav` on Base) the link stays on the page (`#pricing`) instead of going to the
 * home page, so ad visitors aren't sent away.
 */
export const NAV = [
  { id: 'services', href: '/#services', local: false },
  { id: 'pricing', href: '/#pricing', local: true },
  { id: 'how', href: '/#how', local: true },
  { id: 'team', href: '/#team', local: true },
  { id: 'faq', href: '/#faq', local: true },
  { id: 'contact', href: '/contact', local: false },
] as const;
export type NavId = (typeof NAV)[number]['id'];

/**
 * Options of the "What do you need?" select in the lead form, as saved with the lead. The
 * labels visitors see are in `t.ui.needs`.
 */
export const NEEDS = [
  'New website',
  'Mobile app',
  'Online store',
  'SEO / Google ranking',
  'Google or Meta ads / more leads',
  'Not sure yet',
] as const;
export type Need = (typeof NEEDS)[number];
