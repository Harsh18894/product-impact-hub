# Portfolio redesign plan (v3)

**Goal:** show the work and land a senior, well-paid PM role.
**References:** [Evenkeel](https://github.com/8bsite/accounting-firm-website-template) and
[Onda](https://github.com/8bsite/design-studio-website-template) by 8B (MIT). We borrow their
layout ideas and scroll motion, rebuilt as React components on this site's stack. We don't paste
the templates in, and 8B gets a credit line in the footer.

---

## 1. The idea

Two templates, two jobs, one rule:

| | Evenkeel → **"Evidence"** | Onda → **"Voice"** |
|---|---|---|
| Used for | Numbers, case studies, timeline | Opening, AI lab, contact, sign-off |
| Ground | White sheet, near-black ink, hairlines | Near-black stage, soft white text |
| Signature | One vertical rule the page hangs on; ledgers; a marker that sweeps a ruler | Giant words; the round-photo full stop; a pinned sideways track; stacking cards |

**Light sections hold proof. Dark sections are where I speak.** Every section follows this rule,
so mixing the two looks deliberate, not like two templates stitched together.

### Design tokens
- **Light:** `paper #ffffff`, `ink #0b0b0b`, `sheet #f2f2f2`, `label #6b6b6b`, `hairline #dadada`
- **Dark:** `stage #0d0c11`, `card #1f1d26`, `mist #efeef4`, `dim #aaa7b4`
- **Accent (one meaning each):**
  - `violet #6c3cff` (Onda): *after*, *my work*, links, focus. Used on both grounds.
  - `red #d12a1e` (Evenkeel): *before*, *struck out*, *shut down*. Used only for strike tape and
    the ruler marker. Never a button.
- **Type:** *Host Grotesk* for everything (headings, body, tabular numbers). *Gabarito* 800 is
  only for the three giant words: "Harsh.", "Let's talk.", "Bye."
- **Motion:** framer-motion `useScroll`/`useTransform` (already installed). Every scene has a
  finished static layout that reads in full with reduced motion, on a phone, and in browsers
  without scroll-linked animation.

---

## 2. Homepage, section by section

| # | Section | Ground | Borrowed from | Content |
|---|---|---|---|---|
| 01 | **Nav** | either | Evenkeel boxed wordmark | Work · AI Lab · Writing · About · Resume · *Let's talk* pill |
| 02 | **Opening** | dark | Onda "Hello." | "Meet" over a giant **"Harsh."** with a violet full stop; the round portrait sits beside it (above it on phones). One-sentence proof, *See the work* / *Résumé*. |
| 03 | **Statement** | light | Evenkeel rule + Onda word-by-word lead | "I find what the data was already telling us." hung on the rule; the lead darkens word by word; an index of links into the page. |
| 04 | **The ledger** | light | Evenkeel services ledger + Halyard strike | Rows on the rule: *measure · before (red tape) → after (violet) · product*. Each row links to its case study. |
| 05 | **Selected work** | light | Onda pinned sideways track | 5 Internshala case studies as large cards. On a phone: a vertical stack. |
| 06 | **The arc, 2017 → 2026** | light | Evenkeel month ruler | A red marker crosses the years: TCS/MIT fellowship → 90+ courses → JOS → PGC reframe → sales team 2 → 50 → **PGC shut down** → Career Launchpad → Hachi & Gist. |
| 07 | **AI lab** | dark | Onda stacking cards | **Hachi**, **Gist**, the **Career Launchpad AI suite**. Each card: what it is, the one constraint that makes it interesting, proof numbers, demo + repo links. |
| 07b | **Writing** | dark | Evenkeel rule, on the stage | Three hand-picked posts (`featured` in `src/lib/writing.ts`): topic, reading time and a thumbnail of the post's summary graphic left of the rule, title and a one-line argument right of it. No dates. *All 7 posts* → `/writing`. |
| 08 | **Calls I got wrong** | light | Evenkeel stacking review sheets | 3 sheets: skipped research (a year lost), lost the intent-filter argument (product shut down), the basics we shipped late. |
| 09 | **Principle** | light | Evenkeel big staggered quote | One sentence, weight rising line by line, red full stop. |
| 10 | **Let's talk** | violet | Onda contact field | "Let's talk." grows bold. Email, LinkedIn, Calendly, résumé, and an *Open to* line. |
| 11 | **Bye.** | dark | Onda footer + Evenkeel split wordmark | "Bye." with the same violet full stop as "Harsh."; 8B credit. |

Writing sits after the AI lab because most posts are about AI products; it stays curated to three
so the homepage doesn't read like a blog.

## 3. Other pages
- **Case study** (`/case-studies/:slug`, URLs unchanged): Evenkeel style. Title left of the rule,
  three big before → after numbers right of it. A **summary card** (role · team · timeline ·
  scope · three outcomes) readable in 60 seconds. Context / problem / approach / impact as ledger
  rows. *What I'd do differently* as a list that gets struck through and ticked off.
- **AI project** (`/lab/hachi`, `/lab/gist`, new): Onda dark style. *How it works* drawn as Onda's
  ring: Hachi's seven-stage state machine, or Gist's retrieval → evidence gate → answer. Results
  as a ledger *with targets*, including the rows that fell short (that honesty is the point).
  Live demo + GitHub.
- **About** (`/about`, new): the full timeline, education, photo, toolkit.
- **Writing** (`/writing`) and **posts** (`/blog/:slug`): light sheets on the rule, like the case
  studies. Post bodies come from Sanity; titles, topics, one-liners, dates and reading times are in
  `src/lib/writing.ts`, so the list and each post's header are in the prerendered HTML. A new post
  published in Sanity shows up on `/writing` on its own; add it to `writing.ts` to give it a topic,
  a one-liner and a prerendered page. Each post's one-page summary graphic (the `image` field in
  Sanity) sits left of the rule: sticky beside the body on a post page, a thumbnail in the lists,
  and cropped to 1200 × 630 as the post's link preview. Images come resized from Sanity's CDN.

## 4. AI projects: source material
- **Hachi**: AI career coach. https://ai-career-coach-taupe-beta.vercel.app ·
  github.com/Harsh18894/ai-career-coach
  - Seven-stage explicit state machine; hard recommendation gates checked in code
  - "Never invents a number": rewrites are checked in code, and an eval fails the build on a fabrication
  - Latency pass: upload → first path P50 109.8s → 56.8s (−48%); chat TTFT P50 7.1s → 2.8s (−61%);
    cost/session $0.0243 → $0.0179 (−26%); eval pass rate held at 20/21
  - Public demo hardened: rate limits, daily USD budget, BotId + Turnstile, first-party funnel analytics
- **Gist**: product-intelligence copilot that shows its work. https://gist-tau.vercel.app ·
  github.com/Harsh18894/Gist
  - RAG over 400 feedback records + 155k product events; every claim cites its records
  - Targets written before any run; held-out tests run once; misses shown as *below target*
  - 25/25 security tests, 4/4 unanswerable questions declined, ticket-link precision 0.88,
    4 of 6 planted root causes found; **total AI spend about $0.14**; 394 tests

## 5. Build phases
Phases P1–P6 were built at **`/v3`** (noindex) so the live site kept working; P7 swapped them in.

| Phase | Scope | Status |
|---|---|---|
| P0 | Live-site fixes: hide placeholder blog posts and the empty case-study reflection | ✅ |
| P1 | Foundation (tokens, fonts, motion helpers) + **Nav + Opening** | ✅ |
| P2 | Statement + Ledger | ✅ |
| P3 | Selected work track + The arc | ✅ |
| P4 | AI lab section + `/lab/hachi`, `/lab/gist` | ✅ |
| P5 | Calls I got wrong, Principle, Let's talk, Bye | ✅ |
| P6 | Case study page redesign + About page | ✅ |
| P7 | Swap `/v3` → `/`, delete old components, OG images, sitemap, perf + a11y pass | ✅ |
| P8 | Writing: homepage section, `/writing` and post pages in the v3 style | ✅ |

### After the swap (P7)
- **Routes:** `/` · `/case-studies` · `/case-studies/:slug` · `/lab/:slug` · `/about` · `/writing` ·
  `/blog/:slug`. Paths live in `src/lib/site.ts`. `/v3` and `/v3/case-studies/*` redirect
  permanently (vercel.json).
- **Prerendered** (real HTML for search and link previews): every route above, including each
  post listed in `src/lib/writing.ts`, plus `dist/404.html`. A post that is only in Sanity gets
  `dist/spa.html`, an empty shell, so it never flashes another page. Unknown URLs get the 404
  page with a real 404 status. The sitemap lists every prerendered post plus any others live in
  Sanity at build time.
- **Scroll:** `src/Layout.tsx` opens every new page at the top, jumps to `#section` links, and
  leaves back/forward to the browser.
- **Fonts:** Host Grotesk + Gabarito self-hosted and loaded once in `src/main.tsx`; no Google
  Fonts request. The blog pages use the same typeface.
- **OG images:** `npm run generate-og-images` renders the 10 cards with headless Chrome
  (found automatically; `CHROME_PATH` overrides).
- **Lighthouse (production build):** Performance 92–96, Accessibility 96–100, Best practices 93,
  SEO 100, layout shift 0. The homepage's remaining contrast flags are the scroll-reveal text,
  which is faint only until it is read.

## 6. Open questions for Harsh
1. **Target roles and location:** e.g. "Senior / Lead PM · Bengaluru, Gurugram or remote". This goes in the *Open to* line.
2. **Numbers:** are all the figures on the current site cleared for public use? For the hero:
   "₹30–40L → ₹1–2Cr a month" (honest range) or one figure? **Decided: ₹2Cr everywhere; the hero says "a peak of ₹2 crore".**
3. **Career Launchpad: "What I'd do differently":** 2–3 real lessons (currently a placeholder).
4. **Hachi and Gist:** a few real screenshots each (Gist already has some in `docs/screenshots`).
   Did you build them solo?
5. **Portrait:** the current photo works for the round full stop. If you have a real
   (non-composited) photo, it would be stronger.
6. **Calls I got wrong:** are you comfortable publishing the PGC shutdown story this directly?
