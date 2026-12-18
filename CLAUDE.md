# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git

The user reviews and commits every change themselves, so make the file changes and stop there: no commits, pushes, merges, rebases, tags or pull requests, and no staging unless asked. Read-only git commands are fine. `.claude/settings.json` enforces this (denies the write commands, asks before `git add`).

## What this is

Marketing site for **The 1 Stop Solution** (Lucknow-based agency: websites, apps, SEO, ads), built with **Astro** as a fully static site (no client framework; a few small inline scripts). No tests or linter beyond `astro check`.

A change is done when `npm run check` and `npm run build` pass. For visual changes, also look at the page in `npm run dev`, including the header at ~900–1100px.

### Pages

Keep the URLs of the service landing pages and legal pages stable: Google Ads campaigns point at the landing pages, and the legal URLs are registered with Meta (Lead Ads, business verification), Google Ads and payment gateways. Keep `/contact` too: Meta/Google Ads business checks and sitelinks use it. Pages build as `name.html` (`build.format: 'file'`, `trailingSlash: 'never'`) and are served without the extension, so canonicals and ad URLs have no trailing slash.

### Layout

- `src/data/` — **single source of truth** for content shared across pages.
- `src/styles/global.css` — all CSS, imported once by `Base.astro`.
- `integrations/google-sheets/` — the Google Apps Script that receives leads (`lead-capture.gs`) and its setup guide, including the GTM setup (`README.md`). Not part of the site build; it's pasted into Apps Script by hand.
- `src/assets/` — logo and team photos (already small WebP, used as-is via `img.src`; no re-encoding).

## Deployment

- **Prod**: push to `main` → `.github/workflows/deploy-pages.yml` builds and deploys to GitHub Pages → https://the1stopsolution.in. Repo Settings → Pages → Source must be **GitHub Actions**. GitHub Pages ignores `netlify.toml`.
- **Dev**: `develop` branch → Netlify → dev.the1stopsolution.in. `netlify.toml` runs `npm run build`, publishes `dist/`, and sends `X-Robots-Tag: noindex, nofollow` so the dev site doesn't compete with prod in search. Keep that header.
- GTM (`GTM-T2XGS6KG`) only loads when the hostname is in `SITE.prodHosts`, so the dev site and local previews don't send analytics — keep that guard (it's in `Base.astro`).

## Behaviour that spans files

