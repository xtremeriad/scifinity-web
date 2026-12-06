# 01 — Wave 4 Route Assessment (`/vault` and `/collaboration`)

**Date:** 2026-12-07  
**Mode:** READ-ONLY Assessment & Planning (Zero source, CSS, content, asset, or Git changes)  
**Scope:** `/vault` (`src/pages/VaultPage.ts`) and `/collaboration` (`src/pages/CollaborationPage.ts`)

---

## 1. `/vault` — `src/pages/VaultPage.ts`

### Current Structure & Information Architecture
- **Content Source:** `VAULT_CONTENT` (`src/content/en/vault.ts`, `91` lines), EN-only.
- **Sections (4):**
  1. **Hero:** Centered hero (`FREE KNOWLEDGE REPOSITORY` — `The Vault — Learn Smarter.`), supporting prose, and `badge-accent` pill (`Free and open to anyone with an internet connection.`).
  2. **Category Filter Pills & Resource Repository:**
     - `6` filter buttons in `#vaultCategoryFilters`: `All Resources`, `Study Tips`, `Exam Tips`, `Physics Tips`, `Mathematics Tricks`, `Board Questions & Solutions (Planned)`.
     - `6` resource cards in `#vaultGrid` (`Physics Tips` × 2, `Mathematics Tricks` × 2, `Study Tips` × 1, `Exam Tips` × 1), each showing category badge, level, title, description, read time, and non-interactive `Free Access →` span.
  3. **Planned Expansion Notice:** Blue gradient card (`FUTURE ROADMAP` + `renderStatusBadge('PLANNED')` → `[PLANNED]`) for `Comprehensive Board & Admission Question Bank`.
  4. **Dark CTA:** `Want Personalized Mentorship in Physics & Math?` → `/programs` and `/admission`.

### Measured Metrics & Usability Findings (Browser Verified)
- **Metrics:** `2,811.7 px` (`1440×900`), `5,525.41 px` (`390×844`), `0 px` horizontal overflow, `0` console/network errors.
- **Filter Behavior (`src/router/index.ts:433–468`):**
  - Clicking `Study Tips` filters `6` → `1` card (`The Error Log Method: How to Turn Wrong Answers into High Exam Scores`).
  - **Empty-State Gap:** Clicking `Board Questions & Solutions (Planned)` filters `6` → `0` cards and leaves an empty blank void above the `FUTURE ROADMAP` section because no empty-state message exists.
  - **Accessibility Gap:** `.vault-filter-btn` relies solely on `.btn-primary` / `.btn-secondary` visual toggle without `aria-pressed="true" | "false"` or an `aria-live="polite"` result count announcement.
  - **Misleading Affordance:** Each card footer displays `Free Access →` in primary blue (`font-weight: 700`), which looks like a clickable link even though the cards are static summaries (no detail pages exist yet).
- **Baseline Screenshots:**
  - `reports/phase-4/wave-4-planning/screenshots/vault-current-1440x900-01.png`
  - `reports/phase-4/wave-4-planning/screenshots/vault-current-1440x900-02.png`
  - `reports/phase-4/wave-4-planning/screenshots/vault-current-390x844.png`

---

## 2. `/collaboration` — `src/pages/CollaborationPage.ts`

### Current Structure & Information Architecture
- **Content Source:** `552`-line controller containing inline EN + `isBn` bilingual copy alongside `SCIFINITY_OWNER_DATA.contact`.
- **Sections (4 major bands, `28` cards, `8` badges):**
  1. **Hero & Section 1 (`Academic Collaboration`):** Centered hero (`COLLABORATION & PARTNERSHIPS`), `Academic Collaboration` heading, 3 cards (`Academic Outreach`, `Guardian Partnership`, `Educational Exchange`).
  2. **Section 2 (`#adyanta` — Educational Publishing Overview):** `About Adyanta`, 4 `adyantaProducts` cards (`Flash Cards`, `Writing Books`, `Story & Rhymes Books`, `Islamic Books`), learning values (`জ্ঞান • কৌতূহল • আনন্দ • বিকাশ`), bilingual taglines (`কৌতূহল থেকে জ্ঞানের পথে।` / `From Curiosity to Knowledge.`), `adyanta-social-qr.png` (`314,595` bytes, `140×140 px`), official contact (`01512-392682`, `team.adyanta@gmail.com`, `Banglabazar, Dhaka`), and Independent Ecosystem Notice (`Adyanta is an independent educational publishing business...`).
  3. **Section 3 (`#student-collaboration`):** `STUDENT COLLABORATION WITH ADYANTA` (`Create. Contribute. Experience the Real World.`), 4 role cards (`WRITER`, `PROOFREADER`, `PRESENTER`, `PROMOTER`) + `Other Creative Roles` card, `Paid Student Collaboration` box, 4 `Benefits of Participating` cards, green `MESSAGE FOR GUARDIANS` card (`LET YOUR CHILD LEARN BEYOND THE CLASSROOM.`), 5-step `How the Collaboration Works` cards (`APPLY` → `GET PAID`), and Eligibility CTA (`WhatsApp: 01512-392682`, `Email: team.adyanta@gmail.com`).
  4. **Section 4 (Dark CTA):** `Initiate an Institutional or Academic Discussion` + SCIFINITY WhatsApp/Email.

### Measured Metrics & Findings (Browser Verified)
- **Metrics:** **`6,033.21 px`** (`1440×900`), **`11,140.95 px`** (`390×844` — `main` alone is `8,836.5 px`!), `0 px` horizontal overflow, `0` console/network errors.
- **Visual & Architectural Issues:**
  - Extreme vertical length and `28`-card fatigue dilute key pathways (`Academic Partnerships` vs. `Adyanta Publishing` vs. `Student Creative Roles`).
  - Repeated `CARD 01–04` / `STEP 01–05` badges and nested card-inside-section boxes.
  - `adyanta-social-qr.png` (`314.6 KB`) sits inside an ad-hoc box rather than matching `.proto-qr-frame` editorial proportions.
- **Critical `qa-test.ts` Coupling:** `renderCollaborationPage()` is called directly by `qa-test.ts` (lines 224–240) and **must** preserve all 16 asserted strings in the rendered HTML output (`Academic Collaboration`, `01512-392682`, `team.adyanta@gmail.com`, `Banglabazar, Dhaka`, `/assets/adyanta-social-qr.png`, all 4 product categories, bilingual taglines/values, all 4 roles + `Other Creative Roles`, `Paid Student Collaboration`, all 4 benefits, guardian message, and 5-step process).
- **Baseline Screenshots:**
  - `reports/phase-4/wave-4-planning/screenshots/collab-current-1440x900-01.png`
  - `reports/phase-4/wave-4-planning/screenshots/collab-current-1440x900-02.png`
  - `reports/phase-4/wave-4-planning/screenshots/collab-current-390x844.png`
