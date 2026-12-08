// The legal pages (/privacy, /terms, /refund, /disclaimer). The footer and the row of
// links at the top of each legal page render from this list. A new policy needs an
// entry here and a page at src/pages/<slug>.astro using the Legal layout.

export const LEGAL = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    label: 'Privacy Policy',
    description: 'How The 1 Stop Solution collects, stores and uses your personal information, including enquiries sent through our website, and how to access or delete your data.',
  },
  {
    slug: 'terms',
    title: 'Terms & Conditions of Service',
    label: 'Terms & Conditions',
    description: 'Terms for hiring The 1 Stop Solution: scope of work, payment terms and invoicing, intellectual property, client obligations and governing law.',
  },
  {
    slug: 'refund',
    title: 'Cancellation & Refund Policy',
    label: 'Refund & Cancellation',
    description: 'How cancellations and refunds work for development projects and for digital marketing, SEO and ads services at The 1 Stop Solution.',
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer & Cookie Policy',
    label: 'Disclaimer & Cookies',
    description: 'Marketing and performance disclaimer, cookie and local storage policy, and external links policy of The 1 Stop Solution.',
  },
] as const;

export type LegalSlug = (typeof LEGAL)[number]['slug'];
