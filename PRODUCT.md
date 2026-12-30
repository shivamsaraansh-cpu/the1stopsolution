# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, all served by the same site:

- **Local small-business owners in India** (shops, clinics, coaching centres, restaurants and similar, starting from Lucknow). Many arrive on a service landing page from a Google or Meta ad, usually on a phone, and decide in a few minutes whether to WhatsApp, call or fill the form. Their job: get more customers contacting them without managing several vendors.
- **Growing startups and D2C brands** that need an app, an online store or ongoing performance marketing, and want a fixed quote and a single accountable team.
- **Businesses and agencies outside India** that want websites and apps built for them, quoted in USD, GBP or AED and paid by international transfer or Wise.

## Product Purpose

Marketing site for The 1 Stop Solution, an agency that builds websites, online stores and mobile apps and then runs the SEO and Google/Meta ad campaigns that bring in enquiries. The site exists to turn visitors into leads: a WhatsApp chat, a call, or the lead form (saved to a Google Sheet and emailed to the team). Success is qualified enquiries, tracked as `generate_lead` and `contact_click` conversions.

## Positioning

One team owns the whole path from build to customers: website or app, getting found on Google, and paid ads, under one plan, one invoice and one monthly report. The pitch is against hiring three separate vendors where nobody owns the result. It is backed by unusually explicit commercial terms: fixed written quotes before work starts, published starting prices, locked monthly prices for 12 months, and the client owning the code, domain and ad accounts.

## Operating Context

- Traffic comes largely from paid ads pointing at the service landing pages (`/website-development`, `/seo-services`, `/google-ads-management`), plus organic search and direct visits to the home page.
- Conversations continue on WhatsApp, phone and email; the team works with clients over video calls, so location doesn't matter.
- Leads land in a Google Sheet via an Apps Script web app; analytics run through GTM on production hosts only.
- A non-technical team guide (Google Sheet) tracks every page, business detail and change.

## Capabilities and Constraints

- Static Astro site, plain CSS in one file, a few small inline scripts, no client framework.
- Services: Build (websites, Shopify/WooCommerce stores, Flutter/React Native apps, custom web apps), Get found (technical and local SEO, Google Business Profile), Get leads (Google and Meta ads, landing pages, WhatsApp/CRM lead routing).
- Packages and prices live in `src/data/plans.ts` (Digital Kickstart, Website or store, Get Leads, Local SEO, Apps & custom builds) and are always rendered from numbers, never typed.
- URLs of service landing pages, legal pages and `/contact` must stay stable (ads, Meta, Google Ads and payment gateways depend on them).
- Lead form fields, the WhatsApp/form submit flows and conversion tracking are a contract with the Apps Script and GTM; see CLAUDE.md.
- Header nav, phone and CTA must fit one line down to 900px.

## Brand Commitments

- Name: **The 1 Stop Solution**; domain the1stopsolution.in; logo at `src/assets/logo.svg` (`logo-on-dark.svg` for dark backgrounds; source files in `../1S logo/`).
- Voice: plain, direct English only, no jargon, no Hindi or Hinglish. Speaks to an owner about outcomes (calls, WhatsApp messages, sales) and money (prices, what's included, what isn't).
- Honest by policy: copy only makes claims that the Terms, Refund policy or published pricing already state. No ranking guarantees ("No honest agency can").

## Evidence on Hand

- Real: named team with photos (`src/data/team.ts`, `src/assets/team-*.webp`), published pricing, written payment and refund terms, FAQs drawn from the Terms, business address and hours.
- Demo websites at demos.the1stopsolution.in: concept sites for made-up brands, shown as demos and never as client work.
- Absent: no testimonials, case studies, client logos, client portfolio, review scores or results figures. Do not fabricate any, and do not leave placeholders implying they exist.

## Product Principles

1. **Contact is the conversion.** Every page makes WhatsApp, call and the form easy to reach, especially on mobile ad traffic.
2. **Transparency is the proof.** With no testimonials yet, trust comes from clear prices, written terms, ownership and real named people.
3. **One team, one answer.** Present build, SEO and ads as one accountable service, not a menu of disconnected offerings.
4. **Never overclaim.** No invented stats, guarantees or social proof; every promise must trace back to the Terms, Refund policy or pricing.
5. **Keep ad destinations stable.** Landing pages, legal pages and `/contact` keep their URLs and their form behaviour.
