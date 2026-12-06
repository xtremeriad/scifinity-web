# SCIFINITY — Stage 5E-5 Final Regression & Closure Plan

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **READ-ONLY PLANNING DOCUMENT — EXECUTION NOT YET AUTHORIZED**  
**Governing Plan:** `PROJECT_AUDIT/31_PHASE_5E_IMPLEMENTATION_PLAN.md`

---

## 1. Reconciled Phase 5E Baseline (Stages 5E-1 through 5E-4)

All prior Phase 5E stages have been implemented, verified, and accepted:

| Stage / Package | Scope & Modified Files | Baseline Report |
| :--- | :--- | :--- |
| **5E-1** | `lang="bn"` on Bangla toggle (`Header.ts`), `#charCount` `aria-describedby` lifecycle (`AdmissionForm.ts`, `router/index.ts`), mocked `#resetFormBtn` verification (`0` live POSTs). | `32_PHASE_5E_ACCESSIBILITY_REMEDIATION_REPORT.md` |
| **5E-2** | `A11Y-005` Bangla `<h1>` `"সহযোগিতা ও অংশীদারত্ব"` (`CollaborationPage.ts`), `A11Y-006` removal of BN-only `[TRANSLATION_REQUIRED]` banner (`HomePage.ts`). | `34_PHASE_5E_2_IMPLEMENTATION_REPORT.md` |
| **5E-3** | `/programs/admission-test` → `/programs/admission` `replaceState` redirect (`router/index.ts`), `FinalSprintPage.ts` (`/programs/final-sprint`), `LegalPage.ts` (`/legal`). | `36_PHASE_5E_3_IMPLEMENTATION_REPORT.md` |
| **5E-4 Tooling & Audits** | `axe-core v4.14.1` (`40/40` checks) + `lighthouse v13.7.0` (`48` baseline runs across `8` routes). | `37_`, `38_`, `39_`, `40_` |
| **5E-4 Pkg A** | Contrast fixes: `.badge-teal` → `var(--color-teal-dark)` (`components.css`), Pathway 2 card `#6366F1` → `var(--color-purple)` (`CollaborationPage.ts`). | `40_` + Pkg A verification (`0` axe violations) |
| **5E-4 Pkg B** | `fetchpriority="high"` + `320×400` on `/founder` LCP portrait (`FounderPage.ts`); `loading="lazy" decoding="async"` on `/` Section 07 portrait (`HomePage.ts`), footer logo & QR (`Footer.ts`), Adyanta QR (`CollaborationPage.ts`). | `41_PHASE_5E_4_PACKAGE_B_IMPLEMENTATION_REPORT.md` |
| **5E-4 Pkg C** | Route-level dynamic `import()` for 18 non-home routes, static `HomePage.ts`, monotonic `navigationId` + `pendingNavigationId` + `moduleCache`, `try/catch` error recovery (`router/index.ts`); `bindAdmissionFormEvents()` extraction (`AdmissionForm.ts`). | `43_PHASE_5E_4_PACKAGE_C_IMPLEMENTATION_REPORT.md` |
| **5E-4 Pkg D** | Build-only `filteredPublicCopyPlugin` in `vite.config.ts` excluding `founder-signature.png` & `founder-signature-transparent-candidate.png` from `dist/assets/`, retaining `scifinity-logo.png` (`20,738,057` B) unchanged. | `45_PHASE_5E_4_PACKAGE_D_IMPLEMENTATION_REPORT.md` |

---

## 2. Final Regression Test Matrix (15 Required Categories)

*Note on Route Counts:* `31_` originally scoped `17` canonical routes (`17 × 5 = 85` responsive checks; `17 × 2 = 34` bilingual checks). After Stage 5E-3 added `/programs/final-sprint` and `/legal`, the app has **19 canonical routes** plus **`/programs/admission-test`** redirect (**20 route cases**). Stage 5E-5 will satisfy the `85` / `34` minimums **and** extend coverage to all `19` canonical routes (`95` responsive checks; `40` EN/BN `axe-core` checks).

