# design-system.md: paulgray.com.au

> **Suggested repo path:** `design-system.md` (repo root)
> **Written:** 2 December 2026
> **Based on:** `paul-gray-brand-design-bible.md` v1.0 and the live `style.css`. Where this file differs, this file wins for the website (see section 9).

---

## 1. Principles

- **Look stays the same.** Navy, cream, water blue, Barlow Condensed uppercase headings, Inter body. This rebuild fixes accessibility and structure; it isn't a redesign.
- **Content first, no JS required.** Every page reads and every form submits with JavaScript off.
- **Motion is optional.** Animations only enhance content that's already visible, and switch off under `prefers-reduced-motion`.
- **Mobile first.** Design at 375 px, check 320 px, then scale up. Breakpoints: 480, 700 px.

---

## 2. Tokens

Keep all existing tokens from `style.css`. Add the new ones marked ➕ and change the ones marked ✏️.

```css
:root {
  /* Neutrals */
  --col-paper:        #F4F3EF;
  --col-ink:          #0C1820;
  --col-surface:      #E8E5DE;
  --col-muted:        #4E6873;   /* ✏️ was #5A7580 (failed AA on surface) */

  /* Brand */
  --col-water:        #0087A8;   /* decorative: lane rope, borders, large display text, icons */
  --col-water-text:   #006888;   /* ➕ links and small text in water blue */
  --col-water-hover:  #00546E;   /* ✏️ was #006888 */
  --col-water-light:  #D0ECF3;
  --col-btn-bg:       #006888;   /* ➕ primary button background */
  --col-btn-text:     #FFFFFF;   /* ➕ */

  --col-border:       rgba(0, 135, 168, 0.14);
  --col-focus:        #006888;   /* ➕ */

  /* Dark strip (coach teaser, accent link) */
  --col-dark-bg:      #0C1820;
  --col-dark-text:    #F4F3EF;
  --col-dark-muted:   #7FA4B0;
  --col-dark-border:  rgba(255, 255, 255, 0.12);
  --col-dark-input:   rgba(255, 255, 255, 0.09);

  --font-display: 'Barlow Condensed', sans-serif;
  --font-body:    'Inter', sans-serif;
  --gutter:    clamp(1.25rem, 5vw, 3rem);
  --section-v: clamp(3.5rem, 8vw, 6.5rem);
  --max-width: 900px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}

@media (prefers-color-scheme: dark) {
  :root {
    --col-paper:       #0C1820;
    --col-ink:         #EEF1EE;
    --col-surface:     #131E28;
    --col-muted:       #7AA4B0;
    --col-water:       #00B8D9;
    --col-water-text:  #00B8D9;
    --col-water-hover: #33C6E0;
    --col-water-light: #0D2232;
    --col-btn-bg:      #00B8D9;
    --col-btn-text:    #0C1820;   /* ➕ navy text on bright button; white was 2.4:1 */
    --col-border:      rgba(0, 184, 217, 0.18);
    --col-focus:       #33C6E0;
    --col-dark-bg:     #0A2030;
    --col-dark-muted:  #7AA4B0;
  }
}
```

---

## 3. Typography

Unchanged from the brand bible section 3. Two clarifications:

- One `<h1>` per page. Records page section headings ("Elite Men", "Elite Women") become proper `<h3>` with a class, not inline styles.
- Move all inline heading styles (home "Who I work with", records "Long Course Records") into classes: `.section-heading` (display H2) and `.subheading` (water-blue H3).

---

## 4. Contrast fixes (WCAG 2.1 AA)

Measured ratios on the current tokens. AA needs 4.5:1 for normal text, 3:1 for large text (≥ 24 px, or ≥ 18.66 px bold).

| Pairing (current) | Ratio | Status | Fix |
|---|---|---|---|
| Muted `#5A7580` on surface `#E8E5DE` | 3.89 | ❌ | Muted → `#4E6873` (4.70) |
| Muted `#5A7580` on paper | 4.41 | ❌ | `#4E6873` (5.33) |
| Water `#0087A8` text on paper (nav links, "View →") | 3.76 | ❌ | Use `--col-water-text` `#006888` (5.67) |
| White on button `#0087A8` | 4.17 | ❌ | Button bg `#006888` (6.30) |
| Dark mode: white on button `#00B8D9` | 2.37 | ❌ | Navy text `#0C1820` on `#00B8D9` (7.59) |
| `--col-water-hover` `#006888` on water-light (credential issuer, badges) | 5.09 | ✅ | |
| Dark mode muted `#7AA4B0` on `#0C1820` | 6.65 | ✅ | |

