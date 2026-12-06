# Wave 2 Route Implementation Report — `/connect`

**Date:** 2026-12-06  
**Route:** `/connect`  
**Files Modified / Added:**
- `src/pages/ConnectPage.ts`
- `src/styles/wave2.css` (`.proto-connect*` scoped rules)
- `src/styles/main.css` (`@import './wave2.css';`)

---

## 1. Editorial Redesign Summary

`src/pages/ConnectPage.ts` was refactored into the Phase 3 editorial system (`<main id="main-content" class="proto-connect">`), removing ~25 boxed cards and badge clutter while preserving 100% of `CONNECT_CONTENT` and `SCIFINITY_OWNER_DATA`:

1. **Editorial Hero (`.proto-connect-hero`):** Split 2-column hero pairing `c.identity` (`SCIFINITY Connect`, `Student & Guardian Consultation`, `BY APPOINTMENT ONLY`) and CTAs with a left-ruled statement column (`c.hero.headline` + `c.hero.supportingParagraphs`).
2. **Who Can Book (`.proto-connect-ledger-3`):** Replaced 3 boxed cards with a 3-column hairline ledger (`01–03`) plus a left-accented eligibility note (`c.whoCanBook.eligibilityNote`).
3. **Beyond the Classroom (`#beyond-classroom`):** Replaced the boxed card + blue callout with an uncluttered editorial pull-quote (`“${c.beyondTheClassroom.supportingLine}”`) and `c.beyondTheClassroom.body`.
4. **Support Cycle (`#support-cycle`):** Replaced two boxed card grids (`4 + 3`) with a sticky left-rail intro and a 7-stage numbered timeline ledger (`01–07`, `LISTEN` through `REVIEW`).
5. **Feedback Loop (`#feedback-loop`):** Gold-tinted editorial band (`--color-gold-subtle`) with a 6-step sequence (`Concern → Action → Observation → Feedback → Adjustment → Follow-up`) and 2-column explanation prose.
6. **Practical Measures (`.proto-connect-matrix`):** Replaced 9 separate boxed cards with a unified `3×3` hairline matrix (`01–09`).
7. **A Private Conversation (`#privacy`):** Clean asymmetric 2-column editorial prose split.
8. **Book a Consultation & Campus Hubs (`#book-consultation`):** 2-column split pairing the ruled checklist + `/admission?type=consultation` / WhatsApp CTAs with hairline campus rows (`Uttara Center` and `Patuatuli Center`).
9. **Final Dark CTA (`section-dark`):** Preserved consultation booking and WhatsApp CTAs.

---

## 2. QA & Content Invariants Verified

- Approved `CONNECT_CONTENT` and `SCIFINITY_OWNER_DATA` copy preserved verbatim (zero content file changes).
- `"Teacher"` is completely absent from `/connect` (verified by `qa-test.ts` and browser `innerText`/`textContent`).
- Zero Google Maps or `<iframe>` elements on `/connect`.
- `/admission?type=consultation` (`2` links) and `wa.me` (`4` links) verified intact.
- Screenshots: `reports/phase-4/implementation/screenshots/w2-connect__1440x900.png` and `w2-connect__390x844.png`.
