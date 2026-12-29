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
//
// Everything the visitor reads (errors, the WhatsApp message) is in the page's language and
// comes from the page itself (#lead-form-text, written by Contact.astro). What is saved
// (`need`, `plan`) is always in English: the options' values, not their labels.

import { LEAD_ENDPOINT, SITE } from '../data/site';
import { getAttribution } from './attribution';
import { saveHandoff } from './lead-handoff';
import { normalizePhone } from './phone';
import type { Messages } from '../i18n';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const form = document.getElementById('lead-form') as HTMLFormElement | null;
const startedAt = performance.now();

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
  const text: Messages['ui']['form']['script'] = JSON.parse(document.getElementById('lead-form-text')!.textContent!);
  const field = (name: string) => form.elements.namedItem(name) as Field;
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const thanksPage = form.dataset.thanks!; // /thank-you in the page's language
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
    if (!name) problems.push([field('fullname'), text.nameRequired]);
    if (!phoneRaw) problems.push([field('phone'), text.phoneRequired]);
    else if (!phone)
      problems.push([
        field('phone'),
        international ? text.phoneInvalidIntl : text.phoneInvalid,
      ]);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) problems.push([field('email'), text.emailInvalid]);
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

    // The visitor sends this message themselves, so it uses the labels they saw.
    const label = (name: string) => (field(name) as HTMLSelectElement).selectedOptions[0].text;
    const m = text.message;
    const whatsappText = [
      `${m.from} ${form.dataset.source}`,
      `${m.name}: ${ok.name}`,
      `${m.phone}: ${ok.phone}`,
      ok.email ? `${m.email}: ${ok.email}` : '',
      business ? `${m.business}: ${business}` : '',
      `${m.needs}: ${label('need')}`,
      plan ? `${m.package}: ${label('plan')}` : '',
      message ? `${m.details}: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const whatsappUrl = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(whatsappText);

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
      language: document.documentElement.lang,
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
      location.assign(thanksPage);
      return;
    }

    if (!LEAD_ENDPOINT) {
      location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Website enquiry from ' + ok.name) + '&body=' + encodeURIComponent(whatsappText);
      return;
    }
    buttons.forEach((b) => (b.disabled = true));
    if (submitter) submitter.textContent = text.sending;
    try {
      await postLead(payload, false);
      saveHandoff(handoff);
      location.assign(thanksPage);
    } catch {
      buttons.forEach((b, i) => {
        b.disabled = false;
        b.innerHTML = labels[i];
      });
      status.textContent = text.failed;
      status.hidden = false;
    }
  });
}
