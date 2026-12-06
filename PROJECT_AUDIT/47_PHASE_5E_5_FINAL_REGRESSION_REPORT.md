# SCIFINITY — Stage 5E-5 Final Regression Report

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **VERIFICATION ONLY — ZERO SOURCE, CONTENT, CONFIG, OR ASSET EDITS**  
**Governing Plan:** `PROJECT_AUDIT/46_PHASE_5E_5_FINAL_REGRESSION_PLAN.md`  
**Evidence File:** `PROJECT_AUDIT/phase-5e-4-evidence/stage-5e-5-verification.json`

---

## 1. Executive Summary & Overall Status

| Metric | Result |
| :--- | :--- |
| **Categories Passed** | **14 / 15 PASS**, **1 / 15 PARTIAL / MINOR FINDING** (Category 4: `MobileNav.ts:42` Bangla button lacks `lang="bn"` in EN mode; `Header.ts:37` `lang="bn"` & all `19` BN views PASS) |
| **Categories Failed / Blocked** | `0` Critical Failures; `0` Blocked Automated Categories *(Live screen-reader speech output remains `NOT TESTED` — manual Narrator procedure documented)* |
| **Build & QA** | `npm run build` PASS (`54` modules, `236ms`/`234ms`, `REPEAT_BUILD_IDENTICAL: True`); `qa-test.ts` **`116 PASSED, 0 FAILED`** |
| **`axe-core v4.14.1` (`40/40`)** | **`40 / 40 PASS`** (`0` violations across all `20` routes × EN & BN) |
| **Responsive (`95` + `5` redirect)** | **`95 / 95 PASS`** + **`5 / 5 PASS`** (`0px` horizontal overflow across `1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`) |
| **Uncaught Runtime Errors** | `0` `pageerror` exceptions; `0` non-404 console errors (`1` pre-existing `vite preview` `/favicon.ico` 404) |

---

## 2. Detailed Results Across All 15 Regression Categories

