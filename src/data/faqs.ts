import { inr } from './site';
import { PRICES } from './plans';

// Every answer here comes from the Terms and Refund policy. The home page shows all of
// them in this order; service pages pick the relevant ones by id.

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    id: 'one-time-or-monthly',
    q: 'Is the price one-time or monthly?',
    a: 'It depends on the service, and every quote says which. Websites, online stores and apps have a one-time price. Ads management, SEO and care plans are monthly. Nothing renews or repeats unless your quote says "monthly".',
  },
  {
    id: 'payments',
    q: 'How do payments work?',
    a: `We agree the scope and price in writing first, and work starts once the booking payment is received. Jobs under ${inr(15000)} are paid upfront. Websites and stores are 50% to book and 50% before launch. Apps, custom builds and any other project above ${inr(100000)} are paid in four milestones (30%, 30%, 30%, 10%), each due after you approve the stage before it. Projects above ${inr(350000)} are split into six smaller stages about a month apart, so you never pay far ahead of the work. Monthly services are billed in advance.`,
  },
  {
    id: 'price-increase',
    q: 'Will my price go up later?',
    a: "A one-time price never changes for the scope we agreed. A monthly price is locked for 12 months; after that we review it once a year and give you 30 days' written notice of any change. For ads management, the fee moves to the next tier only if your ad budget grows past your plan's limit for two months in a row.",
  },
  {
    id: 'scope-changes',
    q: "What if I want changes after we've agreed the scope?",
    a: `Each package includes two rounds of revisions. Anything new, such as extra pages, screens or features, is quoted in writing at ${inr(PRICES.hourly)} per hour, and we only start once you approve it. You will never find an extra on your invoice that you did not agree to.`,
  },
  {
    id: 'not-included',
    q: 'What is not included in the price?',
    a: 'GST where applicable, your ad budget, and third-party costs: domain, hosting, paid themes or plugins, payment gateway charges, and app store accounts (Google Play is a $25 one-time fee and Apple is $99 a year, both set by them). We bill these at cost with no markup, or you can pay the provider directly.',
  },
  {
    id: 'ad-spend',
    q: 'Is ad spend included in your packages?',
    a: `No. Your Google and Meta ad budget is paid by you directly to the platform, so you keep full control and see every rupee. Our fee covers setup, management and reporting. For a local business we suggest an ad budget of at least ${inr(PRICES.adBudget)} a month.`,
  },
  {
    id: 'after-launch',
    q: 'What happens after my website or app goes live?',
    a: `Bug fixes are free for 30 days after a website launches and 60 days after an app launches. After that you can manage it yourself or take an optional care plan, from ${inr(PRICES.websiteCare)} a month for websites and ${inr(PRICES.appCare)} a month for apps.`,
  },
  {
    id: 'care-plan',
    q: 'What does the care plan include? Does it cover new features?',
    a: 'The care plan keeps what we built running: software and security updates, backups, uptime monitoring, bug fixes, and up to 2 hours a month of small content edits such as text, images and prices. For apps it also covers updates needed for new Android and iOS versions and app store rules. It does not cover new pages, new features or redesigns; we quote those separately before starting. Hosting and domain charges are also separate.',
  },
  {
    id: 'ownership',
    q: 'Who owns the website, code and accounts?',
    a: 'You do. Once the project is fully paid, the custom code, designs, domain and admin access are transferred to you.',
  },
  {
    id: 'google-guarantee',
    q: 'Can you guarantee first place on Google?',
    a: 'No honest agency can, because Google controls its rankings. What we do promise is proven SEO work and a clear monthly report showing rankings, traffic and leads.',
  },
  {
    id: 'cancel-monthly',
    q: 'Can I cancel a monthly service?',
    a: "Yes. Monthly services have a short minimum term (2 months for ads, 3 months for SEO and care plans) because results take time to show. After that you can pause or cancel with 15 days' written notice before the next billing date.",
  },
  {
    id: 'other-city',
    q: "Can we work together if we're in a different city?",
    a: "Yes. Everything from the first call to launch and monthly reports happens over video calls, WhatsApp and email, so it doesn't matter where your business is based.",
  },
  {
    id: 'outside-india',
    q: 'Do you work with clients outside India?',
    a: 'Yes. We build websites, stores and apps and run SEO and ads for businesses and agencies abroad. We quote in US dollars, British pounds, euros or UAE dirhams, and accept international bank transfer or Wise. Our international prices are on the International pricing page, linked under our prices and in the footer.',
  },
];

/** FAQs by id, in the order given. Throws on a typo so a missing FAQ fails the build. */
export function faqsById(ids: string[]): Faq[] {
  return ids.map((id) => {
    const f = FAQS.find((x) => x.id === id);
    if (!f) throw new Error(`Unknown FAQ id: ${id}`);
    return f;
  });
}
