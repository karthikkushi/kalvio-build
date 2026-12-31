# Work log: sales and UI improvements

Started 31 Dec 2026, 12:45. Karthik asked for: better marketing and sales, better website UI/UX, a database check,
and work until evening with a reminder every 10 minutes. Stop time: 19:00 on 31 Dec 2026.

## Rules
- Goal: more shop owners (every sector, not only doctors) ask for a website. Kalvio Desk is a later upsell.
- Work on branch `improve-sales-ui`. Commit here. No push, no merge, no deploy without Karthik's yes.
- Live databases: read only. Write SQL changes as files and list them under "Needs Karthik".
- No messages, emails or test enquiries to real people. No fake reviews, clients or numbers.
- Never print or commit keys or access codes. No new dependency unless really needed.
- One round at a time: pick the top open item, build it small, run tests + lint + build, look at screenshots
  (phone and desktop), commit, write it below.

## Open list (top first)
1. After Karthik allows a push: test /check on the Cloudflare preview with a site that has a broken certificate and one
   on a newer certificate (example.com). The local server can't open those over https, so this part is unproven.
2. Look at all 17 sample pages on a phone, top to bottom, the way an owner would. The sample is what closes the sale.
3. Look at Shreya's WhatsApp kit (/share) after the changes: does everything still open, and is anything slow or unclear?

## Needs Karthik
- **Call the leads.** The last call saved in Lead Finder is 8 Oct 2026. 853 picked shops have no call, and 9
  follow-ups have been due since 8 to 10 Oct: 3 interested, 1 asked for a call back, 5 did not answer.
- **New GitHub token.** The database starts the 7:45 run with a token GitHub now rejects (401 Bad credentials), so the
  email arrives about 3 PM instead of about 8:40 AM. Karthik makes the token and saves it himself.
- **Yes to push** Lead Finder branch `today-waiting-first` (has the checker fix from `fix-stuck-checker` in it too).
- **Yes to run** `supabase/emailed_idx.sql` in Lead Finder: stops the same email going out 3 times a day.
- **Yes to push** this branch, `improve-sales-ui`.
- After the site is live: add it to Google Search Console and submit /sitemap.xml (Karthik's Google login).
- Kannada and Hindi words of the new number form need a native check (src/i18n/strings.ts, closingForm).

## Done
- **Lead Finder checker was stuck.** The same top 200 shops came back every run: their websites are dead, but a dead site
  was only saved after a web search, and searches are blocked. Nothing saved, run stopped after 2 to 3 minutes.
  On 20 real stuck shops: old code saved 1, new code saved 20 (19 dead). Tests added.
- **Repeated emails.** worker_sent_today averages 2.4 s against a 3 s limit; when it times out the backup run thinks no
  email went out. An index fixes it (SQL written, not run).
- **Database check.** Website form to Lead Finder works (tested with a rolled-back enquiry); the public key cannot read
  leads, team or call_log. 0 website enquiries so far.
- **Round 1, landing page.** The sample maker is now the first thing on the page: the shop's name shows on a signboard as
  the owner types, and the phone loads their real sample. Number form at the end of every sample page. Phone page
  went from 13,434 px to about 8,750 px. "Most chosen" became "Best for most shops" (we have no clients to count yet).
  Two new FAQ answers: Instagram only, and an old website that doesn't open.
- **Round 2, free website check (/check).** The owner types their web address; an edge function opens it and says in plain
  words if it is dead, expired, only a social page, or what is wrong. Then a number form; the findings go in the lead's
  notes. Shreya can send a ready link: `/check?site=myshop.in`. If a site blocks robots we say "couldn't check", never "down".
  Linked from the landing page and footer. Tested in local Cloudflare with real dead, expired and healthy sites.
- **Round 3, a page for every kind of business.** 17 pages at `/websites/<slug>` (dental-clinics, jewellery-shops, ...): the
  sample maker set to that business, four questions its customers really ask, price, number form. Linked from every
  footer; sitemap.xml and robots.txt are made at build time. US page and `?region=us` now show $99 a month.
- **Samples are hidden from Google.** /demo pages are made-up shops with made-up reviews and could be indexed as if real.
  They now always say noindex. WhatsApp previews are not affected.
- **Round 4, share pictures and speed.** New WhatsApp pictures for the home page and /check in the new look
  (`node scripts/og.mjs`). Landing page phone speed score 85 -> 93 (Lighthouse, local), accessibility 100: small pictures for
  the sample cards, and the `motion` library (used for one fade) replaced by CSS.
- **Typed words no longer lost on slow phones.** The page used to redraw itself when its code arrived and wipe what the
  owner had typed. React now takes over the page as it is (`hydrateRoot`), and reads fields filled in early.
- **Round 5, Lead Finder app.** The list of uncalled shops was there but stopped at 20 of about 850. Now it shows the real
  count and "Show more". Due follow-ups are the first thing on the Today screen, interested shops first. Ready messages for
  dead websites already exist (made by the briefs) and are good, so nothing was added there. Tested with made-up shops.
