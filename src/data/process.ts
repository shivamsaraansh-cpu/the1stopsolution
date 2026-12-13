// "How we work" steps. The first two are the same for every service; the last two
// describe what actually happens for that service, so a page never promises work its
// plan doesn't include (e.g. a monthly lead report on a one-time website build).

export interface Step {
  title: string;
  text: string;
}

const START: Step[] = [
  { title: 'Free consultation', text: 'A 20-minute call or WhatsApp chat about your business, your customers and your goals.' },
  { title: 'Written proposal', text: 'Scope, timeline and a fixed price in writing. Work starts after a booking deposit.' },
];

export const PROCESS = {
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
} satisfies Record<string, Step[]>;
