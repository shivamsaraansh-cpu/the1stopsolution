// Price list for clients outside India, shown on /international.
//
// These are a separate price list, not the rupee prices converted: each amount is set by
// hand per currency and only changes when it is edited here. Rupee prices stay in
// `PRICES` (plans.ts). The page shows one currency at a time (see scripts/currency.ts).
// The plans mirror the Indian ones (plans.ts), with their own prices and payment terms.

export const CURRENCIES = ['USD', 'GBP', 'EUR', 'AED'] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Label on the currency switcher. */
export const CURRENCY_LABELS: Record<Currency, string> = {
  USD: 'US dollars',
  GBP: 'British pounds',
  EUR: 'Euros',
  AED: 'UAE dirhams',
};

type Amounts = Record<Currency, number>;

/** Every international price the site quotes. Change an amount here once. */
export const INTL_PRICES = {
  kickstart: { USD: 249, GBP: 199, EUR: 229, AED: 899 }, // Digital Kickstart, one-time
  website: { USD: 699, GBP: 549, EUR: 649, AED: 2549 }, // business website, up to 5 pages
  websiteBlog: { USD: 1199, GBP: 949, EUR: 1099, AED: 4399 }, // up to 10 pages with a blog
  store: { USD: 1999, GBP: 1599, EUR: 1849, AED: 7299 }, // online store, standard features
  app: { USD: 5999, GBP: 4799, EUR: 5499, AED: 21999 }, // apps and custom builds
  websiteCare: { USD: 79, GBP: 65, EUR: 75, AED: 289 }, // website care plan, per month
  storeCare: { USD: 149, GBP: 119, EUR: 139, AED: 549 }, // online store care plan, per month
  appCare: { USD: 199, GBP: 159, EUR: 189, AED: 729 }, // app care plan, per month
  monthly: { USD: 299, GBP: 239, EUR: 279, AED: 1099 }, // ads management or SEO, per month
  adsSetup: { USD: 399, GBP: 319, EUR: 369, AED: 1469 }, // one-time ads setup
  adBudget: { USD: 500, GBP: 400, EUR: 450, AED: 1800 }, // suggested minimum ad budget per month, paid to Google or Meta
  hourly: { USD: 30, GBP: 25, EUR: 28, AED: 110 }, // extra work outside the agreed scope, per hour
} as const satisfies Record<string, Amounts>;

/** Projects above this are paid in four milestones instead of 50% / 50%. A term, not a price. */
export const INTL_MILESTONE_FROM: Amounts = { USD: 3000, GBP: 2400, EUR: 2750, AED: 11000 };

/** An amount in one currency: "$1,999", "£1,599", "€1,849", "AED 7,299". */
export function money(amounts: Amounts, currency: Currency): string {
  const n = amounts[currency].toLocaleString('en-US');
  if (currency === 'USD') return '$' + n;
  if (currency === 'GBP') return '£' + n;
  if (currency === 'EUR') return '€' + n;
  return 'AED ' + n;
}

/** Text that names a price, so it has one version per currency. */
export type PerCurrency = (currency: Currency) => string;
/** Plain text, or text that names a price. */
export type Text = string | PerCurrency;

export interface IntlPlan {
  id: 'kickstart' | 'website' | 'leads' | 'seo' | 'custom';
  tag: string;
  title: string;
  who: string;
  price: Amounts;
  from?: boolean;
  suffix?: string;
  plus?: PerCurrency;
  ticks: Text[];
  pay: Text; // may contain <strong> (trusted)
  cta: string;
  ctaStyle: 'primary' | 'ghost';
  /** Option in the lead form's "Package" select; the plan's button pre-selects it. */
  formValue: PerCurrency;
  featured?: boolean;
  badge?: string;
  credit?: PerCurrency; // Kickstart only
}

const P = INTL_PRICES;
const m = money;

// Ads and SEO share one option in the form's "Package" select, as on the Indian pages.
const adsOrSeo: PerCurrency = (c) => `International: ads or SEO (from ${m(P.monthly, c)}/month)`;

