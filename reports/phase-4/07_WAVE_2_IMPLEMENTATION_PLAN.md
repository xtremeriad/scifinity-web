# Phase 4.2 — Wave 2 Implementation Plan (`/connect` and `/locations`)

**Date:** 2026-12-06  
**Status:** **PROPOSED FOR OWNER APPROVAL (Implementation NOT started)**  
**Scope:** Two public routes only — `/connect` and `/locations`

---

## 1. Objective & Design Standard

Align **SCIFINITY Connect (`/connect`)** and **Locations (`/locations`)** with the Phase 3 editorial design system (`proto-*` spacing, typography, hairline ledgers, alternating `--color-bg-paper` / `--color-bg-surface-warm` / `--color-ink-obsidian` bands, `proto-reveal` progression) established across `/`, `/system`, `/programs/hsc`, and Wave 1, while preserving 100% of approved English/Bengali copy, functional links, WhatsApp / `/admission` CTAs, and automated QA invariants.

---

## 2. Route 1 — `/connect` (`src/pages/ConnectPage.ts`)

### Current Structural Issues (Observed in `ConnectPage.ts` & Phase 4.0 Assessment)
1. **Heavy Boxed Hero & Card Saturation (`~25` cards, `~15` badges, `~6,273 px` height):**
   - Hero wraps `headline` + `supportingParagraphs` inside a white elevated card (`card card-elevated` at lines 35–45) instead of an editorial hero band.
   - `whoCanBook` uses 3 boxed cards (`CONSULTATION ACCESS` labels repeated).
   - `beyondTheClassroom` wraps a single reassurance quote inside an elevated card + blue callout box; Phase 4.0 noted background quote/badge visual noise behind `"Talk to us about your problems. Don't be afraid."`.
   - `supportCycle` renders 7 stages in two separate boxed card grids (`4 + 3`) with `STAGE 01–07` badges.
   - `feedbackLoop` places a 6-step arrow bar and explanation inside a gold-bordered card (`#FFFBEB`).
   - `practicalMeasures` renders 9 boxed cards (`3×3` grid).
   - `privacy` and `booking` / `locations` add 3 more large white elevated cards.

### Proposed Editorial Redesign
1. **Editorial Hero (`proto-adm-hero` / `.proto-connect-hero`):**
   - Clean left-aligned or centered editorial hero on `--color-bg-surface-warm` / subtle radial wash, removing the heavy boxed white card around `c.hero.headline` and `c.hero.supportingParagraphs`.
   - Keep `c.identity.eyebrow` (`BY APPOINTMENT ONLY` / `c.hero.appointmentLabel` rendered cleanly without pill clutter), `h1` (`c.identity.heading`), subheading, hero headline & supporting paragraphs, and primary/WhatsApp CTAs (`#book-consultation` + `https://wa.me/...`).
2. **Who Can Book (`c.whoCanBook`):**
   - Replace 3 boxed cards with a clean **3-column editorial ledger** (`border-top` rules + `01 / 02 / 03` hairline indices, zero nested badges) plus a clean border-left editorial note for `c.whoCanBook.eligibilityNote`.
3. **Beyond the Classroom (`#beyond-classroom`):**
   - Full-width warm surface band (`--color-bg-surface-warm`) with an **uncluttered editorial pull-quote** for `“${c.beyondTheClassroom.supportingLine}”` (no overlapping quote glyph or boxed card) followed by `c.beyondTheClassroom.body`.
4. **The SCIFINITY Connect Support Cycle (`#support-cycle` — 7 Stages):**
   - Convert from two boxed card grids (`4 + 3`) into a **2-column sticky-intro + numbered editorial timeline ledger** (`01` through `07` with connecting hairline rule / clean vertical progression), matching `/system` and `/programs/hsc` rhythm and cutting vertical bloat.
5. **The SCIFINITY Feedback Loop (`#feedback-loop` — 6 Steps):**
   - Keep the gold accent identity cleanly as a **subtle hairline horizontal step sequence** (`01`–`06` on crisp `--color-gold-bg` / hairline borders) paired with the 2 editorial explanation paragraphs in a 2-column or clean prose layout—no heavy outer gold card box.
6. **Practical Measures (`c.practicalMeasures` — 9 Items):**
   - Replace 9 separate boxed cards with a **structured 3×3 hairline matrix** (top rule + subtle vertical/horizontal dividers on `--color-bg-paper`) so all 9 items scan effortlessly as a unified reference grid.
7. **A Private Conversation (`#privacy`):**
   - Clean editorial split or focused prose band with `CONFIDENTIALITY & TRUST` eyebrow, removing unnecessary elevated card chrome.
8. **Book a Consultation & Campus Hubs (`#book-consultation`):**
   - Asymmetric 2-column split:
     - **Left:** Appointment details, checklist (`c.booking.points`), primary button (`/admission?type=consultation` with `data-route`), and WhatsApp link.
     - **Right:** Uttara & Patuatuli campus hubs (`SCIFINITY_OWNER_DATA.locations`, `By appointment`, schedule days, `contact.email`) styled with clean hairline rows rather than heavy nested cards.
   - **Important QA Invariant:** Keep `"Teacher"` absent on `/connect` and keep Google Maps embeds excluded on `/connect` (`qa-test.ts` assertions).
