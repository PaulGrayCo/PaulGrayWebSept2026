# content.md: page copy and data for the paulgray.com.au rebuild

> **Suggested repo path:** `content.md` (repo root)
> **Written:** 2 December 2026
> **Rule for Claude Code:** use this copy as written. Anything marked `TODO(paul)` needs Paul's input; render a sensible placeholder and list it in the PR summary. Don't add facts that aren't here.

---

## 1. `src/_data/site.json`

```json
{
  "name": "Paul Gray",
  "tagline": "Swim Coach · Sydney",
  "url": "https://paulgray.com.au",
  "email": "paul@paulgray.com.au",
  "homeLead": "pathway",
  "programmeName": "Squad Pathway",
  "programmeOpening": "2027",
  "nameEmployer": false,
  "employerShort": "a Sydney school",
  "employerFull": "Trinity Grammar School, Summer Hill",
  "showAdults": false,
  "social": { "instagram": "", "linkedin": "" },
  "forms": {
    "web3formsKey": "",
    "pathwayKitId": "",
    "coachKitId": ""
  }
}
```

---

## 2. Home page (`/`)

**Title:** `Paul Gray | Swim Coach · Sydney`
**Meta description:** `Paul Gray, swim coach in Sydney. Coaching a school development squad and building the Squad Pathway: learn-to-swim designed to get kids squad-ready.`

### Hero

- Eyebrow: `Swim coach · Sydney`
- Headline: `Swim coach.` / `Building <em>the pathway</em>.`
- Body (when `nameEmployer` is false):
  > I coach a development squad at a Sydney school, and I'm building a learn-to-swim programme for Inner West families that's designed from the first lesson to get kids squad-ready. It isn't open yet. Register interest and you'll hear first.
- Body (when `nameEmployer` is true): replace the first clause with `I coach the development squad at Trinity Grammar School, Summer Hill,`
- Buttons: `Register interest →` (primary, `/pathway/`) and `Get in touch` (ghost, `#contact`)

### Credentials strip

Label: `Current credentials`. Render from `credentials.json` (section 3).

### What I do (replaces "Who I work with")

Section heading: `What I do.` Three accordion items:

1. **Development squad coaching**
   > I coach a school development squad: younger swimmers building the aerobic base, stroke mechanics and squad habits they need for the next squad up. Structured sessions, clear standards, and a lot of attention on how each swimmer learns.
2. **Squad Pathway: opening {{ programmeOpening }}**
   > A learn-to-swim programme built backwards from what squad coaches need. All four strokes taught properly, plus streamlines, turns, starts and how to read the clock and the set board. Small groups and private lessons in the Inner West. [Find out more →](/pathway/)
3. **For coaches and instructors**
   > I'm putting together a place for coaches, teachers and instructors to share what works on deck: discipline, connection, trust, and the craft side of coaching that accreditation courses don't cover. [Join the waitlist →](/coaches/)

Do not render the old "Adult Fitness Swimmers" item unless `showAdults` is true.

### Coach teaser (dark strip)

- Heading: `Something for coaches is coming.`
- Body: `A place for coaches, teachers and instructors to share what works on deck. Not live yet.`
- Button: `Join the coach waitlist →` linking `/coaches/` (no form on the home page)

### Contact

- Heading: `Get in touch.`
- Body: `Questions about coaching, the Squad Pathway, or anything else. Email works best, and I'll reply within a few days.`
- Details: email link; location `Sydney Inner West`
- Form: name, email, message. Consent line: `I'll only use your details to reply. See the [privacy policy](/privacy/).`
- Success: `Received. I'll be in touch soon.`

---

## 3. `src/_data/credentials.json`

