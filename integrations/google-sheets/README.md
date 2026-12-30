# Lead capture: Google Sheet + email notification

The website's contact form sends every enquiry to a small Google Apps Script web app
([`lead-capture.gs`](lead-capture.gs)). The script adds a row to a Google Sheet and emails
the team. It's free, there's no server, and the data stays in your Google Drive.

```
Visitor submits form ──▶ Apps Script web app ──▶ Row in "Leads" sheet
        │                                    └─▶ Email to NOTIFY_EMAIL
        └──▶ /thank-you page (or /hi/thank-you) ──▶ "generate_lead" event ──▶ GTM ──▶ GA4 + Google Ads
```

## Part 1: Create the Sheet and the web app (about 10 minutes)

Do this signed in to the Google account that should own the leads.

1. **Create the Sheet.** Go to [sheets.new](https://sheets.new) and name it e.g.
   *the1stopsolution.in – Leads*.
2. **Open Apps Script.** In the Sheet: **Extensions → Apps Script**. A new tab opens with a
   file called `Code.gs`.
3. **Paste the code.** Delete everything in `Code.gs`, paste the full contents of
   [`lead-capture.gs`](lead-capture.gs), and press **Save** (💾 or Cmd/Ctrl+S). Click
   "Untitled project" at the top and rename it to **Lead capture**.
4. **Set the notification email.** Click **Project Settings** (⚙️ in the left bar) → scroll
   to **Script properties** → **Add script property**:
   - Property: `NOTIFY_EMAIL`
   - Value: the address that should get an email for every new lead

   Click **Save script properties**. (It's kept here, not in the code, so the address
   never ends up in the git repo. Several addresses can go in one value, separated by
   commas.)
5. **Run setup once.** Back in the **Editor** (`<>` in the left bar), pick **`setup`** in
   the function dropdown next to ▷ Run, then click **Run**. Google asks for permission:
   - **Review permissions** → choose your account.
   - You'll see *"Google hasn't verified this app"*. That's normal for your own script:
     click **Advanced → Go to Lead capture (unsafe) → Allow**.

   The Sheet now has a **Leads** tab with column headers, a Status dropdown and India time.
6. **Test the email.** Pick **`sendTestNotification`** in the dropdown → **Run**. Check the
   inbox (and spam) for "New lead: Test Lead – New website".
7. **Deploy as a web app.** Click **Deploy → New deployment** → ⚙️ next to "Select type" →
   **Web app**, then:
   - Description: `Website lead form`
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy** (authorize again if asked).
8. **Copy the Web app URL.** It looks like
   `https://script.google.com/macros/s/AKfycb…/exec`. Open it in a browser tab: it should
   say **"Lead capture is running."**
9. **Put the URL in the site.** Paste it into `LEAD_ENDPOINT` in
   [`src/data/site.ts`](../../src/data/site.ts) (replacing `''`), or send it to whoever
   maintains the site. Until it's set, "Send enquiry" falls back to opening the visitor's
   email app.

"Who has access: Anyone" only means anyone can *send* a lead to the script, which the
website needs. Nobody can read the Sheet unless you share it. The script drops spam
(a hidden honeypot field, forms submitted in under 1.5 seconds) and ignores the same phone
number twice within a minute.

### Changing the script later

After editing the code: **Deploy → Manage deployments → ✏️ Edit → Version: New version →
Deploy**. This keeps the same URL. Don't use "New deployment", which creates a new URL the
website doesn't know about.

### Adding a column to a Sheet that is already in use

The script writes each row by position and only creates headers in an empty Sheet, so for a
new column (such as **Language**):

1. Check that nobody has added their own columns to the right of the last one (**Site**). If
   they have, move them to another tab first, or the new value would land in them.
2. Type the new header, `Language`, in the first empty cell of row 1, right after **Site**.
3. Paste the new `lead-capture.gs` and publish it as a **new version** (above).

The website can go live before this: until the script is updated, it ignores the new value.

### Limits

A free Gmail account can send about 100 notification emails a day; Google Workspace
allows 1,500. If the limit is hit, leads are still saved to the Sheet, just without the
email.

## The Sheet

One row per lead. The columns you'll use most:

| Column | What it is |
|---|---|
| Status | `New` → `Contacted` → `Qualified` → `Won` / `Lost`. Update it as you go. |
| Name, Phone, Email, Business, Need, Package, Message | What the visitor entered. Phone is normalized, e.g. `+919876543210`. |
| Sent via | `whatsapp` (they also opened WhatsApp) or `form` ("Send enquiry"). |
| Page | Page the form was sent from. |
| Landing page, Referrer, utm_*, gclid, gbraid, wbraid, fbclid | How they first reached the site, kept for 90 days. A `gclid` means a Google ad click. |
| Site | `the1stopsolution.in` for real leads; test leads from the dev site or your laptop show another hostname. |
| Language | Language of the page the form was on: `en` or `hi`. Need and Package are always saved in English; the message is as the visitor typed it. |

Keep the Status column up to date. Later you can upload `Won` leads with their `gclid` to
Google Ads (offline conversion import), so Ads optimizes for paying clients, not just form
fills.

## Part 2: Google Tag Manager (conversion tracking)

GTM only loads on the live domain (the1stopsolution.in), so test with **Preview** there.
The site sends these events to the data layer:

| Event | When | Parameters |
|---|---|---|
| `generate_lead` | Once per submitted lead, on `/thank-you` or `/hi/thank-you` (not on refresh or a direct visit) | `method` (`whatsapp`/`form`), `need`, `plan`, `lead_page`, `user_data.email`, `user_data.phone_number` |
| `contact_click` | Click on any WhatsApp, phone or email link | `method` (`whatsapp`/`phone`/`email`), `click_location` (`hero`, `header`, `footer`, `floating_button`, `mobile_bar`, `contact`, …) |
| `social_click` | Click on a LinkedIn, Instagram, Facebook or YouTube link (footer, `/contact`) | `network` (`linkedin`/`instagram`/`facebook`/`youtube`), `click_location` (`footer`, `reach-us`) |
| `demo_click` | Click on a demo website (home page, `/website-development`, `/demos`) | `demo` (its folder name, e.g. `real-estate-farmland`), `click_location` (`demos`) |

In [tagmanager.google.com](https://tagmanager.google.com), container `GTM-T2XGS6KG`:

1. **Variables → User-Defined → New → Data Layer Variable**, one for each:
   `method`, `need`, `plan`, `lead_page`, `click_location`, `network`, `demo`, `user_data.email`,
   `user_data.phone_number`. Name them e.g. `DLV - method`.
2. **Triggers → New → Custom Event**: one with event name `generate_lead`, one with
   `contact_click`, one with `social_click`, one with `demo_click`.
3. **Tags:**
   - **Conversion Linker**, trigger *All Pages* (skip if you already have one).
   - **GA4 Event**: event name `generate_lead`, parameters `method`, `need`, `plan`,
     `lead_page` from the variables. Trigger: `generate_lead`. Do **not** add
     `user_data` to GA4 tags (Google Analytics doesn't allow personal data).
   - **GA4 Event**: event name `contact_click`, parameters `method`, `click_location`.
     Trigger: `contact_click`.
   - **GA4 Event**: event name `social_click`, parameters `network`, `click_location`.
     Trigger: `social_click`. Don't use it as a Google Ads conversion: a profile visit isn't a lead.
   - **GA4 Event**: event name `demo_click`, parameters `demo`, `click_location`.
     Trigger: `demo_click`. Not a Google Ads conversion either.
   - **Google Ads Conversion Tracking**: first create the conversion action in Google Ads
     (**Goals → Conversions → New conversion action → Website**, category *Submit lead
     form*, count *One*), then copy its Conversion ID and Label into the tag. Trigger:
     `generate_lead`. Tick **Include user-provided data from your website** → new variable
     → **Manual configuration** → Email: `{{DLV - user_data.email}}`, Phone:
     `{{DLV - user_data.phone_number}}`. In Google Ads, turn on **enhanced conversions** for
     that conversion action.
   - Optional: a second Google Ads conversion ("Contact click", set as *secondary*) on the
     `contact_click` trigger, to see WhatsApp/call clicks in Ads without bidding on them.
4. **Preview** → open https://the1stopsolution.in → submit a test lead → check
   `generate_lead` fires the GA4 and Ads tags. Delete the test row from the Sheet.
5. **Submit / Publish** the container.
6. In GA4 **Admin → Events**, mark `generate_lead` as a **key event**.
7. **Cookie consent.** The site sets Google Consent Mode v2 itself (in `Base.astro`, before
   GTM loads): in the EEA, UK and Switzerland, `ad_storage`, `ad_user_data`,
   `ad_personalization` and `analytics_storage` start `denied` until the visitor accepts
   the cookie banner; elsewhere they start `granted`, and "Cookie settings" in the footer
   lets anyone turn them off. Don't add a consent template or CMP in GTM: it would fight
   with the site's own banner. In GTM:
   - **Admin → Container Settings → Enable consent overview** (tick it).
   - Google tags (GA4, Google Ads, Conversion Linker) read consent on their own; leave them
     as they are.
   - **Every non-Google tag** (e.g. a **Meta Pixel** tag or any custom HTML tracking tag):
     open the tag → **Advanced Settings → Consent Settings → Require additional consent for
     tag to fire** → add `ad_storage` (and `analytics_storage` for analytics-only tags).
     Without this they still fire for visitors who rejected cookies.
   - Test: in **Preview**, open the site with the browser's timezone set to a European
     city (DevTools → More tools → Sensors → Location), click **Reject**, and check on the
     *Consent* tab that the state is `denied` and the Meta tag shows *Blocked by consent*.
8. In Google Ads **Admin → Account settings**, make sure **Auto-tagging** is on (that's what
   adds `gclid`). For Meta ads, add UTM tags to the ad URLs, e.g.
   `?utm_source=meta&utm_medium=paid_social&utm_campaign=<name>`.
