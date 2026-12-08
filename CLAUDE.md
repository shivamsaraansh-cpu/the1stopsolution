# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git rules (strict)

**Only the user commits code.** Never run `git commit`, `git push`, `git merge`, `git rebase`, `git tag`, or open/merge pull requests — not even when a task feels "done". Make the file changes, then stop and let the user review and commit. Read-only git commands (`status`, `diff`, `log`, `show`, `branch`) are fine. Don't stage changes either (`git add`) unless asked.

## What this is

Marketing site for **The 1 Stop Solution** (Lucknow-based agency: websites, apps, SEO, ads), built with **Astro** as a fully static site (no client framework; a few small inline scripts). No tests or linter beyond `astro check`.

```sh
npm install        # once
npm run dev        # dev server with hot reload, http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ (maps /seo-services to seo-services.html like prod does)
npm run check      # TypeScript + Astro diagnostics
```

Node version is in `.nvmrc` (Astro 7 needs Node ≥ 22.23).

### Pages

| URL | File | Purpose |
|---|---|---|
| `/` | `src/pages/index.astro` | Home: all services, full pricing, FAQ |
| `/website-development` | `src/pages/website-development.astro` | "Build" landing page (websites, stores, apps) |
| `/seo-services` | `src/pages/seo-services.astro` | "Get found" landing page (SEO, local SEO) |
| `/google-ads-management` | `src/pages/google-ads-management.astro` | "Get leads" landing page (Google/Meta ads) |
| `/contact` | `src/pages/contact.astro` | All ways to reach us, the form, FAQs. Needed for Meta/Google Ads business checks and sitelinks |
| `/thank-you` | `src/pages/thank-you.astro` | After a form submit; counts the conversion. `noindex`, not in the sitemap |
| `/privacy`, `/terms`, `/refund`, `/disclaimer` | `src/pages/<slug>.astro` | Legal policies. Their URLs are given to Meta (Lead Ads, business verification), Google Ads and payment gateways, so keep them stable |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Generated from the files in `src/pages` |

The service landing pages are what Google Ads campaigns point at — keep their URLs stable. Pages build as `name.html` (`build.format: 'file'`, `trailingSlash: 'never'`) and are served without the extension, so canonicals and ad URLs have no trailing slash.

### Layout

- `src/data/` — **single source of truth** for content shared across pages:
  - `site.ts` — business details (phone, email, address, office hours, WhatsApp number), GTM id + prod hostnames, `LEAD_ENDPOINT` (Apps Script URL; `PUBLIC_LEAD_ENDPOINT` env var overrides it), `NAV` (desktop and mobile nav both render from it), lead-form `NEEDS`, helpers `inr()`, `whatsappLink()`, `mapsLink()`, `pagePath()`.
  - `plans.ts` — pricing plans, the `PAY_TYPES` cards, and the derived JSON-LD `PRICE_RANGE` (lowest plan price).
  - `services.ts` — the three services (home cards, landing page URLs, pre-selected form "need"), and `serviceSchema()` for landing-page JSON-LD.
  - `faqs.ts` — all FAQs with ids; home shows all, landing pages pick with `faqsById([...])` (a typo fails the build).
  - `team.ts` — founders and photos.
  - `legal.ts` — the legal pages (slug, title, footer label, meta description). The footer's Legal column and the policy links on each legal page render from it.
- `src/layouts/Base.astro` — every page's shell: `<head>` (GTM, meta/OG, canonical, fonts, JSON-LD), header, footer, floating WhatsApp button, reload-to-top script. Pages pass `title`, `description`, optional `ogTitle`/`ogDescription` and extra `schema` objects.
- `src/layouts/Legal.astro` — wraps `Base` for the legal pages: page header, links to every policy, and the policy text (the page's content, with `<h2>` section headings).
- `src/components/` — sections (`Hero`, `Problem`, `ServiceCards`, `Included`, `Pricing`, `CostBreakdown`, `Process`, `OtherServices`, `Team`, `Faq`, `Contact`) and parts (`PlanCard`, `KickstartCard`, `PayTypes`, `PricingFine`, `Icon`, `Header`, `Footer`, `WhatsAppFloat`, `ContactMethods`). Component `<script>`s are bundled by Astro and run once per page.
- `src/scripts/` — browser code shared by components: `lead-form.ts` (form validation and submit), `attribution.ts` (remembers UTM tags / ad click ids for 90 days), `tracking.ts` (GTM `dataLayer` events), `lead-handoff.ts` (form → thank-you page data, in sessionStorage).
- `src/styles/global.css` — all CSS, imported once by `Base.astro`.
- `integrations/google-sheets/` — the Google Apps Script that receives leads (`lead-capture.gs`) and its setup guide, including the GTM setup (`README.md`). Not part of the site build; it's pasted into Apps Script by hand.
- `src/assets/` — logo and team photos (already small WebP, used as-is via `img.src`; no re-encoding).
- `public/` — copied to the site root untouched: `CNAME`, favicons, `robots.txt`.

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
- **Section anchors** (`#services`, `#pricing`, `#how`, `#team`, `#faq`, `#contact`): header/footer links use `/#id` so they work from every page. Landing pages reuse the same ids for their own sections; the header still links to the home page's sections. "Contact" in the nav and footer goes to the `/contact` page.
- **Header "Free consultation" button** scrolls to the form on the current page (`#contact`), so ad visitors stay on their landing page. Pages without the form pass `contactForm={false}` to `Base` (as `/thank-you` does), and the button goes to `/contact` instead.
- **Header width**: the desktop nav, phone number and button must fit on one line down to 900px (below that the mobile menu takes over). The phone number hides below 1100px. Adding a nav item means checking ~900–1000px widths.
- **New page**: add `src/pages/<slug>.astro` using `Base`; it appears in the sitemap automatically (add to `EXCLUDE` in `sitemap.xml.ts` if it shouldn't). For a new service landing page, also add it to `SERVICES` so it shows in the home cards, footer and "Pair it with" section.

## Team website guide (Google Sheet)

A plain-language guide for the whole team, including people who aren't technical: [The 1 Stop Solution – Website Guide](https://docs.google.com/spreadsheets/d/1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0/edit) (sheet id `1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0`). Tabs: **Pages** (every URL, what it's for, where to use it, Live / Coming soon), **Business details** (mirrors `SITE`), **Good to know**, **Change log** (newest first). When a page is added, renamed or goes live, or contact details or prices change, update the matching tab and add a Change log row. Edit it in place with the Google Sheets connector; never make a new file. Write it for non-technical readers, with no jargon.

## Styling and copy conventions

Colors and shared values are CSS custom properties on `:root` (`--navy`, `--blue`, `--cyan`, `--ink`, `--text`, `--muted`, `--line`, `--bg`, `--bg-2`, …). Use these variables rather than hardcoding colors. Prices are written with `inr()` from numbers in the data files, not typed as strings. Landing-page copy only makes claims that the Terms, Refund policy or existing pricing already state — no invented stats, testimonials or guarantees. Update each page's `title`/`description` if its positioning changes.