```json
[
  { "name": "Swim Squad Fundamentals", "issuer": "Swim Australia (SSF)", "public": true },
  { "name": "First Aid, CPR & Advanced Resuscitation", "issuer": "HLTAID009, 011, 012, 015", "public": true },
  { "name": "Working With Children Check", "issuer": "NSW, current", "public": true },
  { "name": "Safeguarding Children in Sport", "issuer": "Sport Integrity Australia (2 courses)", "public": true },
  { "name": "Anti-Doping Fundamentals", "issuer": "Sport Integrity Australia", "public": true },

  { "name": "Swim Australia Teacher", "issuer": "Swim Australia (SAT)", "public": false,
    "status": "In progress. Supervised hours to complete by 24 June 2027" },
  { "name": "Strength & Conditioning Level 1", "issuer": "Australian Strength and Conditioning Association", "public": false,
    "status": "Workshop complete 30 November 2026. Practical hours outstanding" }
]
```

When a credential is finished, Paul flips `public` to `true`. Nothing else changes.

---

## 4. Squad Pathway page (`/pathway/`)

**Title:** `Squad Pathway | Learn-to-Swim to Squad · Paul Gray`
**Meta description:** `A learn-to-swim programme for Inner West kids, built to get them squad-ready: all four strokes, turns, starts and squad skills. Opening 2027. Register interest.`

### Header

- Label: `Inner West, Sydney · Opening {{ programmeOpening }}`
- H1: `Squad Pathway.`
- Intro:
  > A learn-to-swim programme built backwards from what squad coaches need. Kids learn all four strokes properly, and pick up the skills most swimmers only meet when they join a squad: streamlines, turns, starts, and reading the clock and the set board.

### At a glance (facts row)

`Small groups + private lessons` · `30–45 minute lessons` · `Inner West, venue TBC` · `Opening {{ programmeOpening }}`

### Who it's for

> Kids who are moving into proper freestyle arm action and are ready to learn the other strokes. The programme runs from there to squad-ready. It isn't a babies or water-familiarisation programme.
>
> It's built for kids heading towards squad swimming, and it suits kids who swim for health and fitness too. Good mechanics are what make swimming something you can keep doing for life.

### How it works

Five stages (render as the stages block, numbers only, no level names):

1. Freestyle with proper arm action and breathing. Streamlines from week one.
2. Backstroke and breaststroke built properly, with kick standards.
3. Butterfly, turns, and first steps reading the pace clock.
4. Race skills: starts, turns and finishes, against time standards.
5. Squad-ready: all four strokes legal and to a time standard, common squad drills known by name, set board and clock reading sorted.

Approved by Paul on 2 December 2026. He may adjust the wording during the build.

**Moving up**
> Swimmers move up when they meet the skill standard for their stage and, in the later stages, a time standard. Each stage also adds one squad skill, like reading the pace clock, tested in the water. Nobody moves up on age alone.

**Lessons**
> Small groups are the core of the programme, with private lessons available at every stage. Lessons start at 30 minutes and build to 45 minutes in the later stages, so swimmers are ready for squad-length sessions.

**Where, when and cost**
> Inner West, venue to be confirmed. Opening in {{ programmeOpening }}. Pricing will be set before launch; people on the interest list hear first.

### About the coach

> I'm Paul Gray. I coach a development squad at a Sydney school and hold Swim Squad Fundamentals accreditation. I swam competitively through school in South Africa, then raced open water. I built this programme because squad coaches keep getting swimmers who can swim, but can't yet train.

`TODO(paul): approve or rewrite the last sentence.`

### Register interest form

| Field | Type | Required |
|---|---|---|
| First name | text | yes |
| Email | email | yes |
| Suburb | text | yes |
| Child's age | select: 5–6, 7–8, 9–10, 11–12, 13+ | optional |
| Where they're at now | select: Learning freestyle arms · Swims freestyle and one other stroke · Swims all four strokes · Already in a squad | optional |

- Helper text above the form: `Please don't include your child's name. I'll ask for what I need when lessons open.`
- Button: `Register interest →`
- Under button: `No spam. You'll hear from me when venue, times and pricing are set.` plus the privacy consent line.
- Success: `Thanks. Check your inbox to confirm, then you'll hear first when it opens.`

---

## 5. Records page (`/records/`) fixes

**Title:** `Swimming World Records & Calendar | Paul Gray`
**Meta description:** `Every current long course world record, the major swimming meets coming up, and the swimmers setting the pace. Checked December 2026.`

