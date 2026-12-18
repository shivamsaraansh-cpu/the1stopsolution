// The three services. The home page's "What we do" cards render from `summary`, and
// each service has its own landing page at `href` (src/pages/<slug>.astro).
import { BUSINESS_ID, SITE, type Need } from './site';

export interface Service {
  id: 'build' | 'found' | 'leads';
  name: string; // short name used across the site
  for: string;
  icon: 'code' | 'search' | 'target';
  summary: string[]; // ticks on the home page card
  href: string; // landing page
  pageName: string; // landing page name in links and the footer
  need: Need; // pre-selected "What do you need?" on its landing page
}

export const SERVICES: Service[] = [
  {
    id: 'build',
    name: 'Build',
    for: 'Websites, online stores and mobile apps',
    icon: 'code',
    summary: [
      'Business websites that load fast on mobile',
      'Shopify and WordPress stores',
      'Android and iOS apps (Flutter, React Native)',
      'Custom web apps, dashboards and API integrations',
    ],
    href: '/website-development',
    pageName: 'Website & app development',
    need: 'New website',
  },
  {
    id: 'found',
    name: 'Get found',
    for: 'SEO and local search',
    icon: 'search',
    summary: [
      'Technical SEO audit and fixes',
      'Keyword research and on-page optimisation',
      'Google Business Profile for local searches',
      'Monthly ranking and traffic report',
    ],
    href: '/seo-services',
    pageName: 'SEO & local search',
    need: 'SEO / Google ranking',
  },
  {
    id: 'leads',
    name: 'Get leads',
    for: 'Ads, landing pages and follow-up',
    icon: 'target',
    summary: [
      'Google Ads and Meta (Instagram, Facebook) ads',
      'Landing pages built to convert',
      'Leads sent straight to WhatsApp or your CRM',
      'Cost-per-lead tracking, so you see what works',
    ],
    href: '/google-ads-management',
    pageName: 'Google & Meta ads',
    need: 'Google or Meta ads / more leads',
  },
];

export function service(id: Service['id']): Service {
  return SERVICES.find((s) => s.id === id)!;
}

/** One step of a page's breadcrumb trail (`Hero`'s `crumbs`). The last one is the page itself. */
export interface Crumb {
  label: string;
  href?: string;
}

export const HOME_CRUMB: Crumb = { label: 'Home', href: '/' };

/** Breadcrumb trail of a service landing page: Home › Services › <page>. */
export function serviceCrumbs(id: Service['id']): Crumb[] {
  return [HOME_CRUMB, { label: 'Services', href: '/#services' }, { label: service(id).pageName }];
}

/** JSON-LD for a service landing page, pointing at the business as the provider. */
export function serviceSchema(opts: {
  id: Service['id'];
  name: string;
  serviceType: string;
  description: string;
  minPrice: number;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: SITE.url + service(opts.id).href,
    provider: { '@id': BUSINESS_ID },
    areaServed: SITE.address.country,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.minPrice, priceCurrency: 'INR' },
    },
  };
}
