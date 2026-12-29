// Which questions exist, in the order the home page shows them. The text is in
// src/i18n/<language>/faqs.ts.
import type { Messages } from '../i18n';

export const FAQ_IDS = [
  'one-time-or-monthly',
  'payments',
  'price-increase',
  'scope-changes',
  'not-included',
  'ad-spend',
  'after-launch',
  'care-plan',
  'ownership',
  'google-guarantee',
  'cancel-monthly',
  'other-city',
  'outside-india',
] as const;
export type FaqId = (typeof FAQ_IDS)[number];

export interface Faq {
  id: string;
  q: string;
  a: string;
}

/** FAQs by id, in the order given, in the page's language (`t` from i18n()). */
export function faqsById(ids: readonly FaqId[], t: Messages): Faq[] {
  return ids.map((id) => ({ id, ...t.faqs[id] }));
}
