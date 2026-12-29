# Website in more than one language, starting with Hindi

Date: 2026-12-28. Status: approved by Tarun, who will also review the Hindi text.

## Why

Many small business owners in India who want to grow online can't read English, or aren't comfortable in it. The site should let them understand what we offer, what it costs and how to reach us, entirely in Hindi. Other Indian languages come next, and possibly some European ones.

**It works if** a business owner who reads only Hindi can land on the site, find the Hindi version without help, understand the services and prices, and send an enquiry, without having to read English on the way.

## Goals

- Hindi versions of the pages that bring in enquiries.
- One copy of every page and component. Visible text is looked up per language, as in a mobile app.
- Adding a language is mostly adding text files.
- English URLs, English wording and lead data stay as they are.

## Not in this project

- Languages other than Hindi. The structure must allow them.
- Translating `/international` or the four legal pages (see "English-only pages").
- Hindi ad campaigns, a blog, a CMS or a paid translation service.
- Redirecting visitors by browser language or location. Google advises against it, and many Hindi readers use phones set to English, so the guess would often be wrong.

## What would make this a failure

- Hindi that reads like a textbook or an unreviewed machine translation.
- An existing English URL, ad link or legal URL changing or breaking.
- Hindi leads arriving in the Sheet with different Need or Package values from English ones.
- Prices or terms that differ between languages.

## Approaches considered

1. **One set of pages and components, text files per language, a URL per language. Chosen by Tarun.** Google can index each language, ads can link to it, and there is no running cost. The cost is a one-time move of the English text out of the components.
2. **Swapping text in the browser**, as `/international` does with currency, or a Google Translate widget. Quicker, but gives no Hindi pages for search or ads. The widget gives little control over wording.
3. **A paid translation service** such as Weglot. Fast to start, but a recurring cost and an outside dependency for a small static site.

## Pages and URLs

| Page | English (unchanged) | Hindi |
|---|---|---|
| Home | `/` | `/hi` |
| Websites and apps | `/website-development` | `/hi/website-development` |
| SEO | `/seo-services` | `/hi/seo-services` |
| Ads | `/google-ads-management` | `/hi/google-ads-management` |
| Contact | `/contact` | `/hi/contact` |
| Thank you | `/thank-you` | `/hi/thank-you` |

- Each translated page is one file under `src/pages/[...lang]/`. The language part is empty for English and `hi` for Hindi. A test build confirmed this produces `seo-services.html`, `hi/seo-services.html`, `index.html` and `hi.html`.
- `/hi` has no trailing slash. GitHub Pages serves `both.html` for `/both` even when a `both/` folder exists (checked on a public test site). Links to sections of the Hindi home page are `/hi#pricing`, **not** `/hi/#pricing`, which would be a 404.
- Internal links go through one helper that takes a path and a language. It returns the translated URL if that page exists in the language, otherwise the English URL. It covers the header, footer, breadcrumbs, service cards, form note, cookie banner and the redirect to thank-you.

### English-only pages

`/international`, `/privacy`, `/terms`, `/refund` and `/disclaimer` stay where they are, in English, because the legal URLs are registered with Meta, Google Ads and payment gateways. Links to them from Hindi pages say that the page is in English.

`404.html` is a single file for the whole site. It stays in English, with a short Hindi line and a link to `/hi`.

## Where text lives

```
src/i18n/
  config.ts    the languages: code, own name, text direction, font
  en/…         English text (the reference)
  hi/…         Hindi text, same shape
```

- Text moves here from the pages, the components, and the text parts of `plans.ts`, `faqs.ts`, `services.ts`, `process.ts`, `team.ts` and the menu labels. How the files are divided is up to the builder.
- Anything that isn't language stays in `src/data/`: prices, contact details, plan order, links, icons, photos and form values.
- Prices in text still come from `PRICES` through `inr()`, so a price change reaches every language. Hindi uses the same digits and format (₹19,999).
- **Missing text stops the deploy.** Hindi files are typed against the English ones, so `npm run check` catches gaps while editing. Both deploys run only `npm run build`, so the build also compares each language with English and fails on a missing text or a list of a different length (for example, five bullet points in English and four in Hindi).
- **Out-of-date text is not caught automatically.** CLAUDE.md will say that a change to English text updates the other languages in the same change.

