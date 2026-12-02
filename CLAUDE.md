# CLAUDE.md: paulgray.com.au rebuild

> **Suggested repo path:** `CLAUDE.md` (repo root)
> **Written:** 2 December 2026
> **Companion files:** `design-system.md` (tokens, components, accessibility fixes), `content.md` (all page copy and data)
> **Supersedes:** `UPDATE_SUMMARY.md`, `PHASE1_ANIMATIONS.md`, and the parts of `paul-gray-brand-design-bible.md` listed in `design-system.md` section 9.

---

## 1. Read this first

You are rebuilding Paul Gray's personal site (paulgray.com.au) on Cloudflare Pages. The current site is a set of hand-written HTML pages (index, records, resources, links) plus one `style.css`. Since those pages were written, a lot has changed:

| What changed | Effect on the site |
|---|---|
| Paul left Col Jones Swim Fitness (Tempe) on 17 November 2026 | Remove every Col Jones and Tempe reference |
| He now coaches the development squad at Trinity Grammar School (Summer Hill), about 12 hours a week | New "what I do now" copy. **Do not name Trinity until decision D3 is resolved** |
| He's building a private learn-to-swim-to-squad programme for Inner West families (not open yet) | New `/pathway/` page with a register-interest form becomes the main call to action |
| Swim Australia Teacher (SAT) is **not** complete (supervised hours being redone, deadline 24 June 2027) | Remove SAT from the public credentials. It is currently listed as held, which is wrong |
| ASCA Level 1 is confirmed as the **Australian Strength and Conditioning Association**; workshop done 30 November 2026, practical hours outstanding | Not listed publicly until complete. Fix the resources page, which describes the American body |
| Records page has factual errors in the calendar and some swimmer bios | Fix per `content.md` section 5 |

**Hard rules (apply to every page, every commit):**

1. No dryland, strength and conditioning, nutrition or mental performance coaching offered or described publicly. This includes "light dryland" or "body awareness" in the programme copy. (Gate: FMS + ASCA Level 1 complete, plus insurance.)
2. Never list a credential that isn't complete. In-progress credentials live in the data file with `"public": false`.
3. No swimmer names, photos or identifying details anywhere on the site. No photos of Trinity students or facilities.
4. Never reference Col Jones clients, students, staff, level names or programme structure. The pathway programme is Paul's own work.
5. Australian English (programme, colour, organise, metre). No em dashes in any copy: use commas, colons, semicolons or full stops. En dashes only in ranges (5–17).
6. No invented testimonials, results, numbers or history. If copy needs a fact that isn't in `content.md`, leave a `TODO(paul):` comment and flag it in the PR summary.

---

## 2. Decisions Paul must make before or during the build

Build with the **default** shown. Every default is set in `src/_data/site.json` so a change is one edit.

| # | Decision | Default to build with |
|---|---|---|
| D1 | Site structure: programme-led home page, or keep the coach community as the lead | Programme-led (`site.homeLead = "pathway"`) |
| D2 | Programme name: personal name only, Before The Blocks, or Paul Gray Performance | Working title "Squad Pathway" under the Paul Gray name (`site.programmeName`) |
| D3 | Name Trinity Grammar on the site | No. Use "a Sydney school development squad" (`site.nameEmployer = false`). Paul to check with Trinity first |
| D4 | Location tagline | "Swim Coach · Sydney" (`site.tagline`) |
| D5 | Ask for child age band and current stage on the interest form | Yes, both optional; no child name, school or date of birth |
| D6 | Keep the "Swimmers to be inspired by" cards on the records page | Keep, trimmed to the verified cards in `content.md` 5.3 |
| D7 | Adult lessons mentioned on the site | No (`site.showAdults = false`) |
| D8 | Programme opening timeframe shown | "2027, once venue and times are set" |

---

## 3. Stack and repo structure

**Eleventy (11ty) v3, Nunjucks templates, zero client-side framework.** Output is plain static HTML/CSS with one small vanilla JS file. Eleventy gives shared layouts (nav and footer defined once instead of copied into every page) and JSON data files (records, credentials, resources) so Paul can update content without touching markup.

