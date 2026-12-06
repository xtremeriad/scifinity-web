# 22 — Post-Phase 5C-1 Accessibility & Performance Audit Report

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Baseline:** Phase 5C-1 Completed and Verified (`git HEAD`: `86a0d62eb6d90c6a87bca17d8f2b45ed7e5ef08f`, local unstaged Phase 5B/5C-1 edits)  
**Target:** `http://localhost:4173` (Local production `dist/` build via `vite preview`)  
**Evidence Directory:** [accessibility-performance-evidence](./accessibility-performance-evidence/)  
**Status:** **Audit Partially Completed — Tool or Environment Limitations** (`axe-core`, `lighthouse`, `pa11y`, and CrUX field data are unavailable in this environment).

---

## 1. Executive Findings

1. **Strong Structural & Landmark Baseline (Automated DOM Check):** All **17 routes** pass semantic landmark checks (`1` `header[role="banner"]`, `2` `nav[role="navigation"]`, `1` `main#main-content`, `1` `footer[role="contentinfo"]`), single `<h1>` per route, `0` visible `<img>` missing `alt`, `0` visible empty accessible-name controls, and `0` console errors.
2. **Form Validation ARIA & Grouping Gaps (`/admission`):** Empty submit triggers visual `.is-invalid` borders and 6 visible error messages, **but** invalid inputs lack `aria-invalid="true"` and `aria-describedby`, error divs lack `role="alert"` / `aria-live`, and the 4-checkbox `targetSubjects` group lacks `<fieldset>` / `<legend>`.
3. **Heading Hierarchy Skips (`h2 → h4`):** **7 of 17 routes** (`/`, `/system`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/success`, `/admission`) contain `11` total `h2 → h4` heading level skips.
4. **Bilingual Accessibility & Script Defect (`বাংলা`):** `<html lang="bn">` remains active on 15 English-only routes (e.g., `/why-scifinity`), `/` shows `[TRANSLATION_REQUIRED]` in its Bangla notice banner, and `/collaboration`'s Bangla `<h1>` (`"सहযোগিতা ও যৌথ উদ্যোগ"`) begins with Devanagari `स` (`U+0938`) instead of Bengali `স` (`U+09B8`).
5. **Asset & Loading Baseline:** Cold-load `/` issues only **8 requests** (`280.2 KB` JS, `28.7 KB` CSS, `252.1 KB` across 3 images, plus Google Fonts). However, `scifinity-logo-web.webp` (`1200×1200`) is downscaled **`30.00×`** to `40×40`, `founder-signature.png` (`223.2 KB`) is an opaque box, and unused `scifinity-logo.png` (`20.74 MB`) remains copied into `dist/assets/`.
6. **Tooling Limitation:** `axe-core`, `lighthouse`, and `pa11y` CLIs are not installed; automated WCAG contrast scores and Lighthouse/CWV lab/field metrics remain unmeasured.

---

## 2. Audit Scope & Environment

- **Operating System:** Microsoft Windows 11 Pro
- **Runtime & Build:** Node.js `v26.13.1`, npm `11.20.0`, Vite `5.4.21` (`dist/` production bundle via `npm run preview -- --port 4173`)
- **Browsers Installed:** Google Chrome `158.0.8127.91`, Microsoft Edge `158.0.4370.45` (audited via Antigravity `webview_browser` at `1440×900` and `390×844`, unthrottled local network)
- **Unavailable Tools:** `lighthouse` (missing), `@axe-core/cli` (missing), `pa11y` (missing), CrUX / RUM field data (unavailable)
- **Coverage:** All **17 routes** audited for accessibility/DOM; representative routes (`/`, `/programs`, `/system`, `/founder`, `/vault`, `/connect`, `/admission`, `/collaboration`) audited for network/assets.

---

## 3. Accessibility Results by Route (English Mode, `1440×900`)

All 17 routes returned HTTP `200`, `<html lang="en">`, `1` `header[role="banner"]`, `2` `nav[role="navigation"]`, `1` `main#main-content`, `1` `footer[role="contentinfo"]`, `0` visible `<img>` missing `alt`, and `0` visible empty buttons/links.

| Route | Headings (`h1/h2/h3/h4`, Total) | Skipped Heading Levels (`h2 → h4`) | `<img>` Total | Key Manual / DOM Observations |
| :--- | :---: | :---: | :---: | :--- |
| `/` | `1/13/16/24` (54) | **4 skips** | 4 | `.flow-step-card` & bridge cards use `<h4>` under `<h2>` |
| `/why-scifinity` | `1/6/11/0` (18) | 0 | 4 | Clean heading order |
| `/system` | `1/4/21/13` (39) | **2 skips** | 3 | 10-Min Bridge & Development Path use `<h4>` under `<h2>` |
| `/programs` | `1/6/12/0` (19) | 0 | 3 | Clean heading order |
| `/programs/ssc` | `1/3/11/4` (19) | **1 skip** | 3 | Batch Dawn–Vesper cards use `<h4>` under `<h2>` |
| `/programs/hsc` | `1/3/10/4` (18) | **1 skip** | 3 | Batch Dawn–Vesper cards use `<h4>` under `<h2>` |
| `/programs/admission` | `1/3/10/3` (17) | **1 skip** | 3 | Bridge cards use `<h4>` under `<h2>` |
| `/founder` | `1/5/12/0` (18) | 0 | 6 | Clean heading order |
| `/success` | `1/4/15/5` (25) | **1 skip** | 3 | Transformation cards use `<h4>` under `<h2>` |
| `/golden-seat` | `1/3/15/0` (19) | 0 | 3 | Clean heading order |
| `/vault` | `1/2/12/0` (15) | 0 | 3 | Clean heading order |
| `/collaboration` | `1/4/15/18` (38) | 0 | 4 | Clean heading order in EN |
| `/connect` | `1/10/26/0` (37) | 0 | 3 | Clean heading order |
| `/locations` | `1/2/12/0` (15) | 0 | 3 | Clean heading order |
| `/admission` | `1/2/9/5` (17) | **1 skip** | 3 | Stage 01–05 use `<h4>` under `<h2>`; hidden `<h3>` in success state; missing form ARIA |
| `/privacy` | `1/9/5/0` (15) | 0 | 3 | Clean heading order |
| `/terms` | `1/16/5/0` (22) | 0 | 3 | Clean heading order |

---

## 4. WCAG Findings & Severity Classification

| ID | Route & Lang | WCAG Criterion | Severity | Evidence & Selector | Recommended Correction (Unimplemented) |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **`A11Y-001`** | `/admission` (EN) | **3.3.1 / 4.1.2** (A) | **3 🟡 Major** | Empty submit sets `.is-invalid` on `#fullName`, `#currentProgram`, `#phoneNumber`, `#preferredLocation`, `#preferredBatch`, `#reasonForApplying`, but `aria-invalid`, `aria-describedby`, and `role="alert"` on `#...Error` are all `null` ([admission-1440x900-validation-aria-audit.png](./accessibility-performance-evidence/admission-1440x900-validation-aria-audit.png)). | Set `aria-invalid="true"` + `aria-describedby="<field>Error"` on invalid controls and `role="alert"` on `#...Error` containers. |
| **`A11Y-002`** | `/admission` (EN) | **1.3.1 / 3.3.2** (A) | **2 🟢 Minor** | 4 `targetSubjects` checkboxes sit in `div.grid.grid-2` with `0` `<fieldset>` / `<legend>`. | Wrap `targetSubjects` checkbox group in `<fieldset>` with `<legend>`. |
| **`A11Y-003`** | 7 routes (EN) | **1.3.1** (Best Practice) | **2 🟢 Minor** | `11` total `h2 → h4` skips across `/`, `/system`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/success`, `/admission`. | Change skipped card/step `<h4>` headings to `<h3>` (retaining `.text-h4` visual class). |
| **`A11Y-004`** | 15 EN-only routes (BN) | **3.1.2** (AA) | **3 🟡 Major** | Clicking `বাংলা` sets `<html lang="bn">` globally while `/why-scifinity` (and 14 other routes) render 100% English `<main>` content. | Sync `<html lang>` or wrap English-only `<main>` in `lang="en"` until Bangla copy is approved (`DEC-005`). |
| **`A11Y-005`** | `/collaboration` (BN) | **3.1.1 / Content** | **2 🟢 Minor** | Bangla `<h1>` `"सहযোগিতা ও যৌথ উদ্যোগ"` starts with Devanagari `स` (`U+0938`) instead of Bengali `স` (`U+09B8`). | Flag to owner for copy correction under `DEC-005` content-freeze rules. |
| **`A11Y-006`** | `/` (BN) | **Content / Polish** | **2 🟢 Minor** | Bangla banner displays internal `[TRANSLATION_REQUIRED]` tag. | Resolve under `DEC-005` owner translation approval. |

*(Verified Passing Manual/Browser Checks from Phase 5C-1 & 5C-2: light & dark `:focus-visible` outlines, keyboard `Tab`/`Enter`/`Space`/`Escape`, mobile drawer ARIA & focus return, SPA `#main-content` focus + `#routeAnnouncer`, `>= 44px` non-header mobile touch targets, reduced-motion CSS.)*

---

## 5. English & Bangla Observations

- **English (`EN`):** Consistent typography (`Manrope`), clear landmarks, `0` missing `alt` attributes, `0` empty accessible names.
- **Bangla (`বাংলা`):** Switching triggers 2 `Noto Sans Bengali` `.woff2` font downloads (`fonts.gstatic.com`) cleanly. However, `/` and `/collaboration` render mixed EN/BN sections, `/` exposes `[TRANSLATION_REQUIRED]`, `/collaboration` `<h1>` has a Devanagari `स` character, and 15 routes remain 100% English under `<html lang="bn">`.

---

## 6. Lighthouse Results by Route & Viewport

- **Not Executed (Tool Unavailable):** `lighthouse` CLI is not installed (`npx --no-install lighthouse --version` failed) and `chrome-devtools` MCP is not connected.
- **Unmeasured Metrics:** Performance, Accessibility, Best Practices, and SEO scores, plus lab FCP, LCP, TBT, CLS, and Speed Index could not be measured.

---

## 7. Core Web Vitals Findings & Data Limitations

- **Actual Field Data (CrUX / RUM):** **Unavailable** (no CrUX API access or production RUM telemetry in this local read-only audit).
- **Laboratory Measurements:** **Unavailable** without Lighthouse / Chrome DevTools trace.

---

## 8. Asset & Loading Analysis

### Bundle & Third-Party Requests
- **Cold-load `/` (EN):** **8 requests** total (`0` errors): `document` (`1,464 B` HTML), `index-8fhLpXZe.js` (`280,210 B` raw / `59.99 kB` gzip), `index-CQdzMaNd.css` (`28,653 B` raw / `6.57 kB` gzip), 3 images (`252,091 B` total), and 2 Google Fonts requests (`fonts.googleapis.com` stylesheet + `fonts.gstatic.com` `Manrope` `.woff2`).
- **Render-Blocking Font Stylesheet:** `index.html:20` loads Google Fonts via a synchronous `<link rel="stylesheet">` with `display=swap`; `Noto Sans Bengali` is deferred by the browser until `বাংলা` is activated.

### Image Dimensions & Compression Opportunities (Read-Only)
| Asset | File Size | Natural (`W×H`) | Rendered (`W×H`) | Downscale Ratio | Observation |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `scifinity-logo-web.webp` | `80,916 B` | `1200×1200` | `40×40` | **`30.00×`** | Severely oversized for `40×40` header slot; tagline illegible (`UXA-009B`). |
| `founder-web.jpg` | `90,948 B` | `1200×1500` | `280×350`–`294×367.5` | `4.08–4.29×` | Good compression; well-matched AR (`0.80`). |
| `founder-signature.png` | `223,182 B` | `1200×320` | `195×52` / `172.5×46` | `6.15–6.96×` | Opaque white box on hero gradient (`UXA-009A`). |
| `scifinity-social-qr.png` | `80,227 B` | `1024×1024` | `136×136` | `7.53×` | Clean AR (`1.00`); could be `272×272` for 2x retina. |
| `adyanta-social-qr.png` | `314,595 B` | `1024×1024` | `140×140` | `7.31×` | Largest active image (`307.2 KiB`) for `140×140` display. |
| `scifinity-logo.png` | **`20,738,057 B`** | Unused | — | — | **Never requested at runtime**, yet copied to `dist/assets/` (`DEC-003`). |
| `scifinity-logo-dark-web.webp` | `106,132 B` | Unused | — | — | Prepared in `public/assets/`, not yet integrated. |

---

## 9. Prioritized Issue Register

1. **P1 (`A11Y-001`):** Missing `aria-invalid`, `aria-describedby`, and `role="alert"` on `/admission` validation errors.
2. **P1 (`DEC-003` / `ISS-007`):** `20.74 MB` unused `scifinity-logo.png` bloating `dist/assets/`.
3. **P2 (`A11Y-004`, `A11Y-005`, `A11Y-006`):** `<html lang="bn">` vs English content mismatch, Devanagari `स` typo in `/collaboration` `<h1>`, `[TRANSLATION_REQUIRED]` banner (`DEC-005`).
4. **P2 (`A11Y-003`):** `11` `h2 → h4` heading level skips across 7 routes.
5. **P2 (`A11Y-002`):** `targetSubjects` checkboxes missing `<fieldset>` / `<legend>`.
6. **P2 (`UXA-009A/B`, Asset Sizing):** `30.00×` downscaled `scifinity-logo-web.webp`, opaque `founder-signature.png`, `314.6 KB` `adyanta-social-qr.png`.

---

## 10. Recommended Corrections (Unimplemented)

- **Code-only Accessibility Fixes (Separate Authorization):** Add `aria-invalid`/`aria-describedby`/`role="alert"` in `AdmissionForm.ts` & `router/index.ts`; wrap `targetSubjects` in `<fieldset>`/`<legend>`; convert skipped `<h4>` tags to `<h3>` with `.text-h4` class.
- **Asset & Content Gates (Owner Approval Required):** Phase 5C-2 transparent `founder-signature`, crisp header wordmark, `scifinity-logo-dark-web.webp` integration, `DEC-003` deletion of `scifinity-logo.png`, and `DEC-005` Bangla fixes (`स` → `স` in `/collaboration`).

---

## 11. Tool Availability & Testing Limitations

- `lighthouse`, `@axe-core/cli`, and `pa11y` are not installed; `chrome-devtools` MCP is not connected.
- Automated WCAG contrast ratios across gradients/badges and Lighthouse/CWV metrics remain **unverified** until those tools are authorized/run.

---

## 12. Final Assessment of Readiness for Phase 5C-2

- **Ready for Phase 5C-2 Owner Review:** Structural, responsive, and header foundations are verified clean (`85/85` + `136/136`). Before or alongside Phase 5C-2 (asset/markup integration), the owner should review `A11Y-001`–`A11Y-003` (markup a11y fixes) alongside the `UXA-009A/B` asset approvals and `DEC-003`/`DEC-005` gates.

**Audit Partially Completed — Tool or Environment Limitations.**

---

## Addendum (`2026-12-05`) — Phase 5D-1 Verification & Documentation Correction

1. **Documentation Correction (Phase 5C-1 Reference):** Section 4 above parenthetically referenced *"Phase 5C-1 & 5C-2"*. That was a clerical error; Phase 5C-2 has **not** started. The verified baseline prior to Phase 5D-1 was **Phase 5B-2 & Phase 5C-1** (CSS-only visual polish).
2. **Phase 5D-1 Code-Only Accessibility Remediation Recorded (`23_PHASE_5D_1_IMPLEMENTATION_REPORT.md`):**
   - **Resolved:** `A11Y-001` (`/admission` `aria-invalid`, `aria-describedby`, `role="alert"`, live error clearing), `A11Y-002` (`<fieldset>`/`<legend>` for `targetSubjects`), `A11Y-003` (`11` `h2 → h4` heading skips fixed across 7 routes), and `A11Y-004` (`<html lang="en">` preserved on English-only routes; `<header>`, `#mobileDrawer`, `<footer>`, and Bangla-script elements on `/` and `/collaboration` tagged `lang="bn"`).
   - **Unresolved / Owner-Gated:** `A11Y-005` (Devanagari `स` in `/collaboration` Bangla `<h1>`), `A11Y-006` (`[TRANSLATION_REQUIRED]` banner), `DEC-003` (`20.74 MB` `scifinity-logo.png`), `UXA-009A/B` (Phase 5C-2 assets), and automated `axe-core` / Lighthouse / CWV (`LCP`, `CLS`, `INP`) measurements (tools unavailable).
   - **Verification Baseline:** `npm run build` (`266ms`) **PASS**, `src/qa-test.ts` (`116/116`) **PASS**, 17-route heading hierarchy **PASS**, `/admission` form ARIA/clearing **PASS**, 85-cell responsive regression **PASS**.
