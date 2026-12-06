# Phase 3.3 — Prototype 3: HSC Program (`/programs/hsc`) Implementation Report
**Status:** Prototype 3 Implemented & Verified Locally — Waiting for Owner Review & Explicit Approval Before Prototype 4  
**Scope:** `/programs/hsc` Only (`1440×900`, `1366×768`, `768×1024`, `390×844`, `360×800`)

---

## 1. Implementation Summary
Transformed `/programs/hsc` (`src/pages/HscProgramPage.ts`) into an editorial **Academic Program Experience** matching the quality bar established on `/` and `/system`, preserving `HSC_PROGRAM_CONTENT` and `BATCHES` verbatim, adding an interactive inline SVG subject blueprint (`#protoHscMotif`), a structured cohort ledger, clean `/admission?prog=hsc` conversion links, and complete route isolation across all `19` routes.

---

## 2. Files Created & Modified

| Action | File | Purpose & Isolation Note |
| :--- | :--- | :--- |
| **Modified** | `src/styles/editorial.css` | Added scoped `.proto-hsc` styles (`.proto-hsc-hero`, `.proto-hsc-hero-grid`, `.proto-hsc-motif-card`, `.proto-hsc-motif-tabs`, `.proto-hsc-motif-btn`, `.proto-hsc-subject-grid`, `.proto-hsc-subject-row`, `.proto-hsc-notebook-placeholder`, `.proto-hsc-cohort-grid`, `.proto-hsc-cohort-cell`) + `@media (prefers-reduced-motion: reduce)` guards. Preserved Prototype 1 (`.proto-home`, `.proto-header`, `.proto-drawer`, `.proto-footer`) and Prototype 2 (`.proto-system`) completely untouched. |
| **Modified** | `src/pages/HscProgramPage.ts` | Replaced generic card grids with an asymmetric editorial hero, interactive 3-subject analytical SVG blueprint (`Higher Mathematics` / `Physics` / `Chemistry`), synchronized subject rigor breakdown + `DEV PLACEHOLDER • 3:2` handwritten notebook photo frame, `.proto-diptych` for Admission Synthesis & Student Commitment, 4-cohort hairline `BATCHES` ledger linking to `/admission?prog=hsc`, dark CTA band, and `bindHscProgramEvents()` with pointer & arrow-key support + cleanup return. |
| **Modified** | `src/router/index.ts` | Added `onMount: m.bindHscProgramEvents` to the `/programs/hsc` route definition only. |

---

## 3. Design Decisions & Deviations
- **Zero-Asset-Modification SVG Blueprint:** Built `#protoHscMotif` (`Higher Mathematics` coordinate curve, `Physics` harmonic wavefront, `Chemistry` molecular lattice) strictly inline within `HscProgramPage.ts` (`<3 KB`), requiring zero new external assets.
- **Notebook Photography Slot:** Used a clearly labeled `DEV PLACEHOLDER • 3:2` frame for the genuine handwritten Physics/Mathematics derivation photograph per `09_ASSET_AND_PHOTOGRAPHY_REQUIREMENTS.md`.
- **Full-Page Screenshot Note (`webview_browser`):** The built-in Electron `webview_browser` `fullPage: true` option captures viewport-height PNG frames (`1440×900` and `390×844`) rather than stitching documents taller than the viewport; additional scrolled viewport screenshots (`hsc-proto-batches__1440x900.png` and `hsc-proto-footer__1440x900.png`) were captured so every section is visually verified.

---

## 4. Desktop & Mobile Screenshots (`reports/phase-3/implementation/screenshots/`)
- `1440×900` Top / Viewport Hero & Subject Blueprint: `hsc-proto-top__1440x900.png` / `hsc-proto__1440x900.png`
- `1440×900` Interactive Chemistry Selection (`ArrowRight` from Physics): `hsc-proto-chemistry__1440x900.png`
- `1440×900` Scrolled Batch Availability & CTA Band: `hsc-proto-batches__1440x900.png`
- `1440×900` Scrolled Footer: `hsc-proto-footer__1440x900.png`
- `1440×900` Bengali Mode (Approved Existing CTAs Only): `hsc-proto-bn__1440x900.png`
- `390×844` Mobile Top / Viewport Frame: `hsc-proto-top__390x844.png` / `hsc-proto__390x844.png`

---

## 5. Interactive Behaviour & Test Results (`1440×900`) — PASS
- **Subject Blueprint (`#protoHscMotif`):**
  - Click `[data-hsc-tab="1"]` (`Physics`): `#protoHscMotifNote` updated to `"Physics: Newtonian mechanics, rotational dynamics, thermodynamics, wave optics, electromagnetism, and modern physics."`; row index `1` gained `.is-active`. — **PASS**
  - Press `ArrowRight` (`Chemistry`): `#protoHscMotifNote` updated to `"Chemistry: Qualitative & quantitative chemistry, organic reaction mechanisms, electrochemistry, and chemical equilibrium."`; row index `2` gained `.is-active`. — **PASS**
