// The site's languages, and which pages are translated.
//
// Adding a language: add its code to LANGS and an entry to LANG_INFO, then create
// src/i18n/<code>/ with the same files as src/i18n/en/ and add it to MESSAGES in index.ts.
//
// This file has no imports, so the tests can load it directly.

export const LANGS = ['en', 'hi'] as const;
export type Lang = (typeof LANGS)[number];

/** Its pages have no language prefix: /contact, while Hindi is /hi/contact. */
export const DEFAULT_LANG: Lang = 'en';

export const LANG_INFO: Record<Lang, { name: string; dir: 'ltr' | 'rtl'; font?: '--font-hindi' }> = {
  en: { name: 'English', dir: 'ltr' },
  // `font`: an extra font (astro.config.mjs) for letters the main one doesn't have.
  hi: {
    name: 'हिन्दी',
    dir: 'ltr',
    font: '--font-hindi',
  },
};

/** Pages that exist in every language (src/pages/[...lang]/). All others are English only. */
export const TRANSLATED_PATHS = ['/', '/website-development', '/seo-services', '/google-ads-management', '/demos', '/contact', '/thank-you'];
