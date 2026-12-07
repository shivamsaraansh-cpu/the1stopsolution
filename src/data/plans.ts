import { inr } from './site';

// Packages shown in pricing sections. The lead form's "Package" select is built from
// `formValue`, and plan buttons pre-select it with the same value, so they always match.
// The JSON-LD priceRange is derived from the lowest `price`.

export interface Plan {
  id: 'kickstart' | 'website' | 'leads' | 'seo' | 'custom';
  tag: string;
  title: string;
  who: string;
  price: number;
  from?: boolean; // show "from" before the price
  suffix?: string; // e.g. "one-time", "/ month"
  plus?: string; // extra line under the price
  ticks: string[];
  pay: string; // trusted HTML (may contain <strong>)
  cta: string;
  ctaStyle: 'primary' | 'ghost';
  formValue: string;
  featured?: boolean;
  badge?: string;
  credit?: string; // Kickstart only
}

// Ads and SEO share one option in the form's "Package" select.
const ADS_OR_SEO = `Ads or SEO (from ${inr(9999)}/month)`;

export const PLANS: Record<Plan['id'], Plan> = {
  website: {
    id: 'website',
    tag: 'Build',
    title: 'Website or store',
    who: 'For businesses that need a site that brings in enquiries and orders.',
    price: 19999,
    from: true,
    suffix: 'one-time',
    ticks: [
      `Business website, up to 5 pages: from ${inr(19999)}`,
      `Up to 10 pages with a blog: from ${inr(34999)}`,
      `Online store (Shopify or WooCommerce): from ${inr(59999)}`,
      'Mobile-first design, WhatsApp button and basic SEO included',
      `Optional care plan after launch: from ${inr(1999)} / month`,
    ],
    pay: '<strong>One-time price.</strong> Pay 50% to book and 50% before launch.',
    cta: 'Get a website quote',
    ctaStyle: 'ghost',
    formValue: `Website or online store (from ${inr(19999)})`,
  },
  leads: {
    id: 'leads',
    tag: 'Grow',
    title: 'Get Leads',
    who: 'For businesses with a website that want a steady flow of enquiries.',
    price: 9999,
    from: true,
    suffix: '/ month',
    plus: `+ ${inr(14999)} one-time setup for ads`,
    ticks: [
      `Google or Meta ads managed: from ${inr(9999)} / month`,
      `Local SEO: from ${inr(9999)} / month`,
      'Setup covers your landing page, tracking and WhatsApp follow-up',
      'Monthly report on leads and cost per lead',
    ],
    pay: '<strong>Monthly, billed in advance.</strong> Setup is paid once, with month one. Your monthly price is locked for 12 months.',
    cta: 'Get more leads',
    ctaStyle: 'primary',
    formValue: ADS_OR_SEO,
    featured: true,
    badge: 'Most popular',
  },
  // SEO on its own, for the SEO landing page. Same monthly price as in "Get Leads".
  seo: {
    id: 'seo',
    tag: 'Get found',
    title: 'Local SEO',
    who: 'For businesses that want to show up in Google and Maps when nearby customers search.',
    price: 9999,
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
    formValue: ADS_OR_SEO,
    featured: true,
  },
  custom: {
    id: 'custom',
    tag: 'Custom',
    title: 'Apps & custom builds',
    who: 'For mobile apps, web apps and dashboards built around your business.',
    price: 150000,
    from: true,
    ticks: [
      'Android and iOS app (Flutter or React Native)',
      'Custom web apps, dashboards and integrations',
      'Fixed price in writing after a free scoping call',
      'One dedicated point of contact',
      `Optional app care plan after launch: from ${inr(4999)} / month`,
    ],
    pay: '<strong>Paid in 4 milestones:</strong> 30% to book, 30% on design approval, 30% on the test build, 10% at launch. Larger projects are split into smaller stages, about a month apart.',
    cta: 'Get a custom quote',
    ctaStyle: 'ghost',
    formValue: `App or custom build (from ${inr(150000)})`,
  },
  kickstart: {
    id: 'kickstart',
    tag: 'Starter',
    title: 'Digital Kickstart',
    who: 'No website yet? Get found on Google and social media first.',
    price: 6999,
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
    formValue: `Digital Kickstart (${inr(6999)})`,
    badge: 'Lowest-cost start',
    credit: `Book a website within 30 days and the full ${inr(6999)} comes off its price.`,
  },
};

/** Order of options in the lead form's "Package" select. */
export const FORM_PLAN_ORDER: Plan['id'][] = ['kickstart', 'website', 'leads', 'custom'];

/** Lowest plan price, e.g. "₹6,999+", for the JSON-LD priceRange. */
export const PRICE_RANGE = inr(Math.min(...Object.values(PLANS).map((p) => p.price))) + '+';

export const PAY_TYPES = [
  {
    title: 'One-time',
    covers: 'Websites, online stores, landing pages, setup work',
    when: `Small jobs under ${inr(15000)} are paid upfront. Websites and stores are 50% to book and 50% before launch.`,
    change: 'No. The quoted price is fixed for the agreed scope.',
  },
  {
    title: 'Milestones',
    covers: 'Mobile apps, custom builds and large online stores',
    when: `In four parts, each due only after you approve the previous stage: 30%, 30%, 30% and 10%. Projects above ${inr(350000)} are split into six smaller stages, about a month apart.`,
    change: 'Only if you add or change features. We quote the extra work in writing first.',
  },
  {
    title: 'Monthly',
    covers: 'Ads management, SEO, website and app care plans',
    when: "In advance, on the same date each month. Cancel with 15 days' notice after the first 2 to 3 months.",
    change: "Not for 12 months. After that we review once a year and give 30 days' notice.",
  },
];
