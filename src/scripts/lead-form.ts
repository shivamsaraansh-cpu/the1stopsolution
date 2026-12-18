// Contact form (#lead-form in Contact.astro).
//
// Both buttons save the lead to the Google Sheet (LEAD_ENDPOINT) and end on /thank-you,
// which counts the conversion:
//   - "Send on WhatsApp": saves in the background (sendBeacon), opens WhatsApp with the
//     message prefilled, then this tab goes to /thank-you.
//   - "Send enquiry": saves, waits for it to finish, then goes to /thank-you. If saving
//     fails (offline, timeout) it shows an error pointing to WhatsApp and the phone
//     number. If no endpoint is configured yet, it opens the visitor's email app instead.
// Fields are read by their name attribute: fullname, phone, email, business, need, plan,
// message, and the hidden honeypot company_website.

import { LEAD_ENDPOINT, SITE } from '../data/site';
import { getAttribution } from './attribution';
import { saveHandoff } from './lead-handoff';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const form = document.getElementById('lead-form') as HTMLFormElement | null;
const startedAt = performance.now();

/**
 * "98765 43210", "+91 98765-43210", "098765..." → "+919876543210"; other countries need "+".
 * On the international form (`international`) a number without a country code is not
 * assumed to be Indian, so the visitor is asked for the code instead.
 */
export function normalizePhone(raw: string, international = false): string | null {
  const s = raw.replace(/[\s\-().]/g, '');
  if (!international && /^(?:\+?91|0)?[6-9]\d{9}$/.test(s)) return '+91' + s.slice(-10);
  if (/^\+\d{8,15}$/.test(s)) return s;
  if (/^00\d{8,15}$/.test(s)) return '+' + s.slice(2);
  return null;
}

function setError(el: Field, message: string): void {
  const id = el.id + '-error';
  let err = document.getElementById(id);
  if (!err) {
    err = document.createElement('p');
    err.id = id;
    err.className = 'field-error';
    el.insertAdjacentElement('afterend', err);
  }
  err.textContent = message;
  el.setAttribute('aria-invalid', 'true');
  el.setAttribute('aria-describedby', id);
}

function clearError(el: Field): void {
  document.getElementById(el.id + '-error')?.remove();
  el.removeAttribute('aria-invalid');
  el.removeAttribute('aria-describedby');
}

function postLead(payload: Record<string, unknown>, background: boolean): Promise<void> {
  const body = JSON.stringify(payload);
  // text/plain keeps this a "simple" request, which Apps Script accepts without CORS setup.
  if (background && navigator.sendBeacon?.(LEAD_ENDPOINT, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) {
    return Promise.resolve();
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  return fetch(LEAD_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body,
    signal: ctrl.signal,
  })
    .then(() => undefined)
    .finally(() => clearTimeout(timer));
}

if (form) {
  const field = (name: string) => form.elements.namedItem(name) as Field;
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const buttons = form.querySelectorAll<HTMLButtonElement>('button[type=submit]');

  // Plan buttons anywhere on the page pre-select the package
  document.querySelectorAll<HTMLElement>('[data-plan]').forEach((b) =>
    b.addEventListener('click', () => {
      field('plan').value = b.dataset.plan!;
    }),
  );

  ['fullname', 'phone', 'email'].forEach((n) => field(n).addEventListener('input', () => clearError(field(n))));

  // Coming back with the Back button can restore the page mid-submit: re-enable buttons.
  const labels = [...buttons].map((b) => b.innerHTML);
  window.addEventListener('pageshow', () => {
    buttons.forEach((b, i) => {
      b.disabled = false;
      b.innerHTML = labels[i];
    });
  });

  function validate(): { name: string; phone: string; email: string } | null {
    const name = field('fullname').value.trim();
    const phoneRaw = field('phone').value.trim();
    const email = field('email').value.trim();
    const international = form!.dataset.intl !== undefined;
    const phone = normalizePhone(phoneRaw, international);
    const problems: [Field, string][] = [];
    if (!name) problems.push([field('fullname'), 'Please enter your name']);
    if (!phoneRaw) problems.push([field('phone'), 'Please enter your WhatsApp or phone number']);
    else if (!phone)
      problems.push([
        field('phone'),
        international
          ? 'Please enter your number with its country code, e.g. +44 7700 900123'
          : 'Please enter a valid mobile number, e.g. 98765 43210',
      ]);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) problems.push([field('email'), 'Please check your email address']);
    problems.forEach(([el, msg]) => setError(el, msg));
    if (problems.length) {
      problems[0][0].focus();
      return null;
    }
    return { name, phone: phone!, email };
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.hidden = true;
    const submitter = (e as SubmitEvent).submitter as HTMLButtonElement | null;
    const via: 'whatsapp' | 'form' = submitter?.dataset.via === 'form' ? 'form' : 'whatsapp';
    const ok = validate();
    if (!ok) return;

    const business = field('business').value.trim();
    const need = field('need').value;
    const plan = field('plan').value;
    const message = field('message').value.trim();
    const page = location.pathname;

    const text = [
      'New enquiry from ' + form.dataset.source,
      'Name: ' + ok.name,
      'Phone: ' + ok.phone,
      ok.email ? 'Email: ' + ok.email : '',
      business ? 'Business: ' + business : '',
      'Needs: ' + need,
      plan ? 'Package: ' + plan : '',
      message ? 'Details: ' + message : '',
    ]
      .filter(Boolean)
      .join('\n');
    const whatsappUrl = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text);

    const payload = {
      name: ok.name,
      phone: ok.phone,
      email: ok.email,
      business,
      need,
      plan,
      message,
      via,
      page,
      ...getAttribution(),
      site: location.hostname,
      elapsed_ms: Math.round(performance.now() - startedAt),
      company_website: field('company_website').value,
    };
    const handoff = {
      firstName: ok.name.split(/\s+/)[0].slice(0, 40),
      via,
      need,
      plan,
      page,
      whatsappUrl,
      email: ok.email || undefined,
      phone: ok.phone,
    };

    if (via === 'whatsapp') {
      // Open WhatsApp now, inside the click, or the browser blocks the new tab.
      if (LEAD_ENDPOINT) postLead(payload, true).catch(() => {});
      window.open(whatsappUrl, '_blank', 'noopener');
      saveHandoff(handoff);
      location.assign('/thank-you');
      return;
    }

    if (!LEAD_ENDPOINT) {
      location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Website enquiry from ' + ok.name) + '&body=' + encodeURIComponent(text);
      return;
    }
    buttons.forEach((b) => (b.disabled = true));
    if (submitter) submitter.textContent = 'Sending…';
    try {
      await postLead(payload, false);
      saveHandoff(handoff);
      location.assign('/thank-you');
    } catch {
      buttons.forEach((b, i) => {
        b.disabled = false;
        b.innerHTML = labels[i];
      });
      status.textContent = "Sorry, that didn't go through. Please try WhatsApp or call us on " + SITE.phone.display + '.';
      status.hidden = false;
    }
  });
}
