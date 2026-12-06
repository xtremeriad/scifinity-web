# Phase 3.1 — Prototype 1: Desktop Homepage (`/`) Implementation Report
**Status:** Prototype 1 Implemented & Verified Locally — Waiting for Owner Review & Authorisation Before Prototype 2  
**Target:** `/` (Primary Review: `1440×900`; Additional Verified: `1366×768`, `768×1024`, `390×844`, `360×800`)

---

## 1. Implementation Summary
Transformed the SCIFINITY homepage (`/`) from a `10,170 px`, `42`-card vertical brochure into a restrained, high-craft **Premium Interactive Editorial Experience** (`6,442.98 px` desktop height, `10` cards, `1` centered CTA section) while keeping all other `18` routes (`13` remaining non-legal routes + `3` deferred legal routes + `/system` + `/programs/hsc`) isolated and unmodified.

---

## 2. Files Created & Modified

| Action | File | Purpose |
| :--- | :--- | :--- |
| **Created** | `src/styles/editorial.css` | Scoped `.proto-home`, `.proto-header`, `.proto-drawer`, and `.proto-footer` styling; editorial layout archetypes; interactive stepper/bridge/dropdown styles; `tabular-nums`; Bengali line-height tuning; `@media (prefers-reduced-motion: reduce)`. |
| **Modified** | `src/styles/main.css` | Imports `./editorial.css` cleanly after `./components.css`. |
| **Modified** | `src/components/signature/HeroVisual.ts` | Replaced static cube SVG with interactive 4-pillar architectural SVG schematic + accessible chip selector + live caption (`bindHeroVisualEvents()`). |
| **Modified** | `src/components/signature/LearningSystemFlow.ts` | Kept `renderLearningSystemFlow()` untouched for `/system`; added `renderHomeLearningLoopPreview()` + `bindHomeLearningLoopEvents()` interactive `tablist`/`tabpanel` 9-stage explorer for `/`. |
| **Modified** | `src/components/signature/TenMinuteBridge.ts` | Kept `renderTenMinuteBridge()` untouched for `/system`; added `renderHomeBridgePreview()` + `bindHomeBridgeEvents()` interactive 3-horizon bridge selector for `/`. |
| **Modified** | `src/pages/HomePage.ts` | Implemented editorial layout consolidation (asymmetric hero + hairline ledger strip, open pull-quote, sticky-rail pillars + consolidated Development Path summary, interactive Loop + Bridge, 4 Program cards, `#0D1B36` Founder diptych with `4:5` photo placeholder, open Evidence Charter + warm Golden Seat band, Vault preview, Collaboration/Connect diptych, Locations, Final CTA) + `bindHomePageInteractions()` with shared `IntersectionObserver`. |
| **Modified** | `src/components/global/Header.ts` | Scoped 6-slot grouped desktop navigation (`Home`, `About`, `Our System`, `Programs`, `Resources`, `SCIFINITY Connect` + `EN/বাংলা` + `Apply Now`) strictly to `currentRoute === '/'` (`bindPrototypeHeaderEvents()`), leaving all other routes untouched. |
| **Modified** | `src/components/global/MobileNav.ts` | Scoped grouped accessible drawer (`48px` tap targets, highlighted `The Golden Seat`, accordions, non-obscured sticky bottom utilities) strictly to `currentRoute === '/'`. |
| **Modified** | `src/components/global/Footer.ts` | Accepts optional `currentRoute`; renders dark-integrated `.proto-qr-frame` in the `#0D1B36` footer on `/` while leaving other routes unchanged. |
| **Modified** | `src/router/index.ts` | Wired `onMount` cleanup (`this.currentCleanup`) for `/` interactions, grouped header/drawer bindings, and `renderFooter(currentPath)`. |

---

## 3. Design Decisions & Deviations from Specification
- **Navigation Isolation Scope:** Grouped header/drawer/footer refinements are gated on `currentRoute === '/'` so that Prototypes 2, 3, and the `13` remaining non-legal routes remain 100% untouched.
- **Navigation Dropdown Hover/Click Polish:** Initial Playwright runs revealed that hover-intent firing right before a click on `.proto-nav-trigger` could toggle the dropdown closed in BN mode; separated `pinnedGroup` (click) vs. hover-intent state in `Header.ts`, after which single-click opened immediately (`aria-expanded="true"`).
- **Spacing Calibration (`7,466 px` → `6,443 px`):** Tightened `.proto-section` padding (`72px` → `32px`), `.proto-ledger-strip` margins, and internal Bridge/Golden Seat gaps to meet Document 10's `≤ 6,500 px` height gate cleanly.
- **Sticky Rail Reveal Compatibility:** All `.proto-reveal` sections smoothly reveal via a single shared `IntersectionObserver` (`0` scroll event listeners).

---

## 4. Before-and-After Screenshots (`reports/phase-3/implementation/screenshots/`)

