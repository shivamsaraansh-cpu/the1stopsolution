// English: the reference every other language is checked against.
import { ui } from './ui';
import { sections } from './sections';
import { plans } from './plans';
import { faqs } from './faqs';
import { pages } from './pages';

export const en = { ui, sections, plans, faqs, pages };

/** Every text of the site. Other languages have exactly the same keys. */
export type Messages = typeof en;
