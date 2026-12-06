# Wave 3 Route Implementation Report — `/founder`

**Date:** 2026-12-07  
**Route:** `/founder`  
**Owner Decision Applied:** `W3-D1 Option A` — retain `/assets/founder-web.jpg` in a clean `4:5` editorial frame  
**Files Modified / Added:**
- `src/pages/FounderPage.ts`
- `src/styles/wave3.css` (`.proto-founder*` scoped rules)
- `src/styles/main.css` (`@import './wave3.css';`)

---

## 1. Editorial Redesign Summary

`src/pages/FounderPage.ts` was refactored into `<main id="main-content" class="proto-founder">`:

1. **Editorial Hero (`.proto-founder-hero-grid`):** Clean `4:5` portrait frame (`founder-web.jpg`, `320×400`), `LEADERSHIP & PEDAGOGY` kicker, `RASHED-UZ-ZAMAN NOOR`, `Founder & Mentor`, IUT EEE credentials, `2014` mentoring span, and `founder-signature-transparent-candidate-v2.png`.
2. **Approved Founder Statement (`.proto-founder-statement`):** Centered `720 px` editorial blockquote with top/bottom hairlines and transparent signature.
3. **Origin Story (`.proto-w3-prose` + `.proto-founder-origin`):** Constrained to `--measure-prose` (`680 px`, resolving the `832 px` over-wide prose defect) with left navy hairline.
4. **Mentorship Statement (`.section-dark`):** High-contrast obsidian band with hairline-separated quote rows (`c.philosophyStatement.quote`).
5. **Subjects Personally Mentored (`.proto-w3-grid-4`):** 4-column hairline strip (`General Mathematics`, `Higher Mathematics`, `Physics`, `Chemistry`).
6. **Credibility Standards (`.proto-w3-grid-3`):** 3-column hairline ledger (`Academic Rigor`, `12 Years of Mentorship`, `Evidence-Based Progress`).
7. **Final Dark CTA:** Preserves `/system` (`Explore Our System →`) and `/programs` (`Explore Programs`).

---

## 2. Verification & Screenshots

- `HTTP 200`, `0` console/page errors, `0 px` horizontal overflow (`1424.8px <= 1440px`, `375.2px <= 390px`).
- `founder-web.jpg` and `founder-signature-transparent-candidate-v2.png` loaded (`HTTP 200`), Tab `:focus-visible` ring verified.
- Screenshots: `reports/phase-4/implementation/screenshots/wave3-review/founder-desktop-01.png`–`05.png`, `founder-mobile-01.png`–`10.png`, `founder-focus-desktop.png`.
