// Text used on one page only, including its title and description for search results.
// `titleHtml` is the headline: the words in <em> are highlighted.
import { SITE, inr } from '../../data/site';
import { PRICES } from '../../data/plans';

export const pages = {
  home: {
    meta: {
      title: 'The 1 Stop Solution | Websites, Apps, SEO & Lead Generation',
      description:
        'Fast websites and apps for small businesses, plus the Google, Meta and SEO campaigns that bring in enquiries. Fixed quotes. Working across India.',
      ogTitle: 'The 1 Stop Solution | Websites and apps that bring you customers',
      ogDescription: 'One team for your website, app, SEO and ads. Fixed quotes before we start.',
    },
    hero: {
      eyebrow: 'Websites · Apps · SEO · Ads',
      titleHtml: 'Websites and apps that <em>bring you customers</em>, not just visitors.',
      lead: `We build your website or app, then run the Google, Meta and SEO campaigns that turn it into calls, WhatsApp messages and sales. One team, one plan, one invoice. Packages start at ${inr(PRICES.kickstart)}.`,
      promises: ['Fixed written quote before we start', 'You own the code, domain and ad accounts', 'Reply within 24 hours'],
    },
  },

  /** /website-development */
  build: {
    meta: {
      title: 'Website & App Development | Fixed Quotes | The 1 Stop Solution',
      description: `Business websites from ${inr(PRICES.website)}, online stores from ${inr(PRICES.store)}, and Android and iOS apps. Fixed written quote, and you own everything once it's paid.`,
      ogTitle: 'Websites and apps built to bring in enquiries | The 1 Stop Solution',
      ogDescription: `Business websites from ${inr(PRICES.website)}, online stores and mobile apps. Fixed written quote before we start.`,
      serviceType: 'Website and mobile app development',
    },
    hero: {
      eyebrow: 'Build · Websites, stores and apps',
      titleHtml: 'Websites and apps <em>built to bring in enquiries</em>, not just look good.',
      lead: `Business websites from ${inr(PRICES.website)}, online stores from ${inr(PRICES.store)}, and Android and iOS apps from ${inr(PRICES.app)}. You get a fixed written quote before we start, and you own the code, domain and admin access once it's paid.`,
      promises: ['Fixed written quote before we start', 'Mobile-first, with a WhatsApp button', 'Free bug fixes after launch'],
      whatsapp: 'Hi, I found you on the1stopsolution.in and want to discuss a website or app.',
    },
    included: {
      heading: 'Everything you need to sell online',
      lead: "Pick what fits your business. Every website is mobile-first with basic SEO included, and everything we build is handed over to you once it's paid.",
      items: [
        {
          title: 'Business websites',
          for: 'For businesses that need enquiries from their site',
          ticks: [
            `Up to 5 pages from ${inr(PRICES.website)}, or up to 10 pages with a blog from ${inr(PRICES.websiteBlog)}`,
            'Mobile-first design that loads fast on mobile',
            'WhatsApp button and basic SEO included',
            'Two rounds of revisions included',
          ],
        },
        {
          title: 'Online stores',
          for: 'Shopify and WooCommerce',
          ticks: [
            `Online store from ${inr(PRICES.store)}`,
            'Mobile-first design and WhatsApp button included',
            'Payment gateway, theme and plugin costs billed at cost, with no markup',
            'You own the store, domain and admin access once paid',
          ],
        },
        {
          title: 'Mobile apps',
          for: 'Android and iOS, built with Flutter or React Native',
          ticks: [
            `Apps from ${inr(PRICES.app)}, fixed price after a free scoping call`,
            'Paid in milestones, each due after you approve the stage before',
            'Free bug fixes for 60 days after launch',
            `Optional app care plan from ${inr(PRICES.appCare)} / month`,
          ],
        },
        {
          title: 'Custom web apps',
          for: 'Dashboards, portals and integrations',
          ticks: [
            'Custom web apps, dashboards and API integrations',
            'One dedicated point of contact',
            'You review and approve at each milestone',
            'Custom code transferred to you once fully paid',
          ],
        },
      ],
    },
    pricing: {
      heading: 'Fixed prices, agreed in writing',
      lead: 'Every build starts with a free call and a written quote. The price is fixed for the agreed scope, and anything extra is quoted before we start.',
    },
    processHeading: 'From first call to launch',
    faqHeading: 'Questions about websites and apps',
    contactHeading: "Tell us about your website or app. We'll reply within 24 hours.",
  },

  /** /seo-services */
  found: {
    meta: {
      title: 'SEO & Local SEO Services | The 1 Stop Solution',
      description: `Technical SEO, keyword research and Google Business Profile setup, with a ranking and traffic report every month. Local SEO from ${inr(PRICES.monthly)}/month.`,
      ogTitle: 'SEO that helps you show up when customers search | The 1 Stop Solution',
      ogDescription: `SEO and local search from ${inr(PRICES.monthly)}/month, with a clear monthly report. Start from ${inr(PRICES.kickstart)} with Digital Kickstart.`,
      serviceType: 'Search engine optimisation',
    },
    hero: {
      eyebrow: 'Get found · SEO and local search',
      titleHtml: 'SEO that helps you show up when customers <em>search for what you sell</em>.',
      lead: `We fix your site's technical SEO, target the words your customers actually search for, and set up your Google Business Profile so you show up in Maps and local results. Local SEO from ${inr(PRICES.monthly)} a month, or start with a one-time ${inr(PRICES.kickstart)} Kickstart.`,
      promises: ['Monthly ranking and traffic report', 'Price locked for 12 months', 'No fake ranking guarantees'],
      whatsapp: 'Hi, I found you on the1stopsolution.in and want to discuss SEO for my business.',
    },
    included: {
      heading: 'SEO work you can see in a monthly report',
      lead: "No jargon. Every month you see where you rank, how much traffic Google sends you, and what we'll work on next.",
      items: [
        {
          title: 'Technical SEO',
          for: 'Make sure Google can read your site',
          ticks: ['Technical SEO audit of your site', 'Fixes for the problems the audit finds', 'SEO audit report included in Digital Kickstart'],
        },
        {
          title: 'Keywords and on-page',
          for: 'Rank for what customers type',
          ticks: ['Keyword research for your services and area', 'On-page optimisation of titles, headings and content', 'Pages matched to what people search for'],
        },
        {
          title: 'Local search',
          for: 'Google Maps and "near me" searches',
          ticks: ['Google Business Profile set up for Maps and local search', 'Monthly ranking and traffic report'],
        },
      ],
    },
    pricing: {
      heading: 'Start small, or go monthly',
      lead: 'Kickstart is a one-time setup with no monthly fee. Local SEO is monthly, because rankings take steady work.',
    },
    processHeading: 'From first call to first ranking report',
    faqHeading: 'Questions about SEO',
    contactHeading: 'Want to rank higher? Tell us about your business.',
  },

  /** /google-ads-management */
  leads: {
    meta: {
      title: 'Google Ads & Meta Ads Management | The 1 Stop Solution',
      description: `Google and Meta ads set up and managed, with leads sent to your WhatsApp and a monthly cost-per-lead report. From ${inr(PRICES.monthly)}/month, plus your ad spend.`,
      ogTitle: 'Google and Meta ads that bring calls and WhatsApp enquiries | The 1 Stop Solution',
      ogDescription: `Google and Meta ads managed from ${inr(PRICES.monthly)}/month, with a monthly cost-per-lead report.`,
      serviceType: 'Pay-per-click advertising management',
    },
    hero: {
      eyebrow: 'Get leads · Google and Meta ads',
      titleHtml: 'Google and Meta ads that bring <em>calls and WhatsApp enquiries</em>, not just clicks.',
      lead: `We set up and run your Google and Meta (Instagram, Facebook) ads, build the landing page, and send every lead straight to your WhatsApp or CRM. Management from ${inr(PRICES.monthly)} a month, and a report every month on what each lead cost you.`,
      promises: ['Ad spend stays in your own ad account', 'Cost per lead reported monthly', 'Price locked for 12 months'],
      whatsapp: 'Hi, I found you on the1stopsolution.in and want to discuss Google or Meta ads.',
    },
    included: {
      heading: 'Everything between the ad and the enquiry',
      lead: "Clicks don't pay the bills. We set up the whole path from ad to enquiry, and measure what each lead costs.",
      items: [
        {
          title: 'Google and Meta ads',
          for: 'Search, Instagram and Facebook',
          ticks: ['Google Ads for people searching for what you sell', 'Meta ads on Instagram and Facebook', 'Campaigns run from your own ad accounts'],
        },
        {
          title: 'Landing page and tracking',
          for: 'Included in the one-time setup',
          ticks: ['A landing page built to convert', 'Conversion tracking, so you see which ads bring leads', 'WhatsApp follow-up set up for new leads'],
        },
        {
          title: 'Leads and reporting',
          for: 'Know exactly what you get',
          ticks: ['Leads sent straight to WhatsApp or your CRM', 'Cost-per-lead tracking, so you see what works', 'A monthly report on leads and cost per lead'],
        },
      ],
    },
    faqHeading: 'Questions about ads',
    contactHeading: 'Want more enquiries? Tell us about your business.',
  },

  /** /demos */
  demos: {
    meta: {
      title: 'Demo Websites for Every Kind of Business | The 1 Stop Solution',
      description:
        'Open live demo websites for coaching centres, preschools, clinics, hospitals, restaurants, gyms, travel, taxis, real estate and events. Tell us which you like.',
      ogTitle: 'Demo websites for businesses like yours | The 1 Stop Solution',
      ogDescription: 'Live demos for clinics, coaching centres, restaurants, gyms, travel, real estate and events. Open one and try it.',
    },
    hero: {
      eyebrow: 'Demo websites',
      titleHtml: 'Demo websites for <em>businesses like yours</em>.',
      lead: "These are concept sites we designed to show what's possible. The brands are made up, but the sites work: open one on your phone, try it, and tell us which one you like.",
      promises: ['Fixed written quote before we start', 'You own the code and domain once paid', 'Reply within 24 hours'],
      whatsapp: 'Hi, I saw the demo websites on the1stopsolution.in and want a website for my business.',
    },
    contactHeading: 'Like one of these? Tell us which one.',
  },

  /** /contact */
  contact: {
    meta: {
      title: 'Contact Us | WhatsApp, Call or Email | The 1 Stop Solution',
      description: `WhatsApp or call ${SITE.phone.display}, email ${SITE.email}, or send your details. We reply within 24 hours. ${SITE.hours.display}.`,
      ogTitle: 'Contact The 1 Stop Solution',
      ogDescription: 'WhatsApp, call or email us, or send your details. We reply within 24 hours.',
    },
    hero: {
      eyebrow: 'Contact',
      titleHtml: 'Talk to the people who will <em>build and run it</em>.',
      lead: "Tell us about your business and what you need. We'll reply within 24 hours with ideas and a rough price. WhatsApp, call, email or the form below: whichever suits you.",
      promises: ['Reply within 24 hours', `Open ${SITE.hours.display}`, 'Free consultation, no obligation'],
      cta: 'Send us your details',
    },
    formHeading: "Send us your details. We'll reply within 24 hours.",
    faqHeading: 'Before you get in touch',
  },

  /** /thank-you, after the lead form is sent */
  thanks: {
    meta: {
      title: 'Thank you | The 1 Stop Solution',
      description: "Thanks for your enquiry. We'll reply within 24 hours.",
    },
    eyebrow: 'Enquiry received',
    /** The visitor's name is added to the empty <span>, as ", Asha". */
    titleHtml: "Thanks<span data-lead-name></span>, <em>we've got your details</em>.",
    lead: "We'll reply within 24 hours on WhatsApp or a call, with ideas and a rough price. No obligation, no spam.",
    whatsappNoteHtml: '<strong>WhatsApp should have opened with your message.</strong> If it didn\'t, tap "Open WhatsApp" below to send it, or just wait for our reply.',
    openWhatsapp: 'Open WhatsApp',
    next: {
      eyebrow: 'What happens next',
      heading: 'From your enquiry to a fixed quote',
      steps: [
        { title: 'We read your details', text: 'One of the founders looks at your business and what you need, not an account manager.' },
        { title: 'We reply within 24 hours', text: 'On WhatsApp or a call, to set up a free 20-minute consultation at a time that suits you.' },
        { title: 'You get a written proposal', text: 'Scope, timeline and a fixed price in writing. Nothing starts until you approve it.' },
      ],
    },
  },
};