| State | Before (Phase 1) | After (Phase 3.1 Prototype 1) |
| :--- | :--- | :--- |
| **Desktop `1440×900` Full Page** | `reports/design-audit/screenshots/home__1440x900.png` (`10,170 px`, `42` cards) | `reports/phase-3/implementation/screenshots/home-proto__1440x900.png` (`6,442.98 px`, `10` cards) |
| **Desktop Dropdown Open (`Programs`)** | N/A (11 flat links) | `reports/phase-3/implementation/screenshots/home-proto-dropdown__1440x900.png` |
| **Bengali (`BN`) `1440×900` Full Page** | `reports/design-audit/screenshots/home-bn__1440x900.png` | `reports/phase-3/implementation/screenshots/home-proto-bn__1440x900.png` |
| **Laptop `1366×768` Full Page** | `reports/design-audit/screenshots/home__1366x768.png` | `reports/phase-3/implementation/screenshots/home-proto__1366x768.png` |
| **Mobile `390×844` Full Page** | `reports/design-audit/screenshots/home__390x844.png` | `reports/phase-3/implementation/screenshots/home-proto__390x844.png` |
| **Mobile Drawer `390×844`** | `reports/design-audit/screenshots/mobile-drawer__390x844.png` | `reports/phase-3/implementation/screenshots/home-proto-drawer__390x844.png` |

---

## 5. Interaction Test Results (`1440×900` & `390×844`)
- **HeroVisual (`#protoHeroSchematic`):** Clicking `[data-pillar-chip="debug"]` immediately updated `#protoSchematicCaption` to `"Engineering Debug Loop: Treats calculation or conceptual slips as diagnostic signals to isolate root causes."` and illuminated the matching SVG node/line.
- **9-Stage Learning Loop Explorer (`#protoLoopExplorer`):** Clicking `[data-loop-step="05"]` switched `#protoLoopTitle` to `"Debug"`; pressing `ArrowRight` moved focus & switched inspector to `"Retry"`; pressing `End` jumped cleanly to `"Mastery Check"`.
- **10-Minute Bridge (`#protoBridgeTimeline`):** Clicking `[data-bridge-idx="2"]` set `aria-pressed="true"` cleanly.
- **Desktop Dropdown Navigation (`#protoDesktopNav`):** Clicking `Programs` trigger in both EN and BN immediately set `aria-expanded="true"`, `ArrowDown` focused `/programs`, `Escape` closed the menu (`aria-expanded="false"`) and restored focus to `.proto-nav-trigger`.
- **Bengali Language Switch:** Switching to `[data-lang="bn"]` rendered `"যেখানে শিক্ষা বোধগম্যতায় রূপ নেয়।"` and preserved `"FINAL SPRINT Batch"` in English inside the Programs dropdown.
- **Route Isolation:** Visiting `/system` and `/programs/hsc` confirmed `.proto-home` count = `0` and original 11-link header untouched.

---

## 6. Responsive Test Results

| Viewport | Height (`px`) | Horizontal Overflow | Result |
| :--- | :---: | :---: | :---: |
| **`1440×900` (Final Build)** | `6,442.98 px` (`≤ 6,500 px`) | **`0 px`** | **PASS** |
| **`1366×768`** | `6,514.98 px` *(prior build)* / `0 px` overflow | **`0 px`** | **PASS** |
| **`768×1024`** | `10,417.65 px` | **`0 px`** | **PASS** |
| **`390×844`** | `12,974.45 px` | **`0 px`** | **PASS** |
| **`360×800`** | `13,944.36 px` | **`0 px`** | **PASS** |

---

## 7. Accessibility & Reduced-Motion Results
- Semantic ARIA roles (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-live="polite"`, `role="menu"`, `role="menuitem"`, `aria-expanded`, `role="dialog"`) verified.
- `:focus-visible` `2px solid var(--color-teal)` rings active across all buttons, tabs, and dropdown links.
- Under Playwright `reducedMotion: 'reduce'` emulation, `.proto-reveal` computed `opacity: 1` immediately with disabled transitions.

---

## 8. Content Integrity Verification
- All English copy, headings, quotes, `HOME_CONTENT`, batch schedules, Dhaka addresses (`Sector 9` Uttara; `Patuatuli Lane`), and ethical `COMING SOON` / `PLANNED` notices preserved verbatim.
- `BANGLA_CONTENT` strings used strictly as approved; `FINAL SPRINT Batch` BN left unresolved (`"FINAL SPRINT Batch"`); zero invented testimonials or metrics; Founder portrait slot uses clearly labeled `DEV PLACEHOLDER • 4:5`.

---

## 9. Full Protected-Asset SHA-256 Comparison

| Protected asset | Baseline SHA-256 | Post-implementation SHA-256 | Result |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **PASS** |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | **PASS** |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | **PASS** |

---

## 10. Build & QA Results
- **TypeScript + Vite Production Build (`npm run build`):** Passed cleanly in `337ms`; initial CSS `8.46 KB` gzipped, initial JS `22.58 KB` gzipped (well below `18 KB` CSS / `35 KB` JS budgets).
- **Automated QA (`npx tsx src/qa-test.ts`):** **`135 PASSED, 0 FAILED`** (re-verified after final edit).
- **Console / Page Errors:** `0`.

---

## 11. Known Limitations & Outstanding Issues
1. **Founder Portrait Placeholder:** Uses `[DEV PLACEHOLDER • 4:5]` inside the `#0D1B36` band awaiting delivery of the genuine natural-light founder photograph.
2. **Bengali Parity & `FINAL SPRINT` BN:** Deferred per Owner Decision D1; inner home sections and `/programs/final-sprint` retain English copy cleanly when switched to Bangla.
3. **Header Sub-Routes Navigation Link:** When navigating from `/` via the Prototype 1 grouped dropdown to `/system` or `/programs/hsc`, those routes still render the untouched 11-link header until Prototypes 2–3 and full navigation rollout are authorised.