| # | Category | Scope, Files & Assets Covered | Expected Result & Acceptance Target |
| :---: | :--- | :--- | :--- |
| **1** | **Production Build** | `npm run build` (`tsc && vite build`), `vite.config.ts`, all `54` modules under `src/` | Exit `0`; `0` TypeScript/Vite errors; `index-*.js` entry chunk `~74.25 kB` raw / `~20.04 kB` gzip + expected split chunks. |
| **2** | **Automated QA** | `node --experimental-strip-types src/qa-test.ts`, `src/content/*`, `src/utils/validation.ts`, `src/services/admissionService.ts`, `HomePage.ts`, `CollaborationPage.ts`, `LocationsPage.ts`, `ConnectPage.ts` | **`116 PASSED, 0 FAILED`**. |
| **3** | **Responsive Regression** | `17` baseline routes × `5` viewports (`85` checks) + `/programs/final-sprint` & `/legal` × `5` (`95/95` total) at `1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800` | `0px` horizontal overflow (`scrollWidth <= clientWidth`), `0` header/footer overlaps, `0` clipped elements. |
| **4** | **Bilingual Regression** | `17` baseline routes × `2` modes (`34` checks) + Stage 5E-3 routes (`38–40` total) in EN & BN (`Header.ts`, `Footer.ts`, `HomePage.ts`, `CollaborationPage.ts`) | `34/34` (extended `38/38`) PASS; `[data-lang="bn"]` has `lang="bn"`; `0` untagged Bangla text nodes in EN mode; `0` Devanagari chars in `/collaboration` BN `<h1>` (`"সহযোগিতা ও অংশীদারত্ব"`); `0` `[TRANSLATION_REQUIRED]` on `/`. |
| **5** | **Routes, Redirects & Fallback** | All `20` route cases (`19` canonical + `/programs/admission-test` → `/programs/admission`), unknown route `/nonexistent-5e5` → `/`, direct URL loads & `reload()` | `20/20` render expected `<h1>`, `<title>`, `<link rel="canonical">`; redirect uses `replaceState`; unknown route falls back to `/`. |
| **6** | **History Navigation** | Browser `Back` / `Forward` across `/` → `/programs` → `/founder` → `/programs/final-sprint` → `/legal` | Cached chunks render immediately; URL, `<title>`, `#routeAnnouncer`, and `#main-content` focus match history state. |
| **7** | **Admission Form (Mocked)** | `/admission` (`AdmissionForm.ts`, `AdmissionPage.ts`, `validation.ts`, `admissionService.ts`) with intercepted `fetch` (**0 live GAS POSTs**) | Invalid submit sets `aria-invalid="true"` and `aria-describedby="charCount reasonForApplyingError"`; valid mocked submit fires `1` fetch call (even after EN/BN re-renders) and shows ref ID; `#resetFormBtn` restores `0 / 15 min` and `aria-describedby="charCount"`. |
| **8** | **Accessibility (`axe-core`)** | `axe-core v4.14.1` across all `40` route/language combinations (`20` routes × EN/BN) + `prefers-reduced-motion: reduce` + computed colors on `.badge-teal` & Collaboration Pathway 2 | **`0` violations across `40/40` checks**; `.badge-teal` `rgb(6, 91, 100)` (`#065B64`); Pathway 2 `rgb(108, 63, 209)` (`#6C3FD1`); `0` `.reveal-init` stuck at `opacity: 0`. |
| **9** | **Performance (Lighthouse)** | `lighthouse v13.7.0` `3`-run medians on `/` and `/founder` (Mobile & Desktop) using identical lab throttling to baseline (`150ms` RTT, `1638.4` Kbps, `4×` CPU for Mobile; explicitly distinguish Desktop preset `40ms`/`10240` Kbps vs `39_` baseline) | `unused-javascript: 0 B` on `/` & `/founder`; `totalScriptTransferBytes ~20.4 KB` (`/`) & `~24.1 KB` (`/founder`); verify no regression vs `pkgC-verification.json` (`/` Mobile Perf `100`, LCP `~1474ms`; `/founder` Mobile Perf `99`, LCP `~1953ms`). |
| **10** | **Package B Image Loading** | `/`, `/founder`, `/collaboration`, `Footer.ts` at `1440×900` & `390×844` | `/founder` portrait: `fetchpriority="high"`, `width="320" height="400"`, `4:5` ratio; `/` Section 07 portrait & footer/QR images: `loading="lazy" decoding="async"` with explicit dimensions; all images `complete: true && naturalWidth > 0` after scroll. |
| **11** | **Package C Dynamic Router** | `src/router/index.ts`: rapid navigation race (`/collaboration` delayed `800ms` → `/founder`), store toggle mid-pending `/connect` load, aborted `VaultPage` chunk + `#routeRetryBtn` recovery | `/founder` wins race; `/connect` commits once in BN mode; aborted chunk shows non-technical fallback (`0` stack traces) and `#routeRetryBtn` recovers `/vault`. |
| **12** | **Package D Asset Delivery** | `vite.config.ts`, `public/assets/`, `dist/assets/` across 2 repeated builds + dev (`localhost:3000`) & preview (`localhost:4173`) | `founder-signature.png` & `founder-signature-transparent-candidate.png` absent from `dist/assets/`; `scifinity-logo.png` (`20,738,057` B, SHA256 `BDD8284A...`) + all `6` active assets present & byte-identical; `REPEAT_BUILD_IDENTICAL: True`; `0` failed `/assets/*` requests. |
| **13** | **Brand Regression** | `Header.ts`, `Footer.ts`, `FounderPage.ts`, `WhyScifinityPage.ts`, `tokens.css` | C4 header wordmark `"SCIFINITY"` (`85.4×18` px); V2 founder signature (`1200×320`); footer dark logo (`120×120` px); Design System V2.0 tokens intact. |
| **14** | **Content Integrity** | `placeholders.ts`, `en/*`, `bn/index.ts`, `/privacy`, `/terms`, `/success`, `/vault`, `/locations` | `COMING SOON` (`/success`), `[PLANNED]` (`/vault`), `[Insert Date]` (`/privacy`, `/terms`), `Confirmed Hub` (`/locations`), and all approved EN/BN copy unchanged. |
| **15** | **Mobile Nav, Keyboard & Focus** | `MobileNav.ts`, `router/index.ts` at `390×844` & `1440×900` | `#mobileNavToggle` opens drawer (`body.style.overflow === 'hidden'`), `Escape` closes drawer and returns focus to `#mobileNavToggle`; route change announces title in `#routeAnnouncer` and focuses `#main-content`. |

