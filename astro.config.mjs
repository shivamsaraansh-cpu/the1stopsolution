// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://the1stopsolution.in',
  // Pages are built as e.g. seo-services.html and served at /seo-services (no trailing
  // slash) by both GitHub Pages and Netlify, so ad URLs and canonicals match exactly.
  trailingSlash: 'never',
  build: { format: 'file' },
});
