/**
 * Lead capture for the1stopsolution.in
 *
 * Receives enquiries from the website's contact form, adds a row to the "Leads" sheet
 * and emails a notification. Paste this whole file into the Sheet's Apps Script editor
 * (Extensions → Apps Script) and deploy it as a web app. See README.md next to this file.
 *
 * The notification address is NOT stored in this file (it's in the git repo): set it in
 * Apps Script → Project Settings → Script properties as NOTIFY_EMAIL. If it's missing,
 * notifications go to the Google account that owns the script.
 *
 * After changing this code, publish it with Deploy → Manage deployments → Edit (pencil) →
 * Version: "New version" → Deploy. That keeps the same web app URL. "New deployment"
 * would create a different URL and the website would keep sending to the old one.
 */

const SHEET_NAME = 'Leads';
const TIME_ZONE = 'Asia/Kolkata';
const MIN_FILL_MS = 1500; // submits faster than this are treated as bots
const DUPLICATE_WINDOW_S = 60; // same phone again within this many seconds is ignored
const STATUSES = ['New', 'Contacted', 'Qualified', 'Won', 'Lost'];

// [column header, key in the JSON the website sends, max length]
const COLUMNS = [
  ['Received', null, 0],
  ['Status', null, 0],
  ['Name', 'name', 100],
  ['Phone', 'phone', 20],
  ['Email', 'email', 150],
  ['Business', 'business', 150],
  ['Need', 'need', 100],
  ['Package', 'plan', 100],
  ['Message', 'message', 2000],
  ['Sent via', 'via', 20],
  ['Page', 'page', 200],
  ['Landing page', 'landing_page', 500],
  ['Referrer', 'referrer', 500],
  ['utm_source', 'utm_source', 200],
  ['utm_medium', 'utm_medium', 200],
  ['utm_campaign', 'utm_campaign', 200],
  ['utm_term', 'utm_term', 200],
  ['utm_content', 'utm_content', 200],
  ['gclid', 'gclid', 300],
  ['gbraid', 'gbraid', 300],
  ['wbraid', 'wbraid', 300],
  ['fbclid', 'fbclid', 300],
  ['Site', 'site', 100],
  // Rows are written by position: add new columns at the end, never in the middle.
  ['Language', 'language', 10],
];

/** Website form submissions arrive here. */
function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return reply_({ ok: false, error: 'bad json' });
  }

  // Spam checks. Bots get an "ok" so they don't learn what was checked.
  if (data.company_website) return reply_({ ok: true });
  if (typeof data.elapsed_ms === 'number' && data.elapsed_ms < MIN_FILL_MS) return reply_({ ok: true });

  const name = clean_(data.name, 100);
  const phone = clean_(data.phone, 20);
  if (!name || !/^\+?\d{8,15}$/.test(phone)) return reply_({ ok: false, error: 'missing name or phone' });

  // Ignore an accidental double submit (e.g. both buttons pressed).
  const cache = CacheService.getScriptCache();
  const dupKey = 'lead:' + phone;
  if (cache.get(dupKey)) return reply_({ ok: true, duplicate: true });
  cache.put(dupKey, '1', DUPLICATE_WINDOW_S);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const row = COLUMNS.map(([header, key, max]) => {
      if (header === 'Received') return new Date();
      if (header === 'Status') return 'New';
      return safeCell_(clean_(data[key], max));
    });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  try {
    notify_(data);
  } catch (err) {
    // The lead is saved even if the email fails (e.g. daily quota reached).
    console.error('Notification failed: ' + err);
  }
  return reply_({ ok: true });
}

/** Opening the web app URL in a browser shows this, to check the deployment works. */
function doGet() {
  return ContentService.createTextOutput('Lead capture is running.');
}

/**
 * Run once from the editor (select "setup" → Run). It creates the Leads sheet with
 * headers, sets the time zone, and asks for the permissions the script needs.
 */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(TIME_ZONE);
  const sheet = getSheet_();
  const statusRule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  sheet.getRange(2, 2, sheet.getMaxRows() - 1, 1).setDataValidation(statusRule);
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('dd mmm yyyy, h:mm am/pm');
}

/** Run from the editor to check the notification email arrives. */
function sendTestNotification() {
  notify_({
    name: 'Test Lead',
    phone: '+919999900000',
    email: '',
    need: 'New website',
    plan: '',
    message: 'This is a test from the Apps Script editor.',
    via: 'test',
    page: '/',
  });
}

// ---------- helpers ----------

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }
  if (sheet.getLastRow() === 0) {
    const headers = COLUMNS.map((c) => c[0]);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function notify_(data) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || Session.getEffectiveUser().getEmail();
  if (!to) return;
  const name = clean_(data.name, 100);
  const need = clean_(data.need, 100);
  const phone = clean_(data.phone, 20);
  const email = clean_(data.email, 150);
  const lines = [
    'New enquiry from the1stopsolution.in' + (data.page && data.page !== '/' ? clean_(data.page, 200) : ''),
    '',
    'Name: ' + name,
    'Phone: ' + phone,
    email ? 'Email: ' + email : null,
    data.business ? 'Business: ' + clean_(data.business, 150) : null,
    'Needs: ' + need,
    data.plan ? 'Package: ' + clean_(data.plan, 100) : null,
    data.message ? 'Details: ' + clean_(data.message, 2000) : null,
    data.language ? 'Language: ' + clean_(data.language, 10) : null,
    'Sent via: ' + clean_(data.via, 20),
    data.utm_campaign ? 'Campaign: ' + clean_(data.utm_campaign, 200) : null,
    data.gclid ? 'From a Google ad (gclid recorded)' : null,
    '',
    'Reply on WhatsApp: https://wa.me/' + phone.replace(/\D/g, ''),
    'Open the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  ].filter((l) => l !== null); // null = optional field not given
  const options = { name: 'the1stopsolution.in leads' };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) options.replyTo = email;
  MailApp.sendEmail(to, ('New lead: ' + name + ' – ' + need).replace(/[\r\n]+/g, ' '), lines.join('\n'), options);
}

function clean_(value, max) {
  if (value === undefined || value === null) return '';
  return String(value).trim().slice(0, max || 200);
}

/** Stops text like "=HYPERLINK(...)" or "+91..." being read as a formula or number. */
function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