- **Admission Conversion Links:** Verified `7` links targeting `/admission?prog=hsc` (`Hero` primary CTA, `Batch Availability` CTA, `4` Cohort selection buttons, and `Final CTA`). — **PASS**
- **Bengali Mode (`[data-lang="bn"]`):** Header CTA switched to `"ভর্তি আবেদন"`, hero CTAs switched to `"ভর্তির জন্য আবেদন করুন →"` and `"আমাদের পদ্ধতি জানুন"` (`BANGLA_CONTENT.global`), and `<h1>` remained `"HSC Advanced & Bridge Program"` (zero unapproved Bangla added). Restored to `EN` cleanly. — **PASS**

---

## 6. Responsive Verification Results (`/programs/hsc`) — PASS

| Viewport | `bodyBox.height` (`px`) | `bodyBox.width` (`px`) | Horizontal Overflow | Console Errors | Result |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`1440×900`** | `2,975.30` | `1424.80` | **`0 px`** | `0` | **PASS** |
| **`1366×768`** | `2,975.30` | `1351.20` | **`0 px`** | `0` | **PASS** |
| **`768×1024`** | `4,464.46` | `752.80` | **`0 px`** | `0` | **PASS** |
| **`390×844`** | `6,505.83` | `375.20` | **`0 px`** | `0` | **PASS** |
| **`360×800`** | `6,691.54` | `344.80` | **`0 px`** | `0` | **PASS** |

---

## 7. Accessibility & Reduced-Motion Results
- **Semantic Structure & Controls (`PASS`):** Valid `role="tablist"` / `role="tab"`, `aria-selected`, `aria-live="polite"`, keyboard `ArrowRight` / `ArrowLeft` traversal, and `:focus-visible` `2px solid var(--color-teal)` rings verified.
- **Runtime `prefers-reduced-motion: reduce` Emulation (`NOT VERIFIED`):** Cannot be emulated via `page.emulateMedia()` in the built-in `webview_browser` environment; static CSS `@media (prefers-reduced-motion: reduce)` guards disabling transitions on `.proto-hsc-motif-btn` and `.proto-hsc-subject-row` are verified in `src/styles/editorial.css`.

---

## 8. Content-Integrity Verification — PASS
Verified exact verbatim match against `HSC_PROGRAM_CONTENT` (`src/content/en/programs.ts`) and `BATCHES` (`src/content/site-config.ts`):
- `HSC Advanced & Bridge Program`, `Classes 11–12 Students`, `Higher Mathematics`, `Physics`, `Chemistry`, `The Admission Bridge for HSC`, `Student Commitment`, `Uttara & Patuatuli Centers (Alternate Days)`.
- Cohorts: `Batch Dawn` (`7:00 AM–8:30 AM`), `Batch Zenith` (`8:45 AM–10:15 AM`), `Batch Prime` (`3:30 PM–5:00 PM`), `Batch Vesper` (`5:15 PM–6:45 PM`), all `Max 15 Students`, `Uttara • Patuatuli`.

---

## 9. Protected Asset SHA-256 Comparison — 5/5 PASS

| Protected asset | Baseline SHA-256 | Post-implementation SHA-256 | Result |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **PASS** |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | **PASS** |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | **PASS** |

---

## 10. Build & QA Results — PASS
- **`npx tsc --noEmit` & `npm run build`:** Passed (`350ms`; `HscProgramPage` chunk `3.59 KB` gzip; global CSS `9.12 KB` gzip).
- **`npx tsx src/qa-test.ts`:** **`135 PASSED, 0 FAILED`**.

---

## 11. Route-Isolation Results (`1440×900`, All 19 Routes) — PASS

| Route | HTTP | `.proto-hsc` | `.proto-home` | `.proto-header` | `.proto-system` | Overflow | Console Errors |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/programs/hsc` | 200 | **1** | 0 | 0 | 0 | `0px` | 0 |
| `/` (Accepted Prototype 1) | 200 | 0 | **1** | **1** | 0 | `0px` | 0 |
| `/system` (Accepted Prototype 2) | 200 | 0 | 0 | 0 | **1** | `0px` | 0 |
| `/why-scifinity` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/programs` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/programs/ssc` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/programs/admission` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/programs/final-sprint` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/founder` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/success` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/golden-seat` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/vault` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/collaboration` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/connect` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/locations` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/admission` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/legal` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/privacy` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |
| `/terms` | 200 | 0 | 0 | 0 | 0 | `0px` | 0 |

---

## 12. Known Limitations & Outstanding Issues
1. **Runtime `prefers-reduced-motion` Emulation:** Marked **`NOT VERIFIED`** due to `webview_browser` API limitations; static CSS rules are present in `src/styles/editorial.css`.
2. **Full-Page PNG Stitching (`webview_browser`):** Viewport-height captures (`1440×900` / `390×844`) are supplemented by scrolled viewport captures (`hsc-proto-batches__1440x900.png`, `hsc-proto-footer__1440x900.png`).
3. **Handwritten Notebook Photography:** Uses `[DEV PLACEHOLDER • 3:2]` until genuine photograph is provided.
4. **Full Bengali Content on `/programs/hsc`:** Remains deferred per Owner Decision D1; only existing approved global CTA translations appear in `BN` mode.