9. **Dark Editorial Final CTA Band (`section-dark`):**
   - Preserves `Book a Consultation` (`/admission?type=consultation`) and WhatsApp CTA on obsidian dark ground.

---

## 3. Route 2 — `/locations` (`src/pages/LocationsPage.ts`)

### Current Structural Issues (Observed in `LocationsPage.ts` & Phase 4.0 Assessment)
1. **Card-Heavy Vertical Stack (`11` cards, `~3,442 px` height):**
   - `sharedSystemPrinciples` renders 4 boxed cards (`STANDARD 01–04`).
   - Each campus (`Uttara Center`, `Patuatuli Center`) is wrapped in a tall elevated white card containing 5 nested boxes (Official Location, Class Days green box, Daily Batch Timings `2×2` grid, Story box, and `THE ENVIRONMENT` box).
   - `standardTimings` sits in another elevated white card (`Master Daily Schedule Across Batches`).
   - Lacks visual campus framing (`4:3` architectural/environment placeholders or clean schematic SVG locator cues as noted in Phase 4.0).

### Proposed Editorial Redesign
1. **Editorial Hero (`proto-adm-hero` / `.proto-loc-hero`):**
   - Clean editorial hero on warm paper with `c.hero.eyebrow`, `h1` (`c.hero.headline`), and `c.hero.supporting`.
2. **Shared System Principles (`c.sharedSystemPrinciples` — 4 Standards):**
   - Replace 4 boxed cards with a **4-column hairline editorial strip** (`01`–`04` top-ruled columns), matching the Phase 3 system rhythm.
3. **Campus Hubs Comparison (`Uttara Center` & `Patuatuli Center`):**
   - Side-by-side **2-column editorial campus dossiers** with clean surface contrast (`--color-bg-paper` with hairline borders, zero deep nested shadows):
     - Header: Campus name and city (remove the unsupported `Confirmed Center` label).
     - Clean **4:3 visual campus frame** (honest architectural placeholder / lightweight inline SVG schematic locator cue—no fake stock photos, no external map iframe bloat).
     - Structured metadata table/ledger: **Official Location** (`loc.addressRequired`), **Class Days** (`loc.daysSchedule` — `Sat / Mon / Wed` for Uttara, `Sun / Tue / Thu` for Patuatuli), and **Daily Batch Timings** (`loc.batches`).
     - Story prose (`loc.story`): retain the existing story paragraphs as clean editorial prose without adding a `THE STORY` heading.
     - **THE ENVIRONMENT** (`loc.environment`) rendered with the exact heading **`THE ENVIRONMENT`** preserved (`qa-test.ts` invariant) as a crisp ruled checklist.
     - Bottom CTA: `Apply for ${loc.name} Placement →` (`/admission?loc=${loc.id}`, preserving query param routing).
4. **Master Daily Schedule (`c.standardTimings`):**
   - Compact **4-column tabular schedule bar** displaying the approved slots: **Dawn (7:00–8:30 AM)**, **Zenith (8:45–10:15 AM)**, **Prime (3:30–5:00 PM)**, and **Vesper (5:15–6:45 PM)** with crisp monospace/tabular numerals.
5. **Dark Editorial Final CTA Band (`section-dark`):**
   - Preserves `c.cta.headline`, primary and secondary CTAs (`data-route`).

---

## 4. Shared Architecture, CSS & QA Constraints

- **CSS Scope:** Add dedicated Wave 2 styles under `src/styles/` (e.g., `proto-connect.css` / `proto-locations.css` imported in `src/styles/main.css`) using existing design tokens (`--color-bg-paper`, `--color-bg-surface-warm`, `--color-ink-obsidian`, `--color-primary`, `--color-gold-*`, `--color-border`). Do **not** alter Phase 3 (`proto-home`, `proto-system`, `proto-hsc`) or Wave 1 styles.
- **No Content Changes:** Zero edits to `src/content/en/connect.ts`, `src/content/en/locations.ts`, `src/content/bn/*`, or `src/content/placeholders.ts` unless a structural typo is explicitly approved.
- **Protected QA Invariants to Preserve:**
  - `THE ENVIRONMENT` present on `/locations`.
  - `"Teacher"` absent on `/connect`.
  - No Google Maps embed on `/connect`.
  - All `/admission?type=consultation` and `/admission?loc=${loc.id}` query routes intact.
  - All 5 protected asset SHA-256 checksums untouched.

---

## 5. Verification Plan for Wave 2 (Upon Owner Approval)

1. `npx tsc --noEmit` (0 errors)
2. `npm run build` (production bundle clean)
3. `npx tsx src/qa-test.ts` (all assertions passing)
4. Browser verification of `/connect` and `/locations` at `1440×900` and `390×844` (`0 px` overflow, `0` console/page errors, visual screenshot audit)
5. Regression check of `/` (`desktop` + `mobile`), `/system`, `/programs/hsc`, and all 5 Wave 1 routes.