## Language switcher

- In the header at every width, outside the mobile menu, because someone who can't read English won't open an English menu to look for it.
- It shows the other language in its own script: "हिन्दी" on English pages, "English" on Hindi pages. No flags.
- It goes to the same page in the other language. On English-only pages it goes to `/hi`.
- With two languages it is a plain link. It becomes a small menu when a third is added.
- The header must still fit on one line at 900–1100px, and the logo, switcher and menu button must fit at 360px. If the Hindi menu labels don't fit at 900px, shorten them first, then raise the width at which the mobile menu takes over.

## Search engines

- `<html lang>` matches the page. Each translated page has its own title, description and canonical URL.
- Every translated page lists all its versions, itself included, with `hreflang`, plus `x-default` pointing to English. English-only pages have none.
- The sitemap lists the Hindi pages. Today it skips any route with `[` in its name, so it must be changed or the English pages would drop out too. Both thank-you pages stay out of it and stay `noindex`.
- Structured data on Hindi pages uses Hindi text and the Hindi URL. The business details stay the same.

## Lead form

- **Saved values stay in English.** Each Need and Package option shows Hindi but submits the exact English value used today. Plan buttons pre-select by that same value. Sheet filters and GA4 reports keep working.
- **New `Language` column** in the Sheet, and a Language line in the notification email. It goes at the **end** of `COLUMNS`, because rows are written by position and a column in the middle would shift the existing data. The script only writes headers to an empty sheet, so the header is added to the live Sheet by hand. First check that nobody has added their own columns to the right of `Site`, or the language would be written into one of them. The site can go live before the script is updated: unknown fields are ignored.
- **The WhatsApp message** is in the visitor's language, so they can read what they are sending. The Sheet and email still carry the English Need and Package.
- Error messages, "Sending…" and the failure message are translated. The page passes them to the script, so no page downloads another language's text.
- **Hindi digits** (९८७६५ ४३२१०) typed in the phone field are converted before validation.
- Hindi pages go to `/hi/thank-you`. Conversions are counted from the `generate_lead` event, not the page address, so GTM needs no change.
- The privacy policy's "Enquiry Source" item also mentions the page language.

## Look

- Plus Jakarta Sans has no Hindi letters. Hindi pages also load Noto Sans Devanagari. English pages don't download it.
- Hindi pages use no letter-spacing and slightly taller heading lines, so the marks above and below letters aren't cut off. Check the gradient headline text too.

## Hindi writing style

- Everyday spoken Hindi, in Devanagari, using "आप". Short sentences.
- Keep the English words people actually use, in Devanagari: वेबसाइट, ऐप, ऑनलाइन स्टोर. Brand names and SEO stay in Latin letters.
- Same claims, prices and terms as the English. Nothing added.
- Claude drafts it. **A fluent Hindi speaker on the team reads every page before it goes live.**

## Order of work

1. **Move the English text out, with no visible change.** Compare the built English pages before and after. Only the additions in this document may differ.
2. **Add Hindi:** text, routes, switcher, font, form changes, search tags, sitemap.
3. **Review on the dev site**, then go live.

At go-live: update the Apps Script and the Sheet header, then the team's Website Guide (Pages tab and Change log). CLAUDE.md and the integration README are updated along with the code.

## Done when

- `npm run check` and `npm run build` pass, and removing a Hindi text or bullet point makes the build fail.
- Every existing English URL still builds to the same file name.
- All six Hindi pages have been looked at on a phone width and at 900, 1000 and 1100px, with no English left except brand names, links marked as English, and contact details.
- A test enquiry from a Hindi page, sent each way (WhatsApp and form) to a test endpoint, carries English Need and Package values and `language: hi`.
- `/hi` and `/hi/seo-services` open on the dev site, and again on the live site after release.

## Later languages

- **Indian languages:** new text files and a font. Urdu also needs right-to-left layout. Add only languages the team can handle on calls and WhatsApp.
- **European languages:** based on `/international` and its prices, not the rupee pages. That page's text would move into the same structure first.

## Left to the builder

File names and splits inside `src/i18n/`, helper names, how the build compares languages, and exact spacing values.
