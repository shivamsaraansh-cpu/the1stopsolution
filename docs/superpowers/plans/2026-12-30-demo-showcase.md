# Demo showcase: design and plan

Approved by Tarun in conversation on 30 Dec 2026.

## Why

Visitors have no way to see what a website from us could look like. The demo sites are already live in a
separate repo (`the1stopsolution-demos`, Cloudflare Pages, https://demos.the1stopsolution.in), so this site
links to them. No hosting changes, and the repos stay separate.

## Approaches

- **Cards that link to the live demos (chosen).** Fast, and each repo deploys on its own. Adding a demo takes a
  small edit here.
- **Live demos embedded in the page.** Slow on phones, worse with the planned 3D demos.
- **Demos moved into this repo.** Ties the two deployments together for no gain.

## What gets built

- A `#demos` section on the home page (after Services) and `/website-development` (after What's included), in
  English and Hindi: screenshot, industry, name, one line of features, "Open live demo".
- Demos open in a new tab, so ad visitors keep our page. Each click sends `demo_click`.
- Wording is "demo" and "concept", never "our work" or "portfolio": these are not client projects.
- Lead source: links back from a demo carry `utm_source=demos`. They no longer replace a source that is already
  stored, so a Google Ads lead stays a Google Ads lead.

Added later the same day, once there were ten demos: the `/demos` page, which lists all of them by industry with
a link per industry (`/demos#health`) and is linked from the footer. The section now shows three demos and "See
all 10 demos".

## Steps

- [x] `tests/attribution.test.mjs`: a `utm_source=demos` visit keeps a stored source, and is stored when there is
      none; a new ad click still replaces. Then change `captureAttribution()`.
- [x] `tests/dist.test.mjs`: both pages, in both languages, link to every demo in a new tab with an existing image.
      Then add `src/data/demos.ts`, `src/assets/demos/*.webp` (800px wide), `src/components/Demos.astro`,
      `sections.demos` in `en/` and `hi/`, and styles.
- [x] `demo_click` in `tracking.ts`; document it in the GTM guide.
- [x] Update `CLAUDE.md` and `PRODUCT.md`.
- [x] `npm run check`, `npm run build`, `npm test`; look at both pages in both languages on desktop and phone.