### 5.1 Intro (replace)

> Every current long course world record, the major meets coming up, and some of the swimmers setting the pace right now. Useful for swimmers, parents and coaches who want to know what fast looks like at the top of the sport.

### 5.2 World records table

Spot-checked on 2 December 2026 against current reporting; the key 2026 changes are correct: McEvoy 50 free 20.88 (China Open, 20 March 2026), Liebmann 1500 free 14:26.79 (European Championships, Paris, 15 August 2026), Steenbergen 100 free 51.68 (Sette Colli, Rome, 27 June 2026), Douglass 50 free 23.19 (Pan Pacs, Irvine, 15 August 2026), McIntosh 200 fly 2:01.65 (Canadian Trials, Montreal, 5 July 2026), Walsh 100 fly 54.33 (May 2026).

Changes:
- Women's 50 free meta: `🇺🇸 Pan Pacs, Irvine, Aug 2026 · broke her own 23.49 from the heats that morning`
- Add `"lastChecked": "2026-12-02"` to `records.json` and render the footer note from it: `Checked against World Aquatics ratified records and recent results, December 2026. Records move fast at this level, so check worldaquatics.com for anything time-sensitive.`

### 5.3 Stat strip

| Card | Change |
|---|---|
| 1 | Keep: `3 / 14` "Men's records still from the 2009 supersuit era" (200 free, 800 free, 200 back; matches the table) |
| 2 | Keep `0 / 14`; label: `Women's supersuit-era records left. The last, the 200 fly, fell in July 2026` |
| 3 | **Fix: `7` → `4`**; label: `Individual long course world records held by Summer McIntosh: 400 free, 200 fly, 200 IM, 400 IM`. The old "7" contradicted the table on the same page |

### 5.4 Competition calendar

Sort by date. Add `verified` and `source` to each entry; unverified items show a small `Dates TBC` badge.

| Event | Location | Date | Status |
|---|---|---|---|
| NSW Long Course Championships | Sydney Olympic Park Aquatic Centre | Mar–Apr 2027 | Verify on NSW Swimming site |
| Australian Swimming Championships | `TODO: verify` | 2027 | Verify on swimming.org.au; "Brisbane, April" is unconfirmed |
| **World Aquatics Championships** | **Budapest, Hungary** · Long Course | **26 Jun – 18 Jul 2027** | ✅ Verified. The current page wrongly says Singapore (that was 2025) |
| World Aquatics Swimming World Cup | Multiple cities · Short Course | Oct–Nov 2027 | Verify on worldaquatics.com |
| Olympic Games | Los Angeles, USA | Jul 2028 | Verify swimming dates on la28.org |
| ~~Pan Pacific Championships, Aug 2028~~ | | | **Remove.** Pan Pacs were held in Irvine in August 2026; there isn't one in 2028 |

### 5.5 Swimmer cards

Keep a `source` URL and `lastChecked` date on every card in `swimmers.json` (not rendered). Use these rewrites for verified cards:

