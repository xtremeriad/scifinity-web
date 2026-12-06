# Wave 3 Route Implementation Report — `/why-scifinity`

**Date:** 2026-12-07  
**Route:** `/why-scifinity`  
**Owner Decisions Applied:**
- `W3-D2 Option A` — CSS-only sticky left rail (`position: sticky`), zero `router/index.ts` changes
- `W3-D3 Option A` — purely typographic with approved founder signature, no notebook/classroom placeholder
**Files Modified / Added:**
- `src/pages/WhyScifinityPage.ts`
- `src/styles/wave3.css` (`.proto-why*` scoped rules)
- `src/styles/main.css` (`@import './wave3.css';`)

---

## 1. Editorial Redesign Summary

`src/pages/WhyScifinityPage.ts` was refactored into `<main id="main-content" class="proto-why">`, replacing 24 boxed cards with a structured editorial essay:

1. **Editorial Hero:** Clean left-aligned hero (`ORIGIN & PURPOSE` — `Why Does SCIFINITY Exist?`).
2. **The Beginning (2014):** `680 px` narrative prose (`c.beginning.paragraphs`) with founder attribution and `founder-signature-transparent-candidate-v2.png`.
3. **Systemic Challenges (`.proto-w3-grid-2`):** `2×2` hairline diagnostic grid (`01`–`04`).
4. **Our Core Beliefs (`.proto-w3-split` + `.proto-w3-sticky`):** CSS-only sticky left-rail heading paired with a `5`-row hairline belief ledger (`01`–`05`).
5. **The Student We Develop:** Asymmetric sticky split with a ruled `7`-item checklist (`c.targetStudent.qualities`).
6. **What SCIFINITY Is Not (`section-dark`):** High-contrast obsidian anti-vision section (`WHAT WE REFUSE TO BECOME`) with `4` coral-accented refusal rows.
7. **Parent Partnership & National Reach:** Clean `2`-column hairline split.
8. **Final Dark CTA:** Preserves `/system` and `/programs` links.

---

## 2. Verification & Screenshots

- `HTTP 200`, `0` console/page errors, `0 px` horizontal overflow (`1424.8px <= 1440px`, `375.2px <= 390px`).
- `founder-signature-transparent-candidate-v2.png` loaded, Tab `:focus-visible` ring verified.
- Screenshots: `reports/phase-4/implementation/screenshots/wave3-review/why-scifinity-desktop-01.png`–`06.png`, `why-scifinity-mobile-01.png`–`12.png`, `why-scifinity-focus-desktop.png`.
