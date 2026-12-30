// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://the1stopsolution.in',
  // Pages are built as e.g. seo-services.html and served at /seo-services (no trailing
  // slash) by both GitHub Pages and Netlify, so ad URLs and canonicals match exactly.
  trailingSlash: 'never',
  build: { format: 'file' },
  // The font files are downloaded once at build time and served from this site, so visitors'
  // browsers never contact Google for them. Base.astro loads them; global.css uses the variables.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-main',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'], // the ₹ sign is in latin-ext
      fallbacks: [], // in global.css, after the Hindi font
    },
    {
      // Hindi pages only: the main font has no Hindi letters.
      provider: fontProviders.google(),
      name: 'Noto Sans Devanagari',
      cssVariable: '--font-hindi',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['devanagari'],
      fallbacks: [],
    },
  ],
});