- **Cameron McEvoy 🇦🇺**: `Broke the oldest men's sprint record in the book: 20.88 in the 50 m freestyle at the 2026 China Open, ending César Cielo's supersuit-era mark. Known for a low-volume, strength-led training model.`
- **Léon Marchand 🇫🇷**: `The medley benchmark. Holds both the 200 m and 400 m IM world records, the 400 taking down Michael Phelps' mark from 2008.`
- **Pan Zhanle 🇨🇳**: keep current bio.
- **Summer McIntosh 🇨🇦**: `Holds four individual long course world records: 400 free, 200 fly, 200 IM and 400 IM. Her 200 fly in July 2026 ended the last women's supersuit-era record.`
- **Kate Douglass 🇺🇸**: `Broke the 50 m freestyle world record twice in one day at the 2026 Pan Pacs, finishing at 23.19. World class across freestyle, breaststroke and IM.`
- **Marrit Steenbergen 🇳🇱**: `Two-time world 100 m freestyle champion. Broke Sarah Sjöström's nine-year-old world record with 51.68 in Rome, June 2026.`
- **Gretchen Walsh 🇺🇸**: `Sprint butterfly specialist. Lowered the 100 m butterfly world record three times in 12 months, most recently to 54.33 in May 2026.`
- **Kaylee McKeown 🇦🇺**: `Australia's backstroke benchmark. Holds the 200 m backstroke world record (2:03.14) and has won Olympic gold in both the 100 m and 200 m backstroke.` (The current bio says she holds the 50, 100 and 200 records; the page's own table shows Regan Smith holds the 100.)
- **Katie Ledecky 🇺🇸**: `The greatest distance swimmer of all time. Holds the 800 m and 1500 m freestyle world records and hasn't lost a 1500 final since 2010.`

**Hold back (set `public: false`) until verified**, because the current bios contain errors or claims I couldn't confirm:

| Swimmer | Problem |
|---|---|
| Hubert Kós | US college racing is short course **yards**, not short course metres; the "SCM records" claim is wrong as written |
| Ilya Kharun | Mixes courses ("SCM 50 m butterfly U.S. Open record") |
| Jordan Crooks | "U.S. Open record in the 50 m backstroke" is unclear on course and event |
| Kristóf Milák | "Most sub-51 100 fly swims in history" unverified |
| Egor Kornev | Russian swimmers compete internationally as neutral athletes; the 🇷🇺 flag and framing need checking |
| Adam Peaty | Card says "Adam Ramsay-Peaty" but the records table says "Adam Peaty". Confirm the name he competes under, then make both match |
| Josh Liendo | Commonwealth Games result and short course record need a source |
| Pieter Coetze | 2026 World Cup overall title needs a source |
| Carson Foster | Generic but fine; keep if Paul wants six men on the page |

### 5.6 Essential viewing

Intro (replace): `Three videos worth your time: how a modern sprint programme gets built, and how fast the 50 and 100 freestyle have moved over the decades.`

`src/_data/videos.json` (order assumed to match the current page; check each ID plays the right video before merging):

```json
[
  {
    "id": "oCNx8Xa-oug",
    "title": "How We Built the Fastest Swimmer in History",
    "desc": "Cam McEvoy's support team on rebuilding his sprint training after Tokyo: far less volume, race pace every week, and strength and mobility planned alongside the swimming. It runs from Paris gold to his 20.88 world record."
  },
  {
    "id": "pAXA6buCbpY",
    "title": "Fastest Men Swimmers in the 50m Freestyle Every Year 1976–2026",
    "desc": "The fastest men's 50 freestyle of each year, from 1976 to 2026. A good way to see how far sprinting has moved."
  },
  {
    "id": "spyPDF8KL4Q",
    "title": "Fastest Female Swimmers in the 100m Freestyle Every Year 1956–2026",
    "desc": "Seventy years of the women's 100 freestyle, year by year, finishing with the 2026 world record."
  }
]
```

- Every iframe/facade uses `title` as its accessible name and its play-button label.
- Video descriptions say what's in the video. Don't add training advice drawn from them (hard rule 1).

---

## 6. Resources page (`/resources/`)

**Title:** `What I Recommend | Paul Gray`
**Meta description:** `Coaching tools, courses and swim gear I use and recommend, for coaches, swimmers and parents. Nothing sponsored.`

Header body:
> Tools, courses and gear I use on deck or in my own coaching development, for coaches and for swimmers and parents. Nothing here is sponsored. If I ever add affiliate links, they'll be labelled.

| Group | Item | Note | URL |
|---|---|---|---|
| On deck | Finis 3x100 stopwatch | Cumulative split mode makes timing several swimmers on your own far less painful. | `TODO(paul)` |
| On deck | Whiteboard and dry-erase markers | Still the fastest way to explain a set poolside. | none (no link) |
| Learning & accreditation | Swim Australia: Swim Squad Fundamentals (SSF) | The entry point into competitive squad coaching in Australia. | Swim Australia course page (verify) |
| Learning & accreditation | Swim Australia Teacher (SAT) | Foundation accreditation for learn-to-swim teachers. | Swim Australia course page (verify) |
| Learning & accreditation | Australian Swim Coach Course | The next Swimming Australia coaching course after SSF. | swimming.org.au (verify course name and URL) |
| Learning & accreditation | ASCA Level 1 (Australian Strength and Conditioning Association) | The standard entry point in Australia if you want to understand dryland and strength work properly. | strengthandconditioning.org (verify) |
| Learning & accreditation | Sport Integrity Australia eLearning | Free safeguarding and anti-doping courses. Worth doing whatever level you coach. | Sport Integrity Australia eLearning (verify) |
| Coaching tools | Kinovea | Free video analysis. Good enough for stroke breakdown without paying for anything. | kinovea.org |
| Coaching tools | Google Sheets | Still the simplest way to track times and session plans. | sheets.google.com |
| Swim gear | Goggles, fins, paddles, cap | Keep the four items in the data file with `public: false` until Paul names his picks | |

**Remove:** the "ASCA (American Swimming Coaches Association)" entry. It described the wrong organisation and the "Development Coach" pathway it mentioned has been replaced.

---

## 7. Coaches page (`/coaches/`)

**Title:** `For Coaches | Paul Gray`
**Meta description:** `A community for swim coaches, teachers and instructors, focused on the craft of coaching on deck. Not live yet. Join the waitlist.`

- Label: `For coaches, teachers and instructors`
- H1: `Something for coaches is coming.`
- Body:
  > Accreditation teaches you the strokes and the session structure. It doesn't teach you how to run a lane of kids who won't listen, or how to get a nervous swimmer to trust you enough to put their face in.
  >
  > I'm building a place for coaches, teachers and instructors to share what works on deck. The starting point is a simple idea: environment before technique. Discipline, connection and trust come first, and the technical work lands once they're in place.
  >
  > It's not live yet. Join the waitlist and you'll hear when it is.
- Form: first name (optional), email (required). Button `Join the waitlist →`. Note: `No spam. Updates only when there's something ready.` plus privacy consent line.

---

## 8. Link-in-bio (`/links/`)

Order:
1. `Squad Pathway: register interest` (primary style, `/pathway/`)
2. `Get in touch` (`mailto:paul@paulgray.com.au`)
3. `Coach community waitlist` (accent style, `/coaches/`)
4. `Swimming world records` (`/records/`)
5. `What I recommend` (`/resources/`)
6. `Homepage` (`/`)

Social icons render only when `site.social` URLs are set. Email icon always shows.

---

## 9. Privacy policy (`/privacy/`)

**Title:** `Privacy | Paul Gray`

`TODO(paul): have this checked before you start taking bookings or payments; it covers the interest lists only.`

> ## Privacy
>
> *Last updated: {{ build date, e.g. 2 December 2026 }}*
>
> This site is run by Paul Gray, a sole trader in Sydney. This page explains what I collect through the site and what I do with it.
>
> **What I collect**
> - **Contact form:** your name, email address and message.
> - **Squad Pathway interest list:** your first name, email, suburb and, if you choose, your child's age range and current swimming stage. I don't ask for your child's name, school or date of birth, and please don't include them.
> - **Coach waitlist:** your email address and, if you choose, your first name.
>
> **Why**
> To reply to you, to tell you when the Squad Pathway or the coach community opens, and to plan things like venue and lesson times.
>
> **Where it goes**
> Contact form messages are passed to my email by a form service called Web3Forms. Interest and waitlist sign-ups are stored with Kit (an email service). Both services may store data outside Australia, including in the United States. I don't sell or share your details with anyone else.
>
> **Your choices**
> Every email I send has an unsubscribe link. You can ask me to see, correct or delete your details at any time by emailing paul@paulgray.com.au.
>
> **Analytics**
> The site uses Cloudflare Web Analytics, which counts visits without cookies and without identifying you.
>
> **Questions**
> Email paul@paulgray.com.au.

---

## 10. 404 page

- H1: `Wrong lane.`
- Body: `That page doesn't exist, or it's moved.`
- Buttons: `Back to home →`, `Squad Pathway →`
