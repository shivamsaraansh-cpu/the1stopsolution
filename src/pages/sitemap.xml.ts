// Builds /sitemap.xml from the files in src/pages, so new pages are listed automatically.
// Pages that shouldn't be indexed go in EXCLUDE.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const EXCLUDE = new Set(['/404', '/thank-you']);

const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .map((file) => file.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/index$/, '') || '/')
  .filter((path) => !EXCLUDE.has(path) && !path.includes('['))
  .sort();

export const GET: APIRoute = () => {
  const urls = pages.map((path) => `  <url><loc>${new URL(path, SITE.url).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
