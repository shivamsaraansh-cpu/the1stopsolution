// Text of the page sections that several pages share: services, pricing, how we work, team.
// Keys ending in "Html" may contain markup; everything else is plain text.
import { SITE, inr } from '../../data/site';
import { CURRENCIES } from '../../data/international';
import type { DemoId, IndustryId } from '../../data/demos';
import type { ServiceId } from '../../data/services';
import type { TeamId } from '../../data/team';

export interface Step {
  title: string;
  text: string;
}

export interface ServiceText {
  name: string; // short name used across the site
  for: string;
  summary: string[]; // ticks on the card
  pageName: string; // landing page name in links and the footer
}

export interface DemoText {
  name: string; // kind of business, not the demo's made-up brand
  text: string; // what there is to try in it
}

// The first two steps are the same for every service; the last two describe what actually
// happens for that service, so a page never promises work its plan doesn't include
// (e.g. a monthly lead report on a one-time website build).
const START: Step[] = [
  { title: 'Free consultation', text: 'A 20-minute call or WhatsApp chat about your business, your customers and your goals.' },
  { title: 'Written proposal', text: 'Scope, timeline and a fixed price in writing. Work starts after a booking deposit.' },
];

export const sections = {
  problem: {
    eyebrow: 'Why one team',
    heading: 'A great website with no traffic is a brochure nobody reads.',
    text: [
      "Most small businesses hire a developer for the site, a freelancer for ads and someone else for SEO. When enquiries don't come in, everyone points at someone else.",
      'We do all three, so one team answers for the only number that matters: how many new customers contact you.',
    ],
    badHtml: '<strong>Three vendors:</strong> three quotes, three timelines, and nobody owns the result.',
    goodHtml: '<strong>The 1 Stop Solution:</strong> one plan that covers the build, getting found on Google, and paid ads, with one monthly report you can actually read.',
  },

  services: {
    build: {
      name: 'Build',
      for: 'Websites, online stores and mobile apps',
      summary: [
        'Business websites that load fast on mobile',
        'Shopify and WordPress stores',
        'Android and iOS apps (Flutter, React Native)',
        'Custom web apps, dashboards and API integrations',
      ],
      pageName: 'Website & app development',
    },
    found: {
      name: 'Get found',
      for: 'SEO and local search',
      summary: [
        'Technical SEO audit and fixes',
        'Keyword research and on-page optimisation',
        'Google Business Profile for local searches',
        'Monthly ranking and traffic report',
      ],
      pageName: 'SEO & local search',
    },
    leads: {
      name: 'Get leads',
      for: 'Ads, landing pages and follow-up',
      summary: [
        'Google Ads and Meta (Instagram, Facebook) ads',
        'Landing pages built to convert',
        'Leads sent straight to WhatsApp or your CRM',
        'Cost-per-lead tracking, so you see what works',
      ],
      pageName: 'Google & Meta ads',
    },
  } satisfies Record<ServiceId, ServiceText>,

  serviceCards: {
    eyebrow: 'What we do',
    heading: 'Build it, get it found, fill it with leads.',
    lead: 'Pick one service or let us run the whole thing.',
  },

  /** Demo websites (data/demos.ts). Never call them our work or our clients. */
  demos: {
    eyebrow: 'Demo websites',
    heading: 'See what your website could look like',
    lead: 'These are concept sites we designed for made-up brands. Open one, try it on your phone, and tell us what you like.',
    open: 'Open live demo',
    openLabel: (name: string): string => `Open live demo: ${name} (opens in a new tab)`,
    imageAlt: (name: string): string => `Screenshot of the demo website: ${name}`,
    all: 'See all demos',

    /** On /demos only: links to each industry, and the note below the list. */
    navLabel: 'Demos by industry',
    priceNote: 'The price of your website depends on the pages and features you choose. You get a fixed quote in writing before we start.',
    priceLink: 'See our prices',
    industries: {
      education: 'Education',
      health: 'Health',
      travel: 'Travel',
      'food-fitness': 'Food & fitness',
      'real-estate': 'Real estate',
      events: 'Events',
    } satisfies Record<IndustryId, string>,

    items: {
      'education-coaching-centre': {
        name: 'Coaching centre',
        text: 'Course finder with batches and fees, results board, scholarship estimator and free demo class booking.',
      },
      'education-preschool': {
        name: 'Preschool and daycare',
        text: 'Age calculator that finds the right class, a day at school hour by hour, fees and school visit booking.',
      },
      'health-dental-clinic': {
        name: 'Dental clinic',
        text: 'Treatment price guide, before and after slider, and an appointment picker with time slots.',
      },
      'health-hospital': {
        name: 'Hospital',
        text: 'Departments floor by floor, a doctor finder, health check-ups compared side by side and appointment requests.',
      },
      'travel-tour-operator': {
        name: 'Tour operator',
        text: 'A globe to spin and pick a trip from, day-by-day plans, group dates and a trip cost estimator.',
      },
      'travel-taxi-service': {
        name: 'Taxi service',
        text: 'Fare estimator, cars with per-km rates, popular routes and airport transfers.',
      },
      'restaurant-fine-dining': {
        name: 'Restaurant',
        text: 'A menu that opens like a book, signature dishes, a tasting menu and table booking with time slots.',
      },
      'fitness-gym': {
        name: 'Gym',
        text: 'Class timetable, membership plans, BMI and calorie calculator, and free trial booking.',
      },
      'real-estate-luxury-agency': {
        name: 'Luxury property agency',
        text: 'Property filters, a map, an EMI calculator, and English and Hindi versions.',
      },
      'real-estate-farmland': {
        name: 'Farmhouse plots',
        text: 'A plot map buyers can explore, a gallery and site visit booking.',
      },
      'events-dj-service': {
        name: 'DJ and event management',
        text: 'DJ decks visitors can play in 3D, a stage planner that adds up the price, a calendar of free dates and a rate card.',
      },
    } satisfies Record<DemoId, DemoText>,
  },

  otherServices: {
    eyebrow: 'One team for all of it',
    heading: 'Pair it with the rest of the plan',
    lead: "Add another service whenever you're ready. Same team, same monthly report, one invoice.",
  },

  included: {
    eyebrow: "What's included",
  },

  pricing: {
    eyebrow: 'Pricing',
    heading: 'Clear prices. You always know how you pay.',
    lead: 'Every project starts with a free call and a written quote. Each price below says whether it is one-time, paid in milestones, or monthly.',
    /** Around a starting price. Word order differs: "from ₹9,999", "₹9,999 से शुरू". */
    from: { before: 'from', after: '' },
    /** Link to the international price list. */
    intlHtml: `<strong>Based outside India?</strong> See our prices in ${CURRENCIES.slice(0, -1).join(', ')} or ${CURRENCIES.at(-1)}`,
    fineHtml:
      "Prices are for clients in India and exclude GST where applicable. Ad spend is paid by you, directly to Google or Meta, from your own ad account.<br>Domain, hosting and app store fees are not included. You pay them separately, at the provider's price with no markup from us.",
  },

  payTypes: {
    heading: 'How you pay',
    lead: 'Every quote names one of these three, so there is no confusion later.',
    whenLabel: 'When you pay',
    changeLabel: 'Can it change?',
    items: [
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
    ],
  },

  /** Pricing on the ads page: our fee, setup and ad budget side by side. */
  costs: {
    heading: 'What you pay, and who you pay it to',
    lead: 'Our fee and your ad budget are kept separate, so you always know what the ads cost and what our work costs.',
    fee: {
      title: 'Our management fee',
      unit: '/ month',
      text: "Managing your Google or Meta campaigns, plus a monthly report on leads and cost per lead. Billed in advance. 2-month minimum, then cancel with 15 days' notice.",
    },
    setup: {
      title: 'One-time setup',
      unit: 'once',
      text: 'Covers your landing page, tracking and WhatsApp follow-up. Paid once, with month one.',
    },
    budget: {
      title: 'Your ad budget',
      unit: '/ month',
      text: 'Paid by you directly to Google or Meta, from your own ad account, so you see every rupee. For a local business we suggest at least this much.',
    },
    note: "Your monthly fee is locked for 12 months. It moves to the next tier only if your ad budget grows past your plan's limit for two months in a row.",
  },

  process: {
    eyebrow: 'How we work',
    heading: 'From first call to first lead',
    lead: 'No jargon, no surprise invoices.',
    steps: {
      // Home page and the ads page: build, then run and report every month.
      default: [
        ...START,
        { title: 'Build and launch', text: 'We design, build and set up tracking. You review and approve at each milestone.' },
        { title: 'Measure and grow', text: 'A monthly report on visitors, leads and cost per lead, and a plan for what to improve next.' },
      ],
      // Websites, stores and apps: a one-time build, handed over once paid.
      build: [
        ...START,
        { title: 'Design and build', text: 'We design and build it, and you review it at each stage. Two rounds of revisions are included.' },
        { title: 'Launch and handover', text: 'Once it is paid, the code, domain and admin access are yours. Bug fixes are free for 30 days after launch, or 60 days for apps.' },
      ],
      // SEO: fix the basics, then steady monthly work and a report.
      found: [
        ...START,
        { title: 'Audit and fix', text: 'We audit your site, fix the technical problems, research your keywords and set up your Google Business Profile.' },
        { title: 'Report every month', text: "A monthly report on your rankings and traffic, and what we'll work on next." },
      ],
    },
  },

  team: {
    eyebrow: "Who you'll work with",
    heading: 'Three founders. You talk to us directly.',
    lead: 'No account managers passing messages. The people who plan your project are the people who build and run it.',
    people: {
      saraansh: {
        name: 'Saraansh Verma',
        role: 'Founder · Marketing',
        bio: 'Plans and runs your SEO and ad campaigns, and tracks what each rupee of ad spend brings back.',
      },
      shivam: {
        name: 'Shivam Srivastava',
        role: 'Co-founder · Operations',
        bio: 'Your point of contact for timelines, proposals and billing. Makes sure projects ship when promised.',
      },
      tarun: {
        name: 'Tarun Verma',
        role: 'CTO · Engineering',
        bio: 'Leads design and engineering for every website and app we build, from architecture to launch.',
      },
    } satisfies Record<TeamId, { name: string; role: string; bio: string }>,
  },

  faq: {
    eyebrow: 'FAQ',
    heading: 'Questions people ask before hiring us',
  },

  /** Ways to reach us, on the contact page. */
  contactMethods: {
    eyebrow: 'Reach us directly',
    heading: 'Pick whatever suits you',
    lead: 'You talk to the founders directly, whichever way you get in touch. We reply within 24 hours.',
    whatsapp: { title: 'WhatsApp', text: 'The quickest way to reach us. Send a message, a voice note or your current website link.' },
    call: { title: 'Call', text: `Talk to us directly, ${SITE.hours.display}.` },
    email: { title: 'Email', text: 'For briefs, documents and anything longer.' },
    office: { title: 'Office', link: 'View on Google Maps' },
    follow: 'Follow us for updates and tips',
  },
};