```
/
├── CLAUDE.md
├── design-system.md
├── content.md
├── package.json              # eleventy as devDependency; scripts: build, start
├── eleventy.config.js        # passthrough copy for assets, _headers, _redirects, robots.txt
├── .nvmrc                    # 22
├── src/
│   ├── _data/
│   │   ├── site.json         # name, tagline, url, decision flags, social URLs, form IDs
│   │   ├── credentials.json  # each item has "public": true|false
│   │   ├── records.json      # men, women, openWater, stats, lastChecked
│   │   ├── swimmers.json     # each card has "source" URL (not rendered) and "lastChecked"
│   │   ├── calendar.json     # each event has "verified": true|false and "source"
│   │   ├── videos.json
│   │   ├── resources.json    # items with empty "url" render without a link; "public" flag
│   │   └── links.json        # link-in-bio items
│   ├── _includes/
│   │   ├── layouts/base.njk  # <head>, skip link, nav, <main>, footer, scripts
│   │   └── partials/         # nav.njk, footer.njk, interest-form.njk, coach-form.njk, contact-form.njk, meta.njk
│   ├── index.njk             # /
│   ├── pathway.njk           # /pathway/
│   ├── coaches.njk           # /coaches/
│   ├── records.njk           # /records/
│   ├── resources.njk         # /resources/
│   ├── links.njk             # /links/ (uses a minimal layout, no nav)
│   ├── privacy.njk           # /privacy/
│   ├── 404.njk               # /404.html
│   ├── sitemap.njk           # /sitemap.xml
│   ├── robots.txt
│   ├── _headers
│   ├── _redirects
│   └── assets/
│       ├── css/style.css     # one stylesheet; records styles move in from the inline <style>
│       ├── js/main.js        # form handling, reveal-on-scroll, count-up (see design-system.md 7)
│       └── img/              # favicon.svg, apple-touch-icon.png, og-default.png
└── _site/                    # build output (gitignored)
```

**Cloudflare Pages settings:** build command `npm run build`, output directory `_site`, environment variable `NODE_VERSION=22`.

---

## 4. Phased tasks

Work phase by phase. Open one PR per phase with a short summary, a list of any `TODO(paul)` items, and screenshots at 375 px and 1200 px in light and dark mode.

### Phase 1: Port to Eleventy with no visual change

- [ ] Scaffold Eleventy per section 3. Move nav and footer into partials; replace the inline `style="..."` nav links with classes (`.nav__links`, `.nav__link`).
- [ ] Port index, records, resources and links into templates. Move the records page `<style>` block into `style.css` under a `/* Records page */` section.
- [ ] Move records, swimmers, calendar, videos, credentials and resources into `_data` JSON (use the current content for now; Phase 2 corrects it).
- [ ] `_redirects`: `/index.html / 301`, `/records.html /records/ 301`, `/resources.html /resources/ 301`, `/links.html /links/ 301`. Existing Instagram link-in-bio links must keep working.
- [ ] Deploy to a Pages preview branch. Compare against the live site; the only visible differences allowed are the class refactor and URLs.

### Phase 2: Content and accuracy

- [ ] Apply `site.json` defaults from section 2.
- [ ] Replace home page copy with `content.md` section 2 (removes Col Jones, Tempe, adult swimmers, the "state and national level" claim).
- [ ] Replace `credentials.json` with `content.md` section 3. Render only `"public": true`.
- [ ] Apply all records page fixes in `content.md` section 5 (calendar, McIntosh stat, swimmer bios, and the real video titles and descriptions in 5.6).
- [ ] SAT and ASCA stay in `credentials.json` with `"public": false` (parked). Don't render them, and don't mention them anywhere else on the site.
- [ ] Apply resources page changes in `content.md` section 6. Items with an empty `url` show no "View →" link; items with `"public": false` don't render (the `[pick]` gear items).
- [ ] Footer: render Instagram and LinkedIn only if `site.social.*` is non-empty. Copyright year from build date.
- [ ] Global search for `Col Jones`, `Tempe`, `REPLACE`, `[pick]`, `href="#"`; none may remain in `_site`.

### Phase 3: New pages and forms

- [ ] `/pathway/`: programme page with register-interest form (`content.md` section 4).
- [ ] `/coaches/`: coach community page with the waitlist form; home page keeps a short teaser linking here (`content.md` section 7).
- [ ] `/privacy/`: privacy policy (`content.md` section 9). Link it from the footer and beside every form.
- [ ] `/404.html`: on-brand, links to home and pathway.
- [ ] Update `/links/` order per `content.md` section 8.
- [ ] **Forms** (detail in `design-system.md` section 6):
  - Contact form: Web3Forms. Add `action="https://api.web3forms.com/submit" method="POST"` so it works without JS; JS enhances it. Replace `alert()` with an inline `aria-live` status message. Add a consent line linking `/privacy/`.
  - Pathway interest and coach waitlist: **Kit native HTML forms** (posting to `https://app.kit.com/forms/{FORM_ID}/subscriptions`), styled with site CSS. Do not use the Kit JS embed; it injects its own styles and breaks dark mode. Form IDs come from `site.json` (`forms.pathwayKitId`, `forms.coachKitId`). If an ID is empty, render the form disabled with "Opening soon" and no network call.

### Phase 4: Accessibility, performance, SEO

