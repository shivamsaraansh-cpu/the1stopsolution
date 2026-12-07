// Passes a submitted lead from the form to /thank-you inside this browser tab
// (sessionStorage), so personal details never appear in the URL, where analytics
// would record them.

const KEY = 't1s_lead';

export interface LeadHandoff {
  firstName: string;
  via: 'whatsapp' | 'form';
  need: string;
  plan: string;
  page: string;
  whatsappUrl: string; // the prefilled message, for the "Open WhatsApp" button
  email?: string; // for Google Ads enhanced conversions; removed once counted
  phone?: string; // E.164, same purpose
  counted?: boolean; // generate_lead already sent, so a refresh doesn't count twice
}

export function saveHandoff(lead: LeadHandoff): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(lead));
  } catch {}
}

export function readHandoff(): LeadHandoff | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || 'null');
  } catch {
    return null;
  }
}
