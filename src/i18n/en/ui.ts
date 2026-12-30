// Text around the page content: header, footer, lead form, cookie banner, contact buttons.
// Keys ending in "Html" may contain markup; everything else is plain text.
import { SITE, type NavId, type Need } from '../../data/site';
import type { LegalSlug } from '../../data/legal';

export const ui = {
  hours: SITE.hours.display as string,

  nav: {
    services: 'Services',
    pricing: 'Pricing',
    how: 'How we work',
    team: 'Team',
    faq: 'FAQ',
    contact: 'Contact',
  } satisfies Record<NavId, string>,

  header: {
    homeLabel: 'The 1 Stop Solution home',
    cta: 'Free consultation',
    ctaMenu: 'Get a free consultation',
    openMenu: 'Open menu',
  },

  /** "Call +91 …" on buttons. */
  callNumber: `Call ${SITE.phone.display}`,

  whatsapp: {
    chat: 'Chat on WhatsApp',
    /** Message already typed in when a visitor opens WhatsApp from the site. */
    text: 'Hi, I found you on the1stopsolution.in and want to discuss a project.',
  },

  /** Round WhatsApp button, and the Call / WhatsApp bar on phones. */
  quickContact: {
    chatLabel: 'Chat with us on WhatsApp',
    barLabel: 'Contact us',
    call: 'Call',
    whatsapp: 'WhatsApp',
  },

  hero: {
    cta: 'Get a free consultation',
  },

  breadcrumb: {
    label: 'Breadcrumb',
    home: 'Home',
    services: 'Services',
  },

  footer: {
    about: 'Your one stop solution for websites, mobile apps, SEO and digital marketing. We build it, get it found and turn visitors into enquiries, all under one roof.',
    services: 'Services',
    explore: 'Explore',
    demos: 'Demo websites',
    international: 'International pricing',
    legal: 'Legal',
    contact: 'Contact',
    rights: 'All rights reserved.',
    cookieSettings: 'Cookie settings',
  },

  /** Footer links to the legal pages, which are in English. */
  legal: {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund & Cancellation',
    disclaimer: 'Disclaimer & Cookies',
  } satisfies Record<LegalSlug, string>,

  /** Label of a social icon, for screen readers. */
  socialLabel: (network: string): string => `${SITE.name} on ${network}`,

  cookies: {
    title: 'Cookies on this site',
    textHtml:
      'We use analytics and advertising cookies to see how visitors find us and which of our ads work. They stay off unless you accept. The site works the same either way. <a href="/disclaimer">Cookie policy</a>',
    reject: 'Reject',
    accept: 'Accept',
  },

  /** Options of "What do you need?". The keys are what is saved with the lead. */
  needs: {
    'New website': 'New website',
    'Mobile app': 'Mobile app',
    'Online store': 'Online store',
    'SEO / Google ranking': 'SEO / Google ranking',
    'Google or Meta ads / more leads': 'Google or Meta ads / more leads',
    'Not sure yet': 'Not sure yet',
  } satisfies Record<Need, string>,

  form: {
    eyebrow: 'Free consultation',
    heading: "Tell us what you need. We'll reply within 24 hours.",
    lead: "Share a few details and we'll come back with ideas and a rough price. No obligation, no spam.",
    ways: { call: 'Call', whatsapp: 'WhatsApp', email: 'Email', office: 'Office', hours: 'Hours' },
    optional: '(optional)',
    name: 'Your name',
    phone: 'WhatsApp / phone',
    phoneIntl: '(with country code)',
    email: 'Email',
    business: 'Business name',
    need: 'What do you need?',
    plan: 'Package',
    planNone: 'Not decided',
    message: 'Anything else?',
    messagePlaceholder: 'Your website link, goals, deadline...',
    /** Label of the hidden anti-spam field. */
    honeypot: 'Leave this empty',
    sendWhatsapp: 'Send on WhatsApp',
    sendForm: 'Send enquiry',
    hint: "WhatsApp opens with your message ready to send. Or send the enquiry here and we'll reply within 24 hours.",
    noteHtml: 'We only use your details to reply to you. See our <a href="/privacy">Privacy Policy</a>.',

    /** Used by scripts/lead-form.ts: errors, and the WhatsApp message the visitor sends us. */
    script: {
      nameRequired: 'Please enter your name',
      phoneRequired: 'Please enter your WhatsApp or phone number',
      phoneInvalid: 'Please enter a valid mobile number, e.g. 98765 43210',
      phoneInvalidIntl: 'Please enter your number with its country code, e.g. +44 7700 900123',
      emailInvalid: 'Please check your email address',
      sending: 'Sending…',
      failed: `Sorry, that didn't go through. Please try WhatsApp or call us on ${SITE.phone.display}.`,
      message: {
        from: 'New enquiry from', // followed by the page's address
        name: 'Name',
        phone: 'Phone',
        email: 'Email',
        business: 'Business',
        needs: 'Needs',
        package: 'Package',
        details: 'Details',
      },
    },
  },
};
