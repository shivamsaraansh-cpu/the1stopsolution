// Google Tag Manager events. GTM only loads on the prod domain (see Base.astro); on other
// hosts the events still go into window.dataLayer, which is handy for testing.

export function track(event: string, params: Record<string, unknown> = {}): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Where on the page a link is: "header", "footer", "floating_button", "mobile_bar", or the section. */
function clickLocation(a: HTMLAnchorElement): string {
  if (a.classList.contains('wa-float')) return 'floating_button';
  if (a.closest('.contact-bar')) return 'mobile_bar';
  if (a.closest('header')) return 'header';
  if (a.closest('footer')) return 'footer';
  const section = a.closest('section');
  return section?.id || section?.classList[0] || 'page';
}

/**
 * Sends a "contact_click" event for every WhatsApp, phone and email link click,
 * e.g. { method: 'whatsapp', click_location: 'hero' }. Form submits are tracked
 * separately as "generate_lead" on the thank-you page.
 * Social profile links (data-social, SocialLinks.astro) send "social_click" instead,
 * e.g. { network: 'instagram', click_location: 'footer' }, so they never count as contacts.
 * Links to our demo sites (data-demo, Demos.astro) send "demo_click",
 * e.g. { demo: 'real-estate-farmland', click_location: 'demos' }.
 */
export function trackContactClicks(): void {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a) return;
    if (a.dataset.social) {
      track('social_click', { network: a.dataset.social, click_location: clickLocation(a) });
      return;
    }
    if (a.dataset.demo) {
      track('demo_click', { demo: a.dataset.demo, click_location: clickLocation(a) });
      return;
    }
    const href = a.getAttribute('href') || '';
    const method = href.startsWith('https://wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'phone' : href.startsWith('mailto:') ? 'email' : null;
    if (method) track('contact_click', { method, click_location: clickLocation(a) });
  });
}