- [ ] Apply the colour contrast fixes in `design-system.md` section 4. Several current pairings fail WCAG AA, including white text on dark-mode buttons (2.4:1).
- [ ] Remove AOS and CountUp.js CDN scripts and the hero parallax. Replace with the vanilla reveal and count-up in `design-system.md` section 7 (content visible without JS; respects `prefers-reduced-motion`).
- [ ] YouTube: switch to `youtube-nocookie.com`, give every iframe a real `title`, and use a click-to-load facade (thumbnail + play button) so no YouTube scripts load until clicked.
- [ ] Images: Cloudinary URLs with `f_auto,q_auto` and a `srcset` (`w_400`, `w_800`, `w_1200`); explicit `width`/`height`; hero image `fetchpriority="high"`, everything else `loading="lazy"`.
- [ ] Add skip link, `aria-current="page"` on the active nav item, visible focus styles on all links and inputs.
- [ ] Nav at 320–480 px must not overflow (design-system.md 5.1).
- [ ] Per-page `<title>`, meta description, canonical URL, Open Graph and Twitter tags via `partials/meta.njk`. Default OG image 1200 × 630 (navy background, "PAUL GRAY" in Barlow Condensed, tagline in water blue).
- [ ] Favicon: SVG monogram "PG" plus 180 px apple-touch-icon.
- [ ] `sitemap.xml` generated by Eleventy (Cloudflare Pages does **not** generate one; the brand bible is wrong on this). `robots.txt` pointing to it.
- [ ] JSON-LD `Person` on the home page (name, jobTitle "Swim coach", url, email). No `LocalBusiness` until there's a venue.
- [ ] `_headers`: security headers and a Content-Security-Policy that allows only fonts.googleapis.com, fonts.gstatic.com, res.cloudinary.com, api.web3forms.com, app.kit.com, www.youtube-nocookie.com, i.ytimg.com, and Cloudflare Web Analytics. Long cache on `/assets/*`.

### Phase 5: Pre-deploy checks and go-live

- [ ] Run the checklist in section 6.
- [ ] Merge to `main`; confirm production deploy on paulgray.com.au.
- [ ] Hand Paul the manual steps in section 7.

---

## 5. Non-goals (do not build)

- Booking, payments, pricing tables, timetables or class capacity. Paul is doing programme design first and the business side later.
- The coach dashboard / app, PASS content, Biggest Movers, or anything behind Cloudflare Access.
- Blog, CMS or newsletter archive.
- Any React, Vue, Tailwind or component library. Phase 1 animations doc said "keep the marketing site vanilla"; that stands.
- Testimonials, client logos, photos of swimmers.
- Dryland, strength, nutrition or mindset content (hard rule 1).
- Publishing the programme's level names, time standards or drill lists. These are working drafts and Paul's IP.

---

## 6. Definition of done (every PR)

- [ ] `npm run build` passes with no warnings.
- [ ] No `Col Jones`, `Tempe`, `REPLACE`, `[pick]`, `TODO` (other than flagged `TODO(paul)`), or `href="#"` in `_site`.
- [ ] Only `"public": true` credentials render. SAT and ASCA do not appear.
- [ ] No em dashes in rendered copy (`grep -r "—" _site` returns nothing).
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100 on `/`, `/pathway/`, `/records/`.
- [ ] Every page works with JavaScript disabled (content visible, contact form submits, Kit forms submit).
- [ ] Tested at 320, 375, 768, 1200 px, light and dark mode, `prefers-reduced-motion: reduce`.
- [ ] Keyboard-only pass: every interactive element reachable with visible focus.
- [ ] Old `.html` URLs redirect.

---

## 7. Manual steps for Paul (Claude Code can't do these)

| Step | Where |
|---|---|
| Create Web3Forms access key for paul@paulgray.com.au; add to `site.json` (`forms.web3formsKey`). The key is public by design | web3forms.com |
| Create two Kit forms: "Squad Pathway interest" (custom fields: suburb, child_age_band, child_stage; tag `pathway-interest`) and "Coach community waitlist" (tag `coach-community`). Turn on double opt-in. Add both form IDs to `site.json` | Kit dashboard |
| Authenticate paulgray.com.au as a sending domain in Kit (adds DKIM records) so emails don't land in spam | Kit → Settings → Email, then Cloudflare DNS |
| Fix SPF: one TXT record on paulgray.com.au, `v=spf1 include:_spf.google.com ~all` (add Kit's include only if Kit's setup asks for it). Add DMARC: `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:paul@paulgray.com.au` | Cloudflare DNS |
| Turn on Cloudflare Web Analytics for the Pages project (no cookies, no consent banner needed) | Cloudflare dashboard |
| Add Instagram and LinkedIn URLs to `site.json` when ready, or leave blank (they'll stay hidden) | `site.json` |
