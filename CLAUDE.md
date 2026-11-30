# Daniel W. Evans

> CLAUDE.md belongs in version control — NEVER add it to .gitignore.

This site: Daniel W. Evans | Repo: github.com/Spirit-Media-US/daniel-evans | Domain: none yet (old site danielevans.org, untouched) | Sanity ID: 5l3ogc0s

**Pipeline:** /home/deploy/bin/tools-api/pipelines/newsite/CLAUDE.md
**Brief:** /home/deploy/claude-config/jobs/briefs/daniel-evans-site-build-20261130.md
**Project files:** /home/deploy/projects/daniel-evans-site/ (extraction, disposition.csv, build-notes/)

## Dev
- `npm run dev` (port 4332) · `npm run build` -> dist/
- Dev preview: https://dev.daniel-evans.pages.dev (`git pushd origin dev`)
- Studio: embedded at /studio/ (static build; never `sanity deploy`)

## Site-specific deviations
- **PRE-LAUNCH NOINDEX:** `public/_headers` sends `X-Robots-Tag: noindex, nofollow` and Layout emits meta robots noindex on every page. Remove both only on Kevin's launch approval.
- **CF Pages production deploys are DISABLED** (`production_deployments_enabled:false`) — main builds nothing until launch.
- **Prices/ISBNs are never typed:** `scripts/fetch-store-editions.mjs` reads them from the SMP store pages at build (fails the build if any edition loses price or ISBN). The base Your Time edition has no ISBN/price → no Offer for it.
- **All CSS is inlined** from `src/styles/site.css` via Layout (no Tailwind utilities used), so there is no late stylesheet and no CSS layout shift.
- Sanity → CF rebuild webhook NOT set (it targets main; add at launch).
- Mock-up F belongs to another company (Venue): feeling only, nothing copied.

## Sanity Content Audit (slice 1)
| Content | Where |
|---|---|
| Name, role line, motto, home intro, short about/speaking, sign-up text, portrait | `siteSettings` |
| Book copy, cover, helps, chapters, sample pages | `book` (your-time) |
| 15 gift editions: label, group, order, cover | `edition` (price/ISBN from store at build) |
| FAQs (Your Time, Speaking) | `faq` |
| Speaking topics | `speakingTopic` |
| About story, dated facts, quote | `aboutPage` |
| Speaking direct answer, formats, audiences, places, sermon titles | `speakingPage` |
| 22 titles not in the SMP store (guides, Extraordinary Giving set, leadership, Time Coin, 3 Steps) | `title` (no price, no buy link until Kevin 80a/80c; type-only covers until image rights clear) |
| Books hub + fasting hub intros and FAQs | `siteSettings` (booksIntro, fastingIntro, fastingFaqs) |
| Fasting section: /fasting/, /fasting/what-is-biblical-fasting/, /fasting/how-to-fast/, /fasting/faq/ (23 Q&A) | `fastingPage` (seed: build-notes/fasting-pages.json; `ONLY=fastingPage` pushes just these) |
| Business page /business/ (kingdom business; resources named, not linked) | `businessPage` (seed: build-notes/business-page.json; `ONLY=businessPage`) |
| Ministry page /ministry/ (body verbatim by line range; AMP + Lockman line) | `ministryPage` (seed: build-notes/ministry-page.json; `ONLY=ministryPage`) |
| Prayer page /prayer/ (request line, Matthew 18:19 KJV, Daniel's verbatim words on prayer; form = disabled preview, onsubmit blocked) | `prayerPage` (seed: build-notes/prayer-page.json; `ONLY=prayerPage`) |
| Contact page /contact/ (topic routing; form = disabled preview, submit blocked; NO email/postal address) | `contactPage` (seed: build-notes/contact-page.json; `ONLY=contactPage`) |
| Give page /give/ — DRAFT, TAKES NO GIFTS (no button/form/payment link/processor/DonateAction; Kevin no-billable + Daniel Q4) | `givePage` (seed: build-notes/give-page.json; `ONLY=givePage`) |
| Salvation page /salvation/ (verbatim; NIV/NASB quotes shown in KJV, AMP + Lockman; response form = disabled preview) | `salvationPage` (seed: build-notes/salvation-page.json; `ONLY=salvationPage`) |
| Partner page /partner/ — DRAFT, SIGNS NO ONE UP, TAKES NO MONEY (no form/button/amount/benefits/payment link; Daniel's U.R. 120 teaching verbatim, NIV quotes in KJV; Daniel Q4 + Q21) | `partnerPage` (seed: build-notes/partner-page.json; `ONLY=partnerPage`) |
| Missions page /missions/ (Daniel's own lines only; third-party ministries + ACTION in Washington out; kevin seat 22:33Z) | `missionsPage` (seed: build-notes/missions-page.json; `ONLY=missionsPage`) |
| Privacy /privacy/ + Terms /terms/ — DRAFTS for Kevin, labelled on the page; claims must stay true of the build (no analytics/cookies/live forms/payments today) | `legalPage` docs `privacyPage`, `termsPage` (seed: build-notes/legal-pages.json; `ONLY=legalPage`) |
| Nuggets page /nuggets/ (intro verbatim + 24 of 42 nugget PDFs as text, no images; 18 left out with reasons, gate-checked) | `nuggetsPage` (seed: build-notes/nuggets-page.json; `ONLY=nuggetsPage`; letter-spacing joins logged in build-notes/nuggets-joins.txt) |
| Nav, footer, layout, JSON-LD | static |

## Status — 2026-11-30
- Slice 1 (Home, /books/your-time/, /about/, /speaking/, 404) and slice 2 (15 gift-edition pages /books/your-time-<edition>/, route src/pages/books/[slug].astro) on dev preview, noindex.
- Content seed: /home/deploy/projects/daniel-evans-site/build-notes/content-seed.py (+ edition-pages.json); gates refuse bad meta length, missing target term, "written for".
- Batch B (kevin seat 20:14Z): all 22 non-SMP titles at /books/<slug>/ (src/components/TitlePage.astro) + hubs /books/ and /books/prayer-and-fasting-guides/, drafts. Kevin still owns 80a (prices), 80c (where to buy), 80j (archive, phase 2: not started).
- Sanity client uses useCdn:false (the CDN served stale content right after a publish).
- Proof/status: /home/deploy/claude-config/jobs/seat-status/builder-daniel-evans-slice1-20261204.md
