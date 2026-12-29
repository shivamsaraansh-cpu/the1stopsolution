// URL rules for languages. Paths are written without ".html" ("/hi/contact"), as visitors
// see them. Only imports config.ts, so the tests can load it directly.
import { DEFAULT_LANG, LANGS, TRANSLATED_PATHS, type Lang } from './config.ts';

/** Language of a page: "/hi/contact" → "hi", "/contact" → "en". */
export function langOfPath(path: string): Lang {
  const first = path.split('/')[1];
  return LANGS.find((l) => l !== DEFAULT_LANG && l === first) ?? DEFAULT_LANG;
}

/** The English path of a page: "/hi/contact" → "/contact", "/hi" → "/". */
export function basePath(path: string): string {
  const lang = langOfPath(path);
  return lang === DEFAULT_LANG ? path : path.slice(lang.length + 1) || '/';
}

/**
 * An internal link in the given language. Takes the English path, with or without a
 * #section. Pages that aren't translated keep their English URL.
 * The Hindi home page is "/hi" and its sections "/hi#pricing": "/hi/" would be a 404.
 */
export function localePath(path: string, lang: Lang): string {
  const [page, section] = path.split('#');
  if (lang === DEFAULT_LANG || !TRANSLATED_PATHS.includes(page)) return path;
  return `/${lang}${page === '/' ? '' : page}${section === undefined ? '' : '#' + section}`;
}

/** The same page in another language, or that language's home page if it isn't translated. */
export function switchPath(path: string, to: Lang): string {
  const page = basePath(path);
  return localePath(TRANSLATED_PATHS.includes(page) ? page : '/', to);
}
