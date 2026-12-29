// The three services. Each has a card on the home page and its own landing page at `href`.
// Their names and descriptions are in src/i18n/<language>/sections.ts (`services`).
import { i18n } from '../i18n';
import { BUSINESS_ID, SITE, type Need } from './site';

export type ServiceId = 'build' | 'found' | 'leads';

export interface Service {
  id: ServiceId;
  icon: 'code' | 'search' | 'target';
  href: string; // landing page (English path; use href() from i18n() in links)
  need: Need; // pre-selected "What do you need?" on its landing page
}

export const SERVICES: Service[] = [
  { id: 'build', icon: 'code', href: '/website-development', need: 'New website' },
  { id: 'found', icon: 'search', href: '/seo-services', need: 'SEO / Google ranking' },
  { id: 'leads', icon: 'target', href: '/google-ads-management', need: 'Google or Meta ads / more leads' },
];

export function service(id: ServiceId): Service {
  return SERVICES.find((s) => s.id === id)!;
}

/** One step of a page's breadcrumb trail (`Hero`'s `crumbs`). The last one is the page itself. */
export interface Crumb {
  label: string;
  href?: string;
}

export function homeCrumb(url: URL): Crumb {
  const { t, href } = i18n(url);
  return { label: t.ui.breadcrumb.home, href: href('/') };
}

/** Breadcrumb trail of a service landing page: Home › Services › <page>. */
export function serviceCrumbs(id: ServiceId, url: URL): Crumb[] {
  const { t, href } = i18n(url);
  return [homeCrumb(url), { label: t.ui.breadcrumb.services, href: href('/#services') }, { label: t.sections.services[id].pageName }];
}

/** JSON-LD for a service landing page, pointing at the business as the provider. */
export function serviceSchema(opts: {
  id: ServiceId;
  url: URL; // the page (Astro.url), for its language
  serviceType: string;
  description: string;
  minPrice: number;
}): Record<string, unknown> {
  const { t, href } = i18n(opts.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.sections.services[opts.id].pageName,
    serviceType: opts.serviceType,
    description: opts.description,
    url: SITE.url + href(service(opts.id).href),
    provider: { '@id': BUSINESS_ID },
    areaServed: SITE.address.country,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: opts.minPrice, priceCurrency: 'INR' },
    },
  };
}
