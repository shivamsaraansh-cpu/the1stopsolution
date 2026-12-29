// Text of the pricing plans. Prices, order and button styles are in src/data/plans.ts.
import { inr } from '../../data/site';
import { PLANS, PRICES, type PlanId } from '../../data/plans';

export interface PlanText {
  tag: string;
  title: string;
  who: string;
  suffix?: string; // after the price, e.g. "one-time", "/ month"
  plus?: string; // extra line under the price
  ticks: string[];
  payHtml: string;
  cta: string;
  badge?: string;
  credit?: string; // Kickstart only
  /** Option in the lead form's "Package" select. In English, the same as the saved value. */
  formLabel: string;
}

export const plans: Record<PlanId, PlanText> = {
  website: {
    tag: 'Build',
    title: 'Website or store',
    who: 'For businesses that need a site that brings in enquiries and orders.',
    suffix: 'one-time',
    ticks: [
      `Business website, up to 5 pages: from ${inr(PRICES.website)}`,
      `Up to 10 pages with a blog: from ${inr(PRICES.websiteBlog)}`,
      `Online store (Shopify or WooCommerce): from ${inr(PRICES.store)}`,
      'Mobile-first design, WhatsApp button and basic SEO included',
      `Optional care plan after launch: from ${inr(PRICES.websiteCare)} / month`,
    ],
    payHtml: '<strong>One-time price.</strong> Pay 50% to book and 50% before launch.',
    cta: 'Get a website quote',
    formLabel: PLANS.website.formValue,
  },
  leads: {
    tag: 'Grow',
    title: 'Get Leads',
    who: 'For businesses with a website that want a steady flow of enquiries.',
    suffix: '/ month',
    plus: `+ ${inr(PRICES.adsSetup)} one-time setup for ads`,
    ticks: [
      `Google or Meta ads managed: from ${inr(PRICES.monthly)} / month`,
      `Local SEO: from ${inr(PRICES.monthly)} / month`,
      'Setup covers your landing page, tracking and WhatsApp follow-up',
      'Monthly report on leads and cost per lead',
    ],
    payHtml: '<strong>Monthly, billed in advance.</strong> Setup is paid once, with month one. Your monthly price is locked for 12 months.',
    cta: 'Get more leads',
    badge: 'Best for steady enquiries',
    formLabel: PLANS.leads.formValue,
  },
  seo: {
    tag: 'Get found',
    title: 'Local SEO',
    who: 'For businesses that want to show up in Google and Maps when nearby customers search.',
    suffix: '/ month',
    ticks: [
      'Technical SEO audit and fixes',
      'Keyword research and on-page optimisation',
      'Google Business Profile for local searches',
      'Monthly ranking and traffic report',
    ],
    payHtml: "<strong>Monthly, billed in advance.</strong> 3-month minimum, then cancel with 15 days' notice. Your monthly price is locked for 12 months.",
    cta: 'Get an SEO quote',
    formLabel: PLANS.seo.formValue,
  },
  custom: {
    tag: 'Custom',
    title: 'Apps & custom builds',
    who: 'For mobile apps, web apps and dashboards built around your business.',
    ticks: [
      'Android and iOS app (Flutter or React Native)',
      'Custom web apps, dashboards and integrations',
      'Fixed price in writing after a free scoping call',
      'One dedicated point of contact',
      `Optional app care plan after launch: from ${inr(PRICES.appCare)} / month`,
    ],
    payHtml:
      '<strong>Paid in 4 milestones:</strong> 30% to book, 30% on design approval, 30% on the test build, 10% at launch. Larger projects are split into smaller stages, about a month apart.',
    cta: 'Get a custom quote',
    formLabel: PLANS.custom.formValue,
  },
  kickstart: {
    tag: 'Starter',
    title: 'Digital Kickstart',
    who: 'No website yet? Get found on Google and social media first.',
    suffix: 'one-time',
    ticks: [
      'Google Business Profile set up for Maps and local search',
      'SEO audit report',
      'Social media profiles, banners and first posts',
      'Analytics set up so you can see visitors',
    ],
    payHtml: 'Paid upfront. No monthly fee.',
    cta: 'Start with Kickstart',
    badge: 'Lowest-cost start',
    credit: `Book a website within 30 days and the full ${inr(PRICES.kickstart)} comes off its price.`,
    formLabel: PLANS.kickstart.formValue,
  },
};