---

## 3. Execution Sequence & Dependencies

1. **Pre-Flight Check:** Record `git status --short` and SHA256 hashes of current modified files; confirm clean working tree relative to Package D closure.
2. **Static / Build / QA Gate (Steps 1, 2, 12):** Run `npm run build` × 2 (`REPEAT_BUILD_IDENTICAL`), verify `dist/assets/` hashes, and run `node --experimental-strip-types src/qa-test.ts` (`116/116`). *Must pass before browser testing.*
3. **Dev & Preview Server Checks (Step 12):** Verify dev server (`localhost:3000`) serves `public/assets/*`, then launch `npx vite preview --port 4173 --strictPort`.
4. **Unified Browser Verification Run (Steps 3–7, 10, 11, 13–15):** Run Puppeteer suite covering `95` responsive cells, `38` bilingual checks, `20` routes + unknown fallback + Back/Forward, Package B images, Package C race/store/error-retry, mocked AdmissionForm, MobileNav/Escape/focus/announcer, brand, and content markers.
5. **Accessibility & Performance Suite (Steps 8, 9):** Run `axe-core v4.14.1` (`40/40` EN/BN checks) and `lighthouse v13.7.0` (`3`-run medians on `/` and `/founder` Mobile & Desktop with consistent throttling flags).
6. **Cleanup & Closure Artifacts:** Stop temporary preview/dev background servers, verify `git status --short` unchanged, and write final Stage 5E-5 regression & Phase 5E closure reports.

---

## 4. Backup & Rollback Requirements (If a Defect Is Discovered)

