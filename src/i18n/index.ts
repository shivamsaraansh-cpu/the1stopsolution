// Languages of the site. Pages and components get their text from here:
//
//   const { t, href } = i18n(Astro.url);
//   <a href={href('/contact')}>{t.ui.nav.contact}</a>
//
// The language comes from the page's URL ("/hi/contact" is Hindi), so it never has to be
// passed around. Text lives in src/i18n/<language>/, with English as the reference.
import { pagePath } from '../data/site';
import { assertSameShape } from './compare';
import { DEFAULT_LANG, LANGS, type Lang } from './config';
import { en, type Messages } from './en';
import { hi } from './hi';
import { langOfPath, localePath } from './paths';

export type { Messages } from './en';

const MESSAGES: Record<Lang, Messages> = { en, hi };

// Stops the build if a language lacks a text or a list item that English has.
for (const lang of LANGS) assertSameShape(en, MESSAGES[lang], lang);

/** Language, texts and link helper for the page at `url` (`Astro.url`). */
export function i18n(url: URL): { lang: Lang; t: Messages; href: (path: string) => string } {
  const lang = langOfPath(pagePath(url));
  return {
    lang,
    t: MESSAGES[lang],
    /** Internal link in this page's language. Takes the English path ("/#pricing"). */
    href: (path) => localePath(path, lang),
  };
}

/** `getStaticPaths` of the pages in src/pages/[...lang]/: one URL per language. */
export function langPaths(): { params: { lang: string | undefined } }[] {
  return LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang } }));
}
