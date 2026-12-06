# Wave 2 Route Implementation Report — `/locations`

**Date:** 2026-12-06  
**Route:** `/locations`  
**Files Modified / Added:**
- `src/pages/LocationsPage.ts`
- `src/styles/wave2.css` (`.proto-locations*`, `.proto-loc-*` scoped rules)
- `src/styles/main.css` (`@import './wave2.css';`)

---

## 1. Editorial Redesign Summary

`src/pages/LocationsPage.ts` was refactored into the Phase 3 editorial system (`<main id="main-content" class="proto-locations">`) incorporating all three mandatory plan revisions:

1. **Editorial Hero (`.proto-loc-hero`):** Clean left-aligned hero with `c.hero.eyebrow`, `c.hero.headline`, and `c.hero.supporting`.
2. **Shared System Principles (`.proto-loc-standards`):** Replaced 4 boxed cards with a 4-column top-ruled editorial strip (`STANDARD 01–04`).
3. **Campus Dossiers (`Uttara Center` & `Patuatuli Center`):**
   - Header displays campus name (`loc.name`) and city (`loc.city`); unsupported `Confirmed Center` label removed.
   - **4:3 Visual Frame (`.proto-loc-frame`):** Honest inline SVG schematic campus locator placeholder labeled `Campus photography pending` (no fabricated facility photographs, no external map iframes).
   - **Metadata Ledger (`.proto-loc-meta-ledger`):** Official Location (`loc.addressRequired`), Class Days (`loc.daysSchedule`), and Daily Batch Timings (`loc.batches`).
   - **Story Prose:** Existing `loc.story` paragraphs retained cleanly with **no `THE STORY` heading**.
   - **`THE ENVIRONMENT`:** Exact `THE ENVIRONMENT` heading preserved with ruled checklist items (`loc.environment`).
   - **Placement CTA:** Preserved `/admission?loc=${loc.id}` (`data-route="/admission"`).
4. **Master Daily Schedule Bar (`.proto-loc-schedule-bar`):** 4-column tabular schedule bar showing:
   - `Dawn Batch`: `7:00 AM–8:30 AM`
   - `Zenith Batch`: `8:45 AM–10:15 AM`
   - `Prime Batch`: `3:30 PM–5:00 PM`
   - `Vesper Batch`: `5:15 PM–6:45 PM`
5. **Final Dark CTA (`section-dark`):** Preserved `/admission` and `/programs` CTAs.

---

## 2. QA & Content Invariants Verified

- Approved `LOCATIONS_CONTENT` and `SCIFINITY_OWNER_DATA` copy preserved verbatim (zero content file changes).
- `THE ENVIRONMENT` present in both campus dossiers.
- `THE STORY` heading absent (`qa-test.ts` + browser check).
- `Confirmed Center` absent (`browser` `innerText` / `textContent` check).
- Screenshots: `reports/phase-4/implementation/screenshots/w2-locations__1440x900.png` and `w2-locations__390x844.png`.
