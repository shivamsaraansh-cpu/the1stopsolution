// Builds /sitemap.xml, so new pages are listed automatically: the English-only pages are the
// files in src/pages, and the translated ones (TRANSLATED_PATHS) are listed per language.
// Pages that shouldn't be indexed go in EXCLUDE.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { LANGS, TRANSLATED_PATHS } from '../i18n/config';
import { localePath } from '../i18n/paths';

const EXCLUDE = new Set(['/404', '/thank-you']);

const englishOnly = Object.keys(import.meta.glob('./*.astro')).map((file) => file.replace(/^\.\//, '/').replace(/\.astro$/, ''));
const listed = (path: string) => !EXCLUDE.has(path);

const pages = [
  ...englishOnly.filter(listed),
  ...LANGS.flatMap((lang) => TRANSLATED_PATHS.filter(listed).map((path) => localePath(path, lang))),
].sort();

export const GET: APIRoute = () => {
  const urls = pages.map((path) => `  <url><loc>${new URL(path, SITE.url).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