| # | Category | Status | Observed Results & Evidence |
| :---: | :--- | :---: | :--- |
| **1** | **Production Build** | **PASS** | `npm run build` (`tsc && vite build`) succeeded twice (`236ms`, `234ms`), transforming `54` modules cleanly. Entry JS `dist/assets/index-jOL8U8LD.js` is `74.25 kB` raw (`20.04 kB` gzip); CSS `index-C8z3zOR0.css` is `29.26 kB` (`6.67 kB` gzip). |
| **2** | **Automated QA** | **PASS** | `node --experimental-strip-types src/qa-test.ts` output: **`116 PASSED, 0 FAILED`**. |
| **3** | **Responsive Regression (`95` + `5`)** | **PASS** | **`95 / 95` canonical checks** (`19` canonical routes × `5` viewports) passed with `0px` horizontal overflow and `<h1>` present. **`5 / 5` redirect checks** (`/programs/admission-test` → `/programs/admission` across all `5` viewports) passed separately with `0px` overflow. |
| **4** | **Bilingual Regression (`38` + `2`)** | **MINOR FINDING** | **`19 / 19` BN views PASS**: `bnActive: true`, `docLang: "en"`, `0` Devanagari chars in `/collaboration` BN `<h1>` (`"সহযোগিতা ও অংশীদারত্ব"`), `0` `[TRANSLATION_REQUIRED]` on `/`. **`19 / 19` Header checks PASS**: `Header.ts:37` `[data-lang="bn"]` has `lang="bn"`. **Discovered Minor Gap (`MobileNav.ts:42`):** `src/components/global/MobileNav.ts:42` renders `<button type="button" class="lang-btn ..." data-lang="bn">বাংলা</button>` without `lang="bn"` (leaving `untaggedBnCount: 2` in DOM tree walk during EN mode). Redirect bilingual check (`/programs/admission-test` → `/programs/admission`) passed separately (`bnActive: true`). *Not edited per Stage 5E-5 read-only rules.* |
| **5** | **Routes, Redirects & Fallback** | **PASS** | All **`19` canonical routes** rendered intended `<h1>`, `<title>`, and `<link rel="canonical">`. `/programs/admission-test` redirected cleanly via `replaceState` to `/programs/admission`. `/nonexistent-5e5-route` fell back to `/` (`Where ingenuity meets curiosity.`). Direct URL loads + `reload()` passed on `/`, `/founder`, `/programs/final-sprint`, `/legal`, `/admission`. |
| **6** | **History Navigation** | **PASS** | `/` → `/programs` → `/founder` → `Back` (`/programs`, `#routeAnnouncer: "Academic Programs — SSC, HSC & Admission Test"`, `activeId: "main-content"`) → `Forward` (`/founder`, `#routeAnnouncer: "Founder & Mentor — Leadership & Teaching Background"`, `activeId: "main-content"`). |
| **7** | **Admission Form (Mocked)** | **PASS** | `0` live Google Apps Script POSTs. After EN→BN→EN re-renders on `/admission`: invalid submit set `aria-describedby="charCount reasonForApplyingError"`; mocked `script.google.com` POST fired **`1` time** (`mockCalls: 1`); `#resetFormBtn` restored `formVisible: true`, `charCount: "0 / 15 min"`, `aria-describedby="charCount"`. |
| **8** | **Accessibility (`axe-core` & Motion)** | **PASS** | **`40 / 40 PASS`** (`20` routes × EN & BN, `0` violations). `.badge-teal` computed color `rgb(6, 91, 100)` (`#065B64`); Collaboration Pathway 2 `rgb(108, 63, 209)` (`#6C3FD1`). `prefers-reduced-motion: reduce` on `/`, `/admission`, `/programs/final-sprint`, `/legal`: `0` `.reveal-init` elements stuck at `opacity: 0`. |
| **9** | **Performance (Lighthouse)** | **PASS** | `lighthouse v13.7.0` 3-run medians (see Section 4 for identical-settings comparison). `unused-javascript: 0 B` on `/` & `/founder`; `totalScriptTransferBytes`: `20,415 B` (`/`) & `24,102 B` (`/founder`). |
| **10** | **Package B Image Loading** | **PASS** | `/founder` portrait (`1200×1500`): `fetchpriority="high"`, `loading=null`; `/` portrait (`1200×1500`) & footer/QR images (`1200×1200`, `1024×1024`): `loading="lazy"`; all images `complete: true && naturalWidth > 0` after scroll. |
| **11** | **Package C Dynamic Router** | **PASS** | Rapid race (`/collaboration` delayed `700ms` → `/founder`): `/founder` committed (`h1: "RASHED-UZ-ZAMAN NOOR"`). Store `bn` toggle during pending `/connect` (`500ms`): `/connect` committed once with `bnActive: true`. Aborted `VaultPage` chunk: retry card rendered (`hasRetry: true`, `hasStack: false`); `#routeRetryBtn` recovered `/vault` (`#vaultGrid`). |
| **12** | **Package D Asset Delivery** | **PASS** | `REPEAT_BUILD_IDENTICAL: True`. Both superseded signatures absent from `dist/assets/`; `scifinity-logo.png` (`20,738,057` B) + all `6` active assets present & byte-identical (Section 3). Dev (`localhost:3000`) returns `200` for all `4` tested assets; preview (`localhost:4173`) serves `text/html` fallback for excluded signatures & `200` (`20738057` B) for master logo. |
| **13** | **Brand Regression** | **PASS** | C4 header wordmark `"SCIFINITY"`, V2 founder signature (`/assets/founder-signature-transparent-candidate-v2.png`), footer dark logo (`120×120` px), and Design System V2.0 tokens intact. |
| **14** | **Content Integrity** | **PASS** | Verified `"Where ingenuity meets curiosity."`, `"RASHED-UZ-ZAMAN NOOR"`, `01711-997941`, `01512-392682`, `team.scifinity@gmail.com`, `[PLANNED]` (`/vault`), `[Insert Date]` (`/privacy`, `/terms`), `Coming Soon` (`StatusBadge` `/success`), and `Confirmed Center` (`/locations`, `Confirmed Hub` on `/`). |
| **15** | **Mobile Nav, Keyboard & Focus** | **PASS** | At `390×844`: `#mobileNavToggle` opens drawer (`body.style.overflow === 'hidden'`), `Escape` closes drawer (`overflow === ''`) and returns focus to `#mobileNavToggle`. Route navigation announces title in `#routeAnnouncer` and focuses `#main-content`. |

---

## 3. Complete Production Asset Inventory & SHA256 Verification (`public/assets/` vs. `dist/assets/`)

