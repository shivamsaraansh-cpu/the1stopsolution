---
name: update-guide
description: Bring the team's Website Guide Google Sheet up to date with the website - pages, Live / Coming soon status, business details and the Change log. Use it whenever the user says "update the sheet", "update the guide" or "add it to the change log", and after a change to pages, prices, contact details or anything visitors see is finished or goes live. Not for the Leads sheet.
argument-hint: "[check] [anything to mention or leave out]"
---

# Update the Website Guide

Arguments: $ARGUMENTS

- `check`: show what's out of date and stop. Change nothing.
- Anything else is guidance, such as a change to include or leave out.

The whole team uses this sheet, including people who aren't technical. They copy links from it into ads and profiles, so a wrong link or a page marked "Live" too early costs real money. Edits show up for everyone at once, so show the user the changes and get a yes before writing.

The sheet is [The 1 Stop Solution – Website Guide](https://docs.google.com/spreadsheets/d/1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0/edit), id `1eHjzqNTovVOo__eZazU4U58q_TT5LE28fzEb0zf55c0`. Use the Google Sheets connector. If it isn't connected, give the user the new text to paste in instead. Never make a new file.

## 1. Read the sheet

Read every tab each time, because people edit it by hand and rows move.

| Tab | What it holds | Compare with |
|---|---|---|
| Pages | Page, link, what it's for, where to use it, status. Below the pages: shortcuts to parts of the home page | `src/pages/`, `TRANSLATED_PATHS` in `src/i18n/config.ts`, `NAV` in `src/data/site.ts` |
| Demo websites | Sample sites for prospects | Nothing here: they live in another project. Leave this tab alone unless the user asks |
| Business details | Name, phone, email, address, hours, social links | `SITE` and `SOCIAL` in `src/data/site.ts` |
| Good to know | Short answers for the team | Anything the change made untrue |
| Change log | Date, what changed, who. Newest first | Git history, step 2 |

## 2. Find what changed

**What's live.** Run `git fetch origin`. `origin/main` is the live site; anything only on another branch, or not committed, isn't live. Then check the real site too, because a deployment can fail:

`curl -s -o /dev/null -w '%{http_code}' https://the1stopsolution.in/<page>`

A page is Live when it returns 200, and Coming soon when it's built but doesn't. The "Page not found" page is the exception: it's live when a made-up address returns 404 and shows our own page. For a changed phone number, price or text, look for the new value in the live page.

**What's missing from the Change log.** Find the newest row about this website (rows about demo sites don't count) and run `git log --no-merges --date=short --format='%h %ad %an %s' --since=<that date>`. Look at the actual changes, not just the commit messages. Include that same day, since a later change may have missed the log, and include uncommitted changes the user has finished.

Log what the team or a visitor would notice, or has to act on: pages, prices, contact details, languages, forms, tracking, how our links look when shared. Leave out code, tests, developer tools and small wording fixes.

## 3. Show the changes

List them by tab: the row, what it says now and what it will say, with new text in full. Mention anything you left out on purpose, and anything in the sheet that looks wrong but that you can't confirm. If nothing is out of date, say so and stop.

Then ask for a yes. Skip the question only if the user has already approved this exact text.

### How to write it

- Plain, short sentences for someone who has never built a website. No jargon: "the link preview on WhatsApp", not "og:image".
- Say what it means for the reader, and what they need to do: "Update Google Business Profile to match."
- Links in full, as `https://the1stopsolution.in/page`, with no slash at the end.
- Status is exactly `Live` or `Coming soon`.
- A change that isn't live yet ends with "It goes live once published."
- One Change log row per change a reader would think of as one thing, not one per commit. The date is when the change was made, and Who is the first name of the person who made it.
- When something goes live later, change its status in Pages and add one short row saying it's live now, dated the day it went live (the merge into `main`). Leave old rows as they are: they're the history.

**Example**
Commit: `Updated contact number`
Row: "Phone and WhatsApp number changed to +91 92670 10800 everywhere on the website. Update Google Business Profile, Meta and other listings to match. It goes live once published."

## 4. Write them

Just before writing, read the rows you're about to change again. If someone has edited them since, show the user instead of overwriting.

- **Changed text:** update only the cells that change.
- **New Change log row:** insert a row, then fill it in. The newest goes directly under the headings (row 5, so `startIndex: 4`, `endIndex: 5`, `inheritFromBefore: false`); one with an older date goes further down, in date order. `false` copies the look of the row below; at the top, `true` would copy the dark heading.
- **New page:** insert a row next to similar pages, above the empty row that separates the shortcuts. Don't append, because that lands under the shortcuts. Rows are shaded in groups, so copy the look from a row in the same group.
- **Dates** are real dates shown as `20 Dec 2026`, not text. Write the day number: days since 30 December 1899, so 20 Dec 2026 is 46376.
- When inserting several rows in one tab, read the row numbers again after each insert, because everything below moves.

Don't delete rows, or change headings, colours or column widths, unless the user asks.

## 5. Check

Read the changed rows back. Check the text is in the right columns, the date shows as a date, and each new link cell opens its own address and not the neighbouring row's.

Finish with a short list of what changed, the sheet link, and anything the team must do by hand, such as updating Google Business Profile.
