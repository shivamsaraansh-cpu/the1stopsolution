import { inr } from './site';

// Prices and packages. The text of each plan is in src/i18n/<language>/plans.ts.
// The lead form's "Package" select is built from `formValue`, and plan buttons pre-select it
// with the same value, so they always match. `formValue` is saved with the lead and stays
// in English in every language.
// The JSON-LD priceRange is derived from the lowest `price`.

/**
 * Every price the site quotes, in rupees. Plans, landing pages, the ads cost breakdown
 * and the FAQs read these, so a price is changed here once. (Payment thresholds such as
 * "jobs under ₹15,000 are paid upfront" are terms, not prices, and stay in their text.)
 */
export const PRICES = {
  kickstart: 6999, // Digital Kickstart, one-time
  website: 19999, // business website, up to 5 pages
  websiteBlog: 34999, // up to 10 pages with a blog
  store: 59999, // online store
  app: 150000, // apps and custom builds
  websiteCare: 1999, // website care plan, per month
  appCare: 4999, // app care plan, per month
  monthly: 9999, // ads management or local SEO, per month
  adsSetup: 14999, // one-time ads setup
  adBudget: 15000, // suggested minimum ad budget per month, paid to Google or Meta
  hourly: 1000, // extra work outside the agreed scope, per hour
} as const;

export type PlanId = 'kickstart' | 'website' | 'leads' | 'seo' | 'custom';

export interface Plan {
  id: PlanId;
  price: number;
  from?: boolean; // show "from" before the price
  ctaStyle: 'primary' | 'ghost';
  formValue: string;
  featured?: boolean;
}

// Ads and SEO share one option in the form's "Package" select.
const ADS_OR_SEO = `Ads or SEO (from ${inr(PRICES.monthly)}/month)`;

export const PLANS: Record<PlanId, Plan> = {
  website: {
    id: 'website',
    price: PRICES.website,
    from: true,
    ctaStyle: 'ghost',
    formValue: `Website or online store (from ${inr(PRICES.website)})`,
  },
  leads: {
    id: 'leads',
    price: PRICES.monthly,
    from: true,
    ctaStyle: 'primary',
    formValue: ADS_OR_SEO,
    featured: true,
  },
  // SEO on its own, for the SEO landing page. Same monthly price as in "Get Leads".
  seo: {
    id: 'seo',
    price: PRICES.monthly,
    from: true,
    ctaStyle: 'primary',
    formValue: ADS_OR_SEO,
    featured: true,
  },
  custom: {
    id: 'custom',
    price: PRICES.app,
    from: true,
    ctaStyle: 'ghost',
    formValue: `App or custom build (from ${inr(PRICES.app)})`,
  },
  kickstart: {
    id: 'kickstart',
    price: PRICES.kickstart,
    ctaStyle: 'primary',
    formValue: `Digital Kickstart (${inr(PRICES.kickstart)})`,
  },
};

/** Order of options in the lead form's "Package" select. */
export const FORM_PLAN_ORDER: PlanId[] = ['kickstart', 'website', 'leads', 'custom'];

/** Lowest plan price, e.g. "₹6,999+", for the JSON-LD priceRange. */
export const PRICE_RANGE = inr(Math.min(...Object.values(PLANS).map((p) => p.price))) + '+';