- Stage 5E-5 is a **verification-only** stage; no source edits are authorized during regression execution.
- If a regression defect is discovered:
  1. **Stop execution immediately** and document the failing check, reproduction steps, and affected file(s).
  2. Do **not** apply ad-hoc fixes without separate written owner authorization.
  3. If rollback of a specific Stage 5E-1..5E-4 package is authorized, restore from the corresponding timestamped backup in `C:\Users\USER\.gemini\antigravity\brain\c02e6619-7b7c-4212-88f9-c7474ae5d845\scratch\pre-5e*` (`pre-5e1-20261206-003840`, `pre-5e2-20261206-010310`, `pre-5e3-20261206-011720`, `pre-5e4-pkgA-20261206-113030`, `pre-5e4-pkgB-20261206-113500`, `pre-5e4-pkgC-20261206-120225`, `pre-5e4-pkgD-20261206-121916`), verify SHA256 match, and re-run `npm run build` + `qa-test.ts`.

---

## 5. Known Limitations & Assistive-Technology Boundaries

- **Live Screen-Reader Speech Output:** NVDA and JAWS are **not installed** in this environment; Windows Narrator requires interactive human operation. Automated DOM/ARIA/`axe-core`/`#routeAnnouncer` checks verify programmatic accessibility only — live screen-reader speech verification must be recorded as **`NOT TESTED (Manual Narrator Procedure Documented)`** unless executed manually by an operator.
- **Lab vs. Field Performance:** Lighthouse measurements are local laboratory simulations against `vite preview`; field CrUX / RUM Core Web Vitals (including field INP) are unavailable locally.
- **Desktop Lighthouse Throttling Comparability:** The `39_` baseline and Package B used mobile-equivalent simulated throttling on Desktop (`150ms` RTT / `1638.4` Kbps / `4×` CPU), whereas Package C used standard Lighthouse Desktop throttling (`40ms` RTT / `10240` Kbps / `1×` CPU). Stage 5E-5 must explicitly match or separate these configurations when comparing Desktop timings.
- **Preview `/favicon.ico` 404:** `vite preview` logs a pre-existing `404` for `/favicon.ico` (no `favicon.ico` exists in `public/`); this must be documented separately from application `pageerror` / console errors.

---

## 6. Acceptance Criteria (`PASS` / `FAIL` / `BLOCKED`)

- **`PASS`:** `npm run build` (`0` errors), `qa-test.ts` (`116/116`), `95/95` responsive (`0px` overflow), `38/38` bilingual, `20/20` routes + fallback + Back/Forward, `40/40` `axe-core` (`0` violations), mocked AdmissionForm (`0` live POSTs), Package B/C/D checks all pass, `0` uncaught `pageerror` exceptions, and protected boundaries intact.
- **`FAIL`:** Any build failure, QA failure (`<116/116`), broken route/redirect, horizontal overflow (`>0px`), `axe-core` violation (`>0`), Package B/C/D regression, missing/altered `scifinity-logo.png`, or uncaught JS exception.
- **`BLOCKED`:** Environment failure preventing preview/Chrome/Lighthouse/axe execution, or discovery of a defect requiring out-of-scope file edits.

---

## 7. Outstanding Owner Decisions & Protected Boundaries

- **Outstanding Decisions (`07_OWNER_DECISION_REGISTER.md`):**
  - `DEC-001` (Schedule update timing — values settled, implementation pending)
  - `DEC-002` (Canonical production domain `scifinity.vercel.app` vs `scifinity.edu.bd`)
  - `DEC-003` (Master logo `scifinity-logo.png` — retained unchanged in `public/` & `dist/`)
  - `DEC-005` (Legal `[Insert Date]`, `COMING_SOON`, and full Bangla launch)
  - `DEC-006` (Firebase/CMS/admin branches remain deferred)
  - `DEC-007` (Git staging, committing, pushing, and handover disposition remain unauthorized)
  - `ISS-003` (Live Google Apps Script endpoint stays untested in automated runs)
- **Protected Boundaries:** Zero content rewrites, zero visual/asset changes, zero edits to protected backup or `scifinity-logo.png`, zero Firebase/CMS merges, zero domain/deployment/Git operations, zero live form POSTs, and zero dependency changes.
