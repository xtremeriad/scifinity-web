# 05 — Wave 3 Acceptance Criteria

**Date:** 2026-12-06  
**Mode:** READ-ONLY Planning  

---

## 1. Global Wave 3 Acceptance Criteria (Desktop `1440×900` & Mobile `390×844`)

1. **Zero Regression:** `npx tsc --noEmit`, `npm run build`, and `npx tsx src/qa-test.ts` (`135/135`) pass after final edits.
2. **Layout & Overflow:** `0 px` horizontal overflow (`scrollWidth <= clientWidth`) and `0` console/page errors on `/founder`, `/why-scifinity`, `/golden-seat`, and `/success` at both `1440×900` and `390×844`.
3. **Content Lock:** 100% of approved English copy preserved verbatim; zero invented claims, statistics, credentials, deadlines, or testimonials; zero automatic Bengali translations.
4. **Asset Integrity:** All 5 protected asset SHA-256 checksums unchanged; `founder-web.jpg` and `founder-signature-transparent-candidate-v2.png` render cleanly without distortion.
5. **Accessibility:** Visible `:focus-visible` outlines, semantic headings (`h1` → `h2` → `h3`), WCAG AA contrast, and `@media (prefers-reduced-motion: reduce)` rules present.

---

## 2. Route-Specific Acceptance Criteria

### `/founder`
- **Desktop:** 2-column hero with `4:5` portrait frame (`object-fit: cover`), credentials, mentoring span (`since 2014`), and transparent signature; origin story prose constrained to `<= 680 px` (`--measure-prose`); `4` subjects and `3` credibility points aligned cleanly without card-clutter.
- **Mobile:** Portrait stacks cleanly above profile details; prose, quotes, subjects, and credibility items stack in 1 column with comfortable padding and zero clipping.

### `/why-scifinity`
- **Desktop:** Sticky left-rail narrative/beliefs layout (`>= 1024 px`), `2×2` hairline systemic challenges, `7`-item intended qualities list, high-contrast dark anti-vision section (`4` refusals), and `2`-column partnership/reach split.
- **Mobile:** Left rail flows cleanly above lists in 1 column; zero sticky overlap; crisp contrast on dark anti-vision band.

### `/golden-seat`
- **Desktop:** Gold hero preserves `/admission?type=golden-seat` and `/admission?type=nomination` routes; `2×2` criteria ledger, `2`-column Pathway Diptych (`01` Direct vs `02` Peer Nomination), `3`-column Schedule/Evaluation/Coverage strip, and accessible Gold Continuation Charter (`80%` 3-month criteria, one-seat-per-batch principle intact).
- **Mobile:** Dual CTAs wrap cleanly; pathways, 3-column policy strip, and continuation checklist stack in 1 column with `>= 44 px` tap targets.

### `/success`
- **Desktop:** `3×2` hairline mastery dimensions matrix, `5`-step evidence framework ledger, and Institutional Integrity Charter visibly rendering `[PLACEHOLDER]` (`StatusBadge.ts`) and honest `COMING_SOON` policy (zero fabricated testimonials, scores, or student photos).
- **Mobile:** Dimensions, 5 framework steps, integrity notice, and 3 guardian observations stack cleanly with zero horizontal scroll.