export const INTL_PLANS: Record<IntlPlan['id'], IntlPlan> = {
  website: {
    id: 'website',
    tag: 'Build',
    title: 'Website or store',
    who: 'For businesses and agencies that need a site built to a fixed price.',
    price: P.website,
    from: true,
    suffix: 'one-time',
    ticks: [
      (c) => `Business website, up to 5 pages: from ${m(P.website, c)}`,
      (c) => `Up to 10 pages with a blog: from ${m(P.websiteBlog, c)}`,
      (c) => `Online store (Shopify or WooCommerce): from ${m(P.store, c)}`,
      'Mobile-first design and basic SEO included',
      (c) => `Optional care plan after launch: from ${m(P.websiteCare, c)} / month, or ${m(P.storeCare, c)} / month for stores`,
    ],
    pay: (c) => `<strong>One-time price.</strong> Pay 50% to book and 50% before launch. Projects above ${m(INTL_MILESTONE_FROM, c)} are paid in milestones.`,
    cta: 'Get a website quote',
    ctaStyle: 'ghost',
    formValue: (c) => `International: website or online store (from ${m(P.website, c)})`,
  },
  leads: {
    id: 'leads',
    tag: 'Grow',
    title: 'Get Leads',
    who: 'For businesses with a website that want a steady flow of enquiries.',
    price: P.monthly,
    from: true,
    suffix: '/ month',
    plus: (c) => `+ ${m(P.adsSetup, c)} one-time setup for ads`,
    ticks: [
      (c) => `Google or Meta ads managed: from ${m(P.monthly, c)} / month`,
      (c) => `SEO and local search: from ${m(P.monthly, c)} / month`,
      'Setup covers your landing page, tracking and WhatsApp follow-up',
      'Monthly report on leads and cost per lead',
      (c) => `Ad budget paid by you to Google or Meta; we suggest at least ${m(P.adBudget, c)} / month`,
    ],
    pay: '<strong>Monthly, billed in advance.</strong> Setup is paid once, with month one. Your monthly price is locked for 12 months.',
    cta: 'Get more leads',
    ctaStyle: 'primary',
    formValue: adsOrSeo,
    featured: true,
    badge: 'Best for steady enquiries',
  },
  // SEO on its own. Not shown on /international today (Get Leads covers it), kept so a
  // future international SEO page can use it. Same monthly price as in "Get Leads".
  seo: {
    id: 'seo',
    tag: 'Get found',
    title: 'SEO',
    who: 'For businesses that want to show up in Google and Maps when customers search.',
    price: P.monthly,
    from: true,
    suffix: '/ month',
    ticks: [
      'Technical SEO audit and fixes',
      'Keyword research and on-page optimisation',
      'Google Business Profile for local searches',
      'Monthly ranking and traffic report',
    ],
    pay: "<strong>Monthly, billed in advance.</strong> 3-month minimum, then cancel with 15 days' notice. Your monthly price is locked for 12 months.",
    cta: 'Get an SEO quote',
    ctaStyle: 'primary',
    formValue: adsOrSeo,
  },
  custom: {
    id: 'custom',
    tag: 'Custom',
    title: 'Apps & custom builds',
    who: 'For mobile apps, web apps and stores with features built around your business.',
    price: P.app,
    from: true,
    ticks: [
      'Android and iOS app (Flutter or React Native)',
      'Custom web apps, dashboards and integrations',
      'Stores with subscriptions, delivery or other custom features',
      'Fixed price in writing after a free scoping call',
      (c) => `Optional care plan after launch: from ${m(P.appCare, c)} / month`,
    ],
    pay: '<strong>Paid in 4 milestones:</strong> 30% to book, 30% on design approval, 30% on the test build, 10% at launch.',
    cta: 'Get a custom quote',
    ctaStyle: 'ghost',
    formValue: (c) => `International: app or custom build (from ${m(P.app, c)})`,
  },
  kickstart: {
    id: 'kickstart',
    tag: 'Starter',
    title: 'Digital Kickstart',
    who: 'No website yet? Get found on Google and social media first.',
    price: P.kickstart,
    suffix: 'one-time',
    ticks: [
      'Google Business Profile set up for Maps and local search',
      'SEO audit report',
      'Social media profiles, banners and first posts',
      'Analytics set up so you can see visitors',
    ],
    pay: 'Paid upfront. No monthly fee.',
    cta: 'Start with Kickstart',
    ctaStyle: 'primary',
    formValue: (c) => `International: Digital Kickstart (${m(P.kickstart, c)})`,
    badge: 'Lowest-cost start',
    credit: (c) => `Book a website within 30 days and the full ${m(P.kickstart, c)} comes off its price.`,
  },
};

/** Order of the international options in the lead form's "Package" select. */
export const INTL_FORM_PLAN_ORDER: IntlPlan['id'][] = ['kickstart', 'website', 'leads', 'custom'];

/** "How you pay" on /international: the same three ways as in India, with its own threshold. */
export const INTL_PAY_TYPES: { title: string; covers: string; when: Text; change: string }[] = [
  {
    title: 'One-time',
    covers: 'Websites, online stores, Digital Kickstart, setup work',
    when: 'Digital Kickstart is paid upfront. Websites and stores are 50% to book and 50% before launch.',
    change: 'No. The quoted price is fixed for the agreed scope.',
  },
  {
    title: 'Milestones',
    covers: 'Mobile apps, custom builds and larger stores',
    when: (c) => `Projects above ${m(INTL_MILESTONE_FROM, c)} are paid in four parts, each due only after you approve the previous stage: 30%, 30%, 30% and 10%.`,
    change: 'Only if you add or change features. We quote the extra work in writing first.',
  },
  {
    title: 'Monthly',
    covers: 'Ads management, SEO, website, store and app care plans',
    when: "In advance, on the same date each month. Cancel with 15 days' notice after the first 2 to 3 months.",
    change: "Not for 12 months. After that we review once a year and give 30 days' notice.",
  },
];