- **Contact details** live only in `src/data/site.ts`. JSON-LD, visible markup, legal text and the lead-form script all read from there.
- **Pricing → contact form**: plan buttons carry `data-plan={plan.formValue}`; the `#f-plan` options are generated from the same `formValue`s (`FORM_PLAN_ORDER`), so they always match. Clicking a plan button pre-selects the package. A plan whose `formValue` isn't in `FORM_PLAN_ORDER` must reuse an existing one (as `seo` reuses the ads/SEO option).
- **Lead form (`#lead-form`, `Contact.astro` + `src/scripts/lead-form.ts`)**: every submit is POSTed (as `text/plain` JSON) to `LEAD_ENDPOINT`, the Apps Script web app that writes a row to the Google Sheet and emails the team; then the tab goes to `/thank-you`. The submit button's `data-via` picks the flow: `whatsapp` saves with `sendBeacon`, opens `wa.me` with the message prefilled (must stay synchronous inside the click, or popup blockers stop it) and goes to `/thank-you`; `form` ("Send enquiry") waits for the save, shows an inline error if it fails, and falls back to `mailto:` only while `LEAD_ENDPOINT` is empty. Field `name`s (`fullname`, `phone`, `email`, `business`, `need`, `plan`, `message`, honeypot `company_website`) are read by the script and match the JSON keys the Apps Script expects (`COLUMNS` in `lead-capture.gs`), so renaming one means updating both. Name and phone are required; phone is normalized to E.164 (`normalizePhone`); email is optional. Errors are shown inline (`.field-error`). The payload also carries the page, the stored attribution (`attribution.ts`), the hostname and the fill time (spam check). Landing pages pre-select "What do you need?" via the `need` prop. Adding a Sheet column: add it to `COLUMNS` in the `.gs` file, send the key from `lead-form.ts`, and redeploy the script as a new version (same URL).
- **Conversion tracking**: `/thank-you` pushes `generate_lead` (with `user_data` for Google Ads enhanced conversions) once per lead, using the sessionStorage handoff, never on refresh or a direct visit. No personal details may go in URLs (GA records them). `tracking.ts` pushes `contact_click` for every `wa.me` / `tel:` / `mailto:` link click. GTM tags for these are set up in the GTM UI, documented in `integrations/google-sheets/README.md`.
- **Legal pages**: Privacy / Terms / Refund / Disclaimer are real pages (`/privacy` etc.), linked from the footer and from the lead form's note (`/privacy`). A new policy needs an entry in `LEGAL` (`src/data/legal.ts`) and a page `src/pages/<slug>.astro` that wraps its text in `<Legal slug="…">`. The privacy policy describes what the lead form and tracking collect (Google Sheet storage, enquiry source, 90-day attribution), so update it when that changes.
- **International pricing (`/international`)**: a separate price list for clients outside India in `src/data/international.ts` (`INTL_PRICES`, one hand-set amount per currency: USD, GBP, EUR, AED; never converted from the rupee prices; `INTL_PLANS` mirrors every Indian plan). The page is built in USD; every text that names a price is a `<Cur>` element carrying the other currencies as `data-usd` / `data-gbp` / `data-eur` / `data-aed`, and `scripts/currency.ts` swaps them when the visitor picks a currency (first guess from the browser timezone, choice kept in localStorage; no IP lookup). Plan buttons carry `data-plan-usd` etc., and `<Contact international>` renders the matching "Package" options, so the lead's Package column shows the currency they saw. That form also requires a country code on the phone number. Rupee pages link to it from the "Based outside India?" link under every pricing section (`PricingFine.astro`) and the footer; ads and Indian landing pages stay in rupees.
- **Cookie consent**: Google Consent Mode v2. `Base.astro` sets the defaults in `<head>` before GTM loads: `denied` in the EEA, UK and Switzerland (`CONSENT_REGIONS` in `src/data/consent.ts`; Google applies the region), `granted` elsewhere, then applies any stored choice. `CookieBanner.astro` + `scripts/consent.ts` show the banner to European-timezone visitors with no choice yet, store it (`t1s_consent`, 12 months) and send a consent `update`. "Cookie settings" in the footer (`[data-cookie-settings]`) reopens it for anyone. Attribution (`attribution.ts`) is only stored when `trackingAllowed()`, and is cleared on Reject. Non-Google GTM tags (Meta Pixel) must require `ad_storage` consent in GTM (README Part 2). Keep Reject as easy as Accept, and update the cookie policy (`disclaimer.astro`) when what's stored changes.
- **Section anchors** (`#services`, `#pricing`, `#how`, `#team`, `#faq`, `#contact`): header/footer links use `/#id` so they work from every page. Landing pages reuse the same ids for their own sections and pass `localNav` to `Base`, so the header's Pricing, How we work, Team and FAQ links (marked `local` in `NAV`) stay on the landing page and ad visitors aren't sent away; Services and the footer still go to the home page. "Contact" in the nav and footer goes to the `/contact` page.
- **Where am I**: pages below the home page pass `crumbs` to `Hero` (service pages use `serviceCrumbs()` from `services.ts`: Home › Services › page). It renders a small breadcrumb above the eyebrow and a `BreadcrumbList` JSON-LD (crumbs pointing at a home-page `#section` are left out of the JSON-LD). The header marks its link to the current page with `aria-current="page"`, and "Services" with `aria-current="true"` on any page in `SERVICES`.
- **Header "Free consultation" button** scrolls to the form on the current page (`#contact`), so ad visitors stay on their landing page. Pages without the form pass `contactForm={false}` to `Base` (as `/thank-you` does), and the button goes to `/contact` instead.
- **Quick contact** (`WhatsAppFloat.astro`): on phones (≤640px) a bottom bar with Call and WhatsApp, hidden while a form field has focus; wider screens get the round WhatsApp button. Its clicks report `click_location: mobile_bar` / `floating_button`.
- **Header width**: the desktop nav, phone number and button must fit on one line down to 900px (below that the mobile menu takes over). The phone number hides below 1100px. Adding a nav item means checking ~900–1000px widths.
- **New page**: add `src/pages/<slug>.astro` using `Base`; it appears in the sitemap automatically (add to `EXCLUDE` in `sitemap.xml.ts` if it shouldn't). For a new service landing page, also add it to `SERVICES` so it shows in the home cards, footer and "Pair it with" section.

## Team website guide (Google Sheet)

A plain-language guide for the whole team, including people who aren't technical: [The 1 Stop Solution – Website Guide](https://docs.google.com/spreadsheets/d/1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0/edit) (sheet id `1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0`). Tabs: **Pages** (every URL, what it's for, where to use it, Live / Coming soon), **Business details** (mirrors `SITE`), **Good to know**, **Change log** (newest first). When a page is added, renamed or goes live, or contact details or prices change, update the matching tab and add a Change log row. Edit it in place with the Google Sheets connector; never make a new file. Write it for non-technical readers, with no jargon.

## Styling and copy conventions

Colors and shared values are CSS custom properties on `:root` (`--navy`, `--blue`, `--cyan`, `--ink`, `--text`, `--muted`, `--line`, `--bg`, `--bg-2`, …). Use these variables rather than hardcoding colors. Prices are written with `inr()` from `PRICES` in `src/data/plans.ts` (the one place each price is set; plans, landing pages, the ads cost breakdown and FAQs read it), never typed as strings or literal numbers. Payment thresholds in the terms text are not prices and stay inline. Landing-page copy only makes claims that the Terms, Refund policy or existing pricing already state — no invented stats, testimonials or guarantees. Update each page's `title`/`description` if its positioning changes.
