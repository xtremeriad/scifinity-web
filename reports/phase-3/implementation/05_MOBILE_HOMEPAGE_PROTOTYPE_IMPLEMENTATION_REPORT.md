# Phase 3.2 / Prototype 4 — Dedicated Mobile Homepage (`/`) & HSC Hero Eyebrow Implementation Report
**Status:** Part A & Prototype 4 Implemented & Verified Locally — Preview Server Stopped — Waiting for Owner Review & Explicit Approval

---

## 1. Scope & Files Changed
- **Part A (`/programs/hsc` Eyebrow Refinement):**
  - `src/pages/HscProgramPage.ts`: Removed redundant class repetition (`&bull; ${c.hero.target}`), leaving clean approved `PROGRAM 02 — CLASSES 11 & 12` (`${c.hero.eyebrow}`).
- **Part B (Prototype 4 — Dedicated Mobile Homepage `/` Only):**
  - `src/styles/editorial.css`: Added scoped mobile-only rules under `@media (max-width: 767px)` and `@media (max-width: 375px)` targeting `.proto-header`, `.proto-home`, and `.proto-footer` (`>= 44×44 px` hamburger trigger & touch chips, `48px` stacked primary/secondary hero CTAs, compact `30–38px` display headline, horizontal snap-scroll `-webkit-overflow-scrolling: touch` 9-stage rail, `2.5px` Teal vertical Bridge spine, `240px` Founder `4:5` placeholder framing, crisp mobile spacing across Diptych/Golden Seat/Vault, and full-width `.proto-qr-frame`).
- **Untouched Boundaries:** Desktop `/` layout, `/system`, `/programs/hsc` structure/content, all `16` remaining routes, approved English/Bengali copy, and all protected assets remain untouched.

---

## 2. Mobile, Header, Drawer & Interactive Screenshots (`reports/phase-3/implementation/screenshots/`)
- `390×844` Mobile Hero Above-the-Fold: `mobile-home-proto-top__390x844.png`
- `390×844` Stitched Full-Page Mobile Homepage (`390×12824` from `0..8192` + `4631..12823`): `mobile-home-proto-full__390x844.png`
- `360×800` Compact Mobile Above-the-Fold: `mobile-home-proto-top__360x800.png`
- `390×844` Open Mobile Drawer (`About` Accordion Expanded): `mobile-home-proto-drawer__390x844.png`
- `390×844` Interactive 9-Stage Learning Loop (`Stage 05: Debug` Active): `mobile-home-proto-loop__390x844.png`
- `390×844` Bengali Mobile Mode (Approved Existing Strings Only): `mobile-home-proto-bn__390x844.png`

---

## 3. Responsive & Regression Test Results (`http://localhost:4173`) — PASS

| Route & Viewport | `bodyBox.height` (`px`) | `bodyBox.width` (`px`) | Horizontal Overflow | Console Errors | Result |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`/` Mobile `390×844`** | `12,823.26` | `375.20` | **`0 px`** | `0` | **PASS** |
| **`/` Mobile `360×800`** | `13,251.50` | `344.80` | **`0 px`** | `0` | **PASS** |
| **`/` Tablet `768×1024`** | `9,441.65` | `752.80` | **`0 px`** | `0` | **PASS** |
| **`/` Laptop `1366×768`** | `6,462.98` | `1351.20` | **`0 px`** | `0` | **PASS** |
| **`/` Desktop `1440×900`** | `6,462.98` | `1424.80` | **`0 px`** | `0` | **PASS** |
| **`/system` Desktop `1440×900`** *(Prototype 2)* | `6,756.30` | `1424.80` | **`0 px`** | `0` | **PASS** |
| **`/programs/hsc` Desktop `1440×900`** *(Prototype 3 + Part A)* | `2,975.30` | `1424.80` | **`0 px`** | `0` | **PASS** |

- **Part A Confirmation (`/programs/hsc` Hero Eyebrow):** Rendered `"PROGRAM 02 — CLASSES 11 & 12"` (verified duplicate `"CLASSES 11-12 STUDENTS"` removed).

---

## 4. Interaction, Accessibility & Content Verification
- **Mobile Drawer & Accordions (`390×844`):** `#mobileNavToggle` opened `.proto-drawer`, clicking `[data-drawer-toggle="about"]` set `aria-expanded="true"`, sticky CTA bar remained non-overlapping above scrolled links, and `#mobileDrawerClose` closed cleanly (`PASS`).
- **Interactive Hero Schematic, Loop & Bridge (`390×844`):**
  - `[data-pillar-chip="debug"]` updated `#protoSchematicCaption` to `"Engineering Debug Loop: Treats calculation or conceptual slips as diagnostic signals to isolate root causes."` (`PASS`).
  - `[data-loop-step="05"]` switched `#protoLoopTitle` to `"Debug"` (`PASS`).
  - `[data-bridge-idx="2"]` set `aria-pressed="true"` (`PASS`).
- **Bengali Mode (`390×844`):** `[data-lang="bn"]` rendered approved headline `"যেখানে শিক্ষা বোধগম্যতায় রূপ নেয়।"` with clean `line-height: 1.78` and `0 px` overflow; restored cleanly to `EN` (`PASS`).
- **Content Integrity:** Approved English copy, existing approved Bangla strings, `10` desktop cards (`4` programs + `4` vault resources + `2` locations), and `[DEV PLACEHOLDER • 4:5]` founder frame remain intact (`PASS`).
- **Runtime `prefers-reduced-motion: reduce` Emulation:** **`NOT VERIFIED`** (`page.emulateMedia()` unsupported in built-in `webview_browser`; static `@media (prefers-reduced-motion: reduce)` CSS guards remain verified in `src/styles/editorial.css`).

---

## 5. Build & Automated QA Results — PASS
- **`npx tsc --noEmit` & `npm run build`:** Passed (`346ms`; CSS `9.39 KB` gzip; initial JS `23.09 KB` gzip).
- **`npx tsx src/qa-test.ts`:** **`135 PASSED, 0 FAILED`**.

---

## 6. Protected Asset SHA-256 Verification — 5/5 PASS

| Protected asset | Baseline SHA-256 | Post-implementation SHA-256 | Result |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **PASS** |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | **PASS** |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | **PASS** |

---

## 7. Known Limitations & NOT VERIFIED Items
1. **Runtime `prefers-reduced-motion: reduce` Emulation (`NOT VERIFIED`):** Cannot be emulated via `page.emulateMedia()` in `webview_browser`.
2. **Full-Page `390×844` Stitching:** Combined from two overlapping `390×8192` captures (`0..8192` + `4631..12823`) into `mobile-home-proto-full__390x844.png`.
3. **Full-Site Rollout & Assets Pending Owner Approval:** Genuine 4-shot photography, full Bengali translation parity, remaining 13 routes, and Git/Vercel operations remain paused pending owner sign-off.