Rule: `--col-water` is for decoration and large display text only (headline `<em>`, lane rope, section `h2` in resource groups at 1.35rem/800 counts as large). Any text under 18.66 px bold uses `--col-water-text`.

---

## 5. Components

### 5.1 Nav

```html
<header class="nav">
  <div class="container nav__inner">
    <a href="/" class="nav__logo">Paul Gray<span>{{ site.tagline }}</span></a>
    <nav class="nav__links" aria-label="Main">
      <a class="nav__link" href="/pathway/">Squad Pathway</a>
      <a class="nav__link" href="/records/">Records</a>
      <a class="nav__link" href="/resources/">Resources</a>
      <a class="btn btn--primary nav__cta" href="/#contact">Get in touch →</a>
    </nav>
  </div>
</header>
```

- `.nav__link`: `color: var(--col-water-text); font-size: 0.9rem; font-weight: 500; text-decoration: none;` underline on hover and `[aria-current="page"]`.
- Under 600 px: `.nav__inner` becomes a two-row layout (logo + CTA on row one, text links on row two, horizontally scrollable with `overflow-x: auto` if they don't fit). No hamburger; four links don't need one.
- Shorten "Records & Inspiration" to "Records" in the nav. The page H1 keeps the full title.
- Skip link before the header: `<a class="skip-link" href="#main">Skip to content</a>`, visible on focus.

### 5.2 Buttons

As the brand bible, with `background-color: var(--col-btn-bg); color: var(--col-btn-text);` on `.btn--primary`, and `.btn--ghost` using `--col-water-text` for text and border. Focus: `outline: 2px solid var(--col-focus); outline-offset: 3px;` on every `a`, `button`, `input`, `textarea`, `select`, `summary`.

### 5.3 Credentials strip

Unchanged layout. Rendered from `credentials.json` where `public: true`. Badge text: name (bold), issuer line (muted). No validity dates or numbers displayed.

### 5.4 Pathway "stages" block (new, `/pathway/`)

Five numbered cards in a responsive grid (`repeat(auto-fit, minmax(160px, 1fr))`). Each card: large number in Barlow Condensed 800 (`--col-water`), one-line description. A thin water-blue bar along the top of each card, getting progressively longer from stage 1 to 5 (CSS `width: calc(20% * n)`), to suggest progression. No level names rendered (see CLAUDE.md non-goals).

### 5.5 "At a glance" facts row (new, `/pathway/`)

Reuse `.stat-card` styling with text values instead of numbers: "Small groups + privates", "30–45 min lessons", "Inner West, venue TBC", "Opening 2027".

### 5.6 Forms

Base styles from the current `.contact-form`. Additions:

- `<select>` styled to match inputs (custom chevron via background SVG, `appearance: none`).
- Optional fields labelled "(optional)" in muted text inside the label.
- Consent line under every submit button: `.form-consent`, 0.78rem, muted, with a link to `/privacy/`.
- Status message: `<p class="form-status" role="status" aria-live="polite"></p>` below the button. States: `.is-sending`, `.is-success` (water-text colour), `.is-error` (ink colour, plus the fallback email link).
- On the dark teaser strip, inputs use `--col-dark-input` background and `--col-dark-border`.

### 5.7 Lane rope, accordion, resource item, record item, calendar item, swimmer card, footer

Keep as implemented in the current `style.css` and records inline styles, swapping any small water-blue text to `--col-water-text` and any hard-coded hex values (e.g. `.link-item--accent:hover { background: #16232e }`) for tokens.

### 5.8 Video facade (records page)

```html
<button class="video-facade" data-yt="oCNx8Xa-oug" aria-label="Play: {{ video.title }}">
  <img src="https://i.ytimg.com/vi/oCNx8Xa-oug/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
  <span class="video-facade__play" aria-hidden="true"></span>
</button>
<noscript><a href="https://www.youtube.com/watch?v=oCNx8Xa-oug">Watch on YouTube</a></noscript>
```

On click, JS swaps in `<iframe src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1" title="{{ video.title }}" ...>`. 16:9 via `aspect-ratio: 16 / 9` (drop the padding-bottom hack).

---

## 6. Form behaviour

| Form | Service | No-JS behaviour | JS behaviour |
|---|---|---|---|
| Contact (`/#contact`) | Web3Forms | Posts to `api.web3forms.com/submit`, with hidden `redirect` field set to `https://paulgray.com.au/?sent=1#contact` | `fetch` JSON, inline status message, keep honeypot `botcheck` |
| Pathway interest (`/pathway/`) | Kit native form | Posts to `app.kit.com/forms/{id}/subscriptions`; Kit shows its confirmation page | `fetch` with `Accept: application/json`, inline success: "Thanks. Check your inbox to confirm, then you'll hear first when it opens." |
| Coach waitlist (`/coaches/`, home teaser) | Kit native form | Same as above | Same, message: "You're on the list. Confirm via the email Kit just sent." |

Kit field names: `email_address`, `fields[first_name]`, `fields[suburb]`, `fields[child_age_band]`, `fields[child_stage]`. If `fetch` to Kit fails (CORS or network), fall back to a normal form submit rather than showing an error.

Error copy everywhere: "That didn't go through. Email me directly at paul@paulgray.com.au."

---

## 7. Motion (replaces AOS, CountUp.js and the hero parallax)

Remove: `aos.css`, `aos.js`, `countUp.min.js`, all `data-aos*` attributes, the parallax script and `will-change` on `.hero__image`.

Replace with this in `main.js` (about 30 lines, no dependencies):

1. On load, add `class="js"` to `<html>`. CSS only hides reveal targets under `.js`, so content is visible if JS fails.
2. If `matchMedia('(prefers-reduced-motion: reduce)').matches`, stop: no reveals, no count-up.
3. Reveal: elements with `.reveal` start at `opacity: 0; transform: translateY(12px)` (only under `.js`) and get `.is-visible` from an `IntersectionObserver` (threshold 0.15, unobserve after). Transition 500 ms `var(--ease-out)`. Stagger via `style="--i: n"` and `transition-delay: calc(var(--i) * 50ms)`, capped at 5.
4. Count-up: `.count` elements contain the **final number in the HTML** (accessible and correct with JS off). JS reads it, animates from 0 over 1.2 s with `requestAnimationFrame`, and sets `aria-hidden` on the animating span while a visually hidden span holds the real value. Skip the animation when the value is 0.

Apply `.reveal` to swimmer cards, video items and calendar items only. Not to text blocks, headings or the hero.

---

## 8. Imagery

- Profile image: Cloudinary `https://res.cloudinary.com/dr6ncein2/image/upload/f_auto,q_auto,w_800,c_fill,ar_4:5/v1755639415/Paul_-_Profile_Pic_iuzzfz.webp` with a `srcset` at 400/800/1200.
- Alt text: "Paul Gray, swim coach".
- No swimmer photos. No school logos. No stock images of children.
- OG image: generated once as a static PNG in `assets/img/og-default.png`.

---

## 9. Corrections to `paul-gray-brand-design-bible.md`

Update the bible after the rebuild ships. These sections are now out of date:

| Section | Problem | Correction |
|---|---|---|
| 1.1, 6.2 tagline | "Swim Coach · Tempe, Sydney" | "Swim Coach · Sydney" (or D4 outcome) |
| 1.1 sub-brands | Coach community "build first" | Sequencing under review (CLAUDE.md D1); private Squad Pathway programme is now the near-term client offer |
| 4.1 tokens | Muted, hover and button colours fail AA | Use section 2 of this file |
| 7.2 file structure | Flat HTML files, `Updates/` folder | Eleventy structure in CLAUDE.md section 3 |
| 7.5 SEO | "XML sitemap (Cloudflare Pages auto-generates)" | It doesn't. Eleventy generates it |
| 8.3 nav | Hard-coded inline styles, "Swimming Records" label | Section 5.1 of this file |
| 9.1 credentials | Lists SAT "pending verification" as public | SAT not public until complete (supervised hours due by 24 June 2027). ASCA = Australian Strength and Conditioning Association, public once practical hours are done |
| 10.4 pre-deploy | Plausible analytics | Cloudflare Web Analytics |