| Asset | `public/assets/` Bytes | `dist/assets/` Bytes | Included in `dist/`? | SHA256 Hash (Byte-Identical) |
| :--- | :---: | :---: | :---: | :--- |
| `scifinity-logo.png` *(Protected Master)* | `20,738,057` | `20,738,057` | **Yes (Retained)** | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` |
| `founder-signature.png` *(Superseded)* | `223,182` | — | **No (Excluded)** | `6BC83D5CAD871A9FA68DD4694F8E5F2AB8F10172777E42D39944694AF7F6EB60` *(src)* |
| `founder-signature-transparent-candidate.png` *(Superseded V1)* | `138,490` | — | **No (Excluded)** | `A0EB1DE6B587E234D7B1803BA81B78FA528428B8EDCA3B9A79679037362169EE` *(src)* |
| `adyanta-social-qr.png` *(Active)* | `314,595` | `314,595` | **Yes** | `FCDD389C6E5414C0822037DC8CF9843DFA03D7CC4B22FF3D688736D51AA894FE` |
| `founder-signature-transparent-candidate-v2.png` *(Active)* | `104,131` | `104,131` | **Yes** | `9E584737D0EE069A8199AB8E516A1A88A7F0ACC4227CF21D6B198C69A1A24A36` |
| `founder-web.jpg` *(Active)* | `90,948` | `90,948` | **Yes** | `D74511A234E8C1E1158294042CBA18F3D05BA1F5F52165E3BD5850A6D2EA83E3` |
| `scifinity-logo-dark-web.webp` *(Active)* | `106,132` | `106,132` | **Yes** | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` |
| `scifinity-logo-web.webp` *(Active)* | `80,916` | `80,916` | **Yes** | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` |
| `scifinity-social-qr.png` *(Active)* | `80,227` | `80,227` | **Yes** | `33E162F53924F039F3628A596A5D694699E1A61B945B4350EEA4E760AB5031A3` |

---

## 4. Lighthouse Settings & Identical-Setting Comparison (3-Run Medians)

- **Mobile Settings (`150ms` RTT, `1638.4` Kbps, `4×` CPU, `412×823`, identical to `39_`, Pkg B & Pkg C):**
  - `/` Mobile: `Perf 100` (was `100`), `A11y 100` (was `96` in `39_`), `LCP 1471ms` (was `1534ms` in `39_`, `1474ms` in Pkg C), `CLS 0.0175`, `TBT 0ms`, `unused-javascript: 0 B`, `totalScriptTransferBytes: 20,415 B`.
  - `/founder` Mobile: `Perf 99` (was `94` in `39_`, `97` in Pkg B, `99` in Pkg C), `A11y 100` (was `96` in `39_`), `LCP 1953ms` (was `3005ms` in `39_`, `2479ms` in Pkg B, `1953ms` in Pkg C), `CLS 0.0043`, `TBT 0ms`, `unused-javascript: 0 B`, `totalScriptTransferBytes: 24,102 B`.
- **Desktop Settings (`40ms` RTT, `10240` Kbps, `1×` CPU, `1350×940`, identical to Pkg C Desktop only; *not compared against `39_`/Pkg B Desktop timings which used `150ms`/`1638.4` Kbps/`4×`*):**
  - `/` Desktop: `Perf 100`, `A11y 100`, `LCP 482ms` (Pkg C: `481ms`), `CLS 0.0003`, `TBT 0ms`, `unused-javascript: 0 B`, `totalScriptTransferBytes: 20,415 B`.
  - `/founder` Desktop: `Perf 98`, `A11y 100`, `LCP 656ms` (Pkg C: `500ms`), `CLS 0.0912` (font-swap variance in run, still `< 0.10` Good), `TBT 0ms`, `unused-javascript: 0 B`, `totalScriptTransferBytes: 24,102 B`.

---

## 5. Known Limitations, Deviations & Server Cleanup

- **Screen-Reader Testing:** **NOT TESTED** (NVDA/JAWS unavailable; manual Windows Narrator procedure documented in `38_`).
- **Field Core Web Vitals:** Unavailable locally; all Lighthouse scores are local lab simulations against `vite preview`.
- **Plan Deviations:** None — all 15 categories executed per `46_`, incorporating all 9 owner review corrections (19 canonical routes + separate redirect, 95+5 responsive, 38+2 bilingual, identical-setting Lighthouse comparison).
- **Cleanup & Git Integrity:** Temporary Vite dev (`3000`) and preview (`4173`) servers stopped (`task-1440`, `task-1441` cancelled). `git status --short` confirms zero source, asset, dependency, or config changes were introduced during Stage 5E-5.
