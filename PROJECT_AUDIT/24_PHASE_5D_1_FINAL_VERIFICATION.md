# SCIFINITY — Phase 5D-1 Final Verification Report (Read-Only)

**Date:** 2026-12-05  
**Scope:** Independent, read-only verification of Phase 5D-1 (Code-Only Accessibility Remediation)  
**Target Environment:** Local production preview (`npx vite preview --port 4173 --strictPort`, `http://localhost:4173/`)  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Boundaries Observed:** Read-only inspection only. Zero source, CSS, content, translation, asset, dependency, configuration, or Git history modifications; zero live admission-form `POST` submissions; protected backup untouched.

---

## 1. Executive Summary

| Verification Area | Status | Summary |
|---|---|---|
| Production Build (`npm run build`) | **PASS** | `tsc && vite build` exited `0` (`51` modules, `2.21s`). |
| Automated QA Suite (`src/qa-test.ts`) | **PASS** | `116 PASSED, 0 FAILED` (exit `0`). |
| Bilingual Language Verification (`17 × 2`) | **PASS WITH MINOR FINDING** | `34/34` route-language checks pass `<html lang="en">`, header/footer `lang`, and BN-mode tagging (`0` untagged BN nodes in BN mode). **Minor finding:** In EN mode across all 17 routes, `button.lang-btn` (`"বাংলা"`) has no `[lang="bn"]` ancestor (`1` untagged BN text node per route). |
| Admission Form ARIA & Keyboard (`/admission`) | **PASS WITH OBSERVATIONS** | All `7` validated fields set `aria-invalid="true"`, `aria-describedby="<field>Error"`, `role="alert"`, and clear on correction; `targetSubjects` uses `<fieldset>`/`<legend>`; `Tab` order is logical. **Observations:** `#reasonForApplying` has no initial `aria-describedby` for `#charCount`; `#resetFormBtn` is hidden in the post-submit success state (`NOT TESTED` without live POST). |
| Screen-Reader Assistive Tech Verification | **NOT TESTED** | No screen reader (NVDA, JAWS, VoiceOver) is available in this environment; all checks are DOM/ARIA verifications. |
| Heading Hierarchy (`17` routes) | **PASS** | `17/17` routes have exactly `1` `<h1>` and `0` skipped heading levels. |
| Responsive Regression (`17 × 5 = 85` cells) | **PASS** | `85/85` cells pass with `0` horizontal overflow, `0` header/nav clipping, `0` console errors; `1280×800` clearance `72.86–74.84px` (EN) / `126.64px` (BN). |
| Mobile Nav Keyboard & Focus (`390×844`) | **PASS** | Drawer opens (`aria-expanded="true"`), `Tab` navigates drawer links, `Escape` closes and returns focus to `#mobileNavToggle`. |
| Scope & Git Integrity | **PASS** | No unauthorized files or edits introduced during Phase 5D-1 or this verification. |

---

## 2. Test Methodology

1. **Build & QA:** Executed `npm run build`, `node --experimental-strip-types src/qa-test.ts`, and `git status --short` against the workspace.
2. **Local Preview:** Served the freshly built `dist/` bundle via `npx vite preview --port 4173 --strictPort`.
3. **Browser Verification (3 independent headless browser runs):**
   - **Run A (`1440×900`):** Inspected all 17 routes in both English (`EN`) and Bangla (`BN`) modes (`34` checks) for `<html lang>`, `<header>`/`<main>`/`<footer>` `lang` attributes, `[lang="bn"]` coverage, untagged Bengali script (`/[\u0980-\u09FF]/`), English-only `[lang="bn"]` false positives, `[TRANSLATION_REQUIRED]` markers, non-Bangla Indic characters, and complete heading hierarchies (`h1`–`h6`). Style consistency of `<h3 class="text-h4">` / `<h4>` was verified from the loaded CSS bundle (`/assets/index-CQdzMaNd.css`) and element inline `style` attributes (`page.evaluate`/`getComputedStyle()` is disabled in the browser sandbox).
   - **Run B (`/admission` at `1440×900`, `/` at `390×844`):** Exercised empty form submit and invalid-email submit (with required fields empty so no valid `POST` occurred), individual field corrections (`input`/`change`), `<fieldset>`/`<legend>` structure, `Tab` traversal across all controls, and mobile drawer open/`Tab`/`Escape` focus return.
   - **Run C (`85` cells):** Verified all 17 routes across `1440×900`, `1280×800`, `768×1024`, `390×844`, and `360×800` for horizontal overflow (`scrollWidth <= innerWidth`), header/nav clipping or overlap, `1280×800` nav-to-language-selector clearance, and console/page errors.

---

## 3. Bilingual Language Verification (`17 × 2 = 34` Checks)

### Summary of Observed Behaviour
- **`<html lang>`:** Remains `"en"` across all 17 routes in both EN and BN modes (`PASS` per A11Y-004).
- **`<header>` & `<footer>` `lang`:** `"en"` in EN mode and `"bn"` in BN mode on all 17 routes; `.adyanta-separation-box` and `.footer-bottom` carry explicit `lang="en"` overrides on all 17 routes.
- **`<main>` `lang`:** Absent (`null`) on all 17 routes in both modes; Bangla content blocks inside `<main>` carry `lang="bn"` (`/` and 3 HomePage fallback routes in BN mode; `/collaboration` has `3` Adyanta `lang="bn"` blocks in EN mode and `26` `[lang="bn"]` elements in BN mode).
- **Untagged Bangla Text (EN Mode — Minor Finding):** On all 17 routes in EN mode, `button.lang-btn` (`"বাংলা"`) lacks a `lang="bn"` attribute or ancestor (`1` untagged Bangla text node per route).
- **Untagged Bangla Text (BN Mode):** `0` untagged Bangla text nodes across all 17 routes (`PASS`).
- **English-only `[lang="bn"]`:** `0` visible English-only `[lang="bn"]` elements across all 34 checks (`1` hidden empty `[lang="bn"]` node in BN mode; `<header lang="bn">` / `<footer lang="bn">` on subpages contain mixed Bangla + English items).
- **Excluded / Owner-Gated Items Observed (Unchanged):**
  - `[TRANSLATION_REQUIRED]` banner in BN mode on `/` (and HomePage-fallback routes).
  - Devanagari `स` (`U+0938`) and `ह` (`U+0939`) in `"सहযোগিতা ও যৌথ উদ্যোগ"` on `/collaboration` in BN mode (`A11Y-005`).
  - SPA fallback: `/programs/admission-test`, `/programs/final-sprint`, and `/legal` return HTTP `200` and render `HomePage` fallback.

### Complete 17 × 2 Route / Language Matrix

| Route | Mode | `<html lang>` | `<header>` / `<main>` / `<footer>` `lang` | Child `lang` Overrides | `[lang="bn"]` Count | Untagged BN Nodes | EN-Only `[lang="bn"]` | Status |
|---|---|---|---|---|---|---|---|---|
| `/` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `17` | `0` | `0` | PASS (`[TRANSLATION_REQUIRED]` present) |
| `/why-scifinity` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/why-scifinity` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/system` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/system` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/programs` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/programs` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/programs/ssc` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/programs/ssc` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/programs/hsc` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/programs/hsc` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/programs/admission-test` *(SPA fallback)* | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/programs/admission-test` *(SPA fallback)* | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `17` | `0` | `0` | PASS (`[TRANSLATION_REQUIRED]` present) |
| `/programs/final-sprint` *(SPA fallback)* | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/programs/final-sprint` *(SPA fallback)* | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `17` | `0` | `0` | PASS (`[TRANSLATION_REQUIRED]` present) |
| `/founder` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/founder` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/success` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/success` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/golden-seat` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/golden-seat` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/vault` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/vault` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/collaboration` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`), `3` Adyanta `lang="bn"` blocks | `3` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/collaboration` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `26` | `0` | `0` | PASS (excluded Devanagari `स`/`ह` noted) |
| `/connect` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/connect` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/locations` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/locations` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/admission` | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/admission` | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `3` | `0` | `0` | PASS |
| `/legal` *(SPA fallback)* | EN | `en` | `en` / `null` / `en` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `0` | `1` (`button.lang-btn`: `"বাংলা"`) | `0` | PASS (minor: toggle btn) |
| `/legal` *(SPA fallback)* | BN | `en` | `bn` / `null` / `bn` | `.adyanta-separation-box` (`en`), `.footer-bottom` (`en`) | `17` | `0` | `0` | PASS (`[TRANSLATION_REQUIRED]` present) |

---

## 4. Admission Form Accessibility (`/admission` at `1440×900`)

> **Verification Boundary:** DOM and ARIA attributes were verified in a live browser without submitting a valid `POST` request. Screen-reader announcement behavior was **NOT TESTED** with assistive technology.

### Validated Fields Matrix (`7` Fields)

| Field | Initial `aria-invalid` / `aria-describedby` | Invalid Submit State | Error Container (`role="alert"`) | State After Field Correction | Status |
|---|---|---|---|---|---|
| `#fullName` | `null` / `null` | `aria-invalid="true"`, `aria-describedby="fullNameError"` | `#fullNameError` (`role="alert"`, visible, `"Please enter your full name (minimum 2 characters)."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#currentProgram` | `null` / `null` | `aria-invalid="true"`, `aria-describedby="currentProgramError"` | `#currentProgramError` (`role="alert"`, visible, `"Please select your target academic program."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#phoneNumber` | `null` / `null` | `aria-invalid="true"`, `aria-describedby="phoneNumberError"` | `#phoneNumberError` (`role="alert"`, visible, `"Please enter a valid contact phone number."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#email` *(optional)* | `null` / `null` | On `"invalid-email"`: `aria-invalid="true"`, `aria-describedby="emailError"` | `#emailError` (`role="alert"`, visible, `"Please enter a valid email address."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#preferredLocation` | `null` / `null` | `aria-invalid="true"`, `aria-describedby="preferredLocationError"` | `#preferredLocationError` (`role="alert"`, visible, `"Please select a preferred center (Uttara or Patuatuli)."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#preferredBatch` | `null` / `null` | `aria-invalid="true"`, `aria-describedby="preferredBatchError"` | `#preferredBatchError` (`role="alert"`, visible, `"Please select your preferred batch."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** |
| `#reasonForApplying` | `null` / `null` *(no `#charCount` ref)* | `aria-invalid="true"`, `aria-describedby="reasonForApplyingError"` | `#reasonForApplyingError` (`role="alert"`, visible, `"Please share your reason for applying (minimum 15 characters)."`) | `aria-invalid=null`, `aria-describedby=null`, error hidden & empty | **PASS** *(no initial `#charCount` association)* |

### Additional Form Checks
- **Existing Description Associations:** `#reasonForApplying` has `aria-describedby=null` initially (`#charCount` is not referenced before submit, during error, or after correction). No pre-existing description IDs were overwritten.
- **Target Subjects Grouping:** **PASS** — `1` `<fieldset>` with `1` `<legend>` (`"Target Subjects of Focus *"`) wrapping all `4` checkboxes (`Higher Mathematics`, `Physics`, `Chemistry`, `General Mathematics (SSC only)`).
- **Keyboard Navigation:** **PASS** — Sequential `Tab` from `#fullName` followed logical DOM order: `#fullName` → `#currentProgram` → `4` `targetSubjects` checkboxes → `#phoneNumber` → `#email` → `#preferredLocation` → `#preferredBatch` → `#reasonForApplying` → `#submitBtn` → footer links.
- **Reset (`#resetFormBtn`):** **NOT TESTED** — `#scifinityAdmissionForm` has no `<input type="reset">` (`0` matches); `#resetFormBtn` exists in the DOM but is hidden inside the post-submission success view (`isVisible()=false`), so it cannot be exercised without performing a live valid `POST`.
- **Screen-Reader Assistive Technology:** **NOT TESTED** — Announcements were not verified with NVDA, JAWS, or VoiceOver.

---

## 5. Heading Hierarchy (`17` Routes at `1440×900`)

Base `.text-h4` CSS at `1440px`: `font-size: 19px`, `font-weight: 600`, `line-height: 1.4` (with route-specific inline `style` overrides preserved).

| Route | `<h1>` Count | Total Headings | Skipped Levels | `<h3 class="text-h4">` / `<h4>` Visual Consistency | Status |
|---|---|---|---|---|---|
| `/` | `1` | `54` | `0` | `24× h3.text-h4` (`17.5px`, `19px`, `16px/1.45`, `17px`; `weight 600`) | **PASS** |
| `/why-scifinity` | `1` | `18` | `0` | `4× h3.text-h4` (`19px / 600 / 1.4`) | **PASS** |
| `/system` | `1` | `39` | `0` | `5× h4.text-h4` (`16.5px / 600 / 1.4`), `8× h3.text-h4` (`19px`, `17px`) | **PASS** |
| `/programs` | `1` | `19` | `0` | `0` | **PASS** |
| `/programs/ssc` | `1` | `19` | `0` | `4× h3.text-h4` (`18px / 600 / 1.4`) | **PASS** |
| `/programs/hsc` | `1` | `18` | `0` | `4× h3.text-h4` (`18px / 600 / 1.4`) | **PASS** |
| `/programs/admission-test` *(SPA fallback)* | `1` | `54` | `0` | Matches `/` | **PASS** |
| `/programs/final-sprint` *(SPA fallback)* | `1` | `54` | `0` | Matches `/` | **PASS** |
| `/founder` | `1` | `18` | `0` | `7× h3.text-h4` (`18px`, `18.5px`; `600 / 1.4`) | **PASS** |
| `/success` | `1` | `25` | `0` | `14× h3.text-h4` (`18.5px`, `16px`; `600 / 1.4`) | **PASS** |
| `/golden-seat` | `1` | `19` | `0` | `0` | **PASS** |
| `/vault` | `1` | `15` | `0` | `6× h3.text-h4` (`19px / 600 / 1.4`) | **PASS** |
| `/collaboration` | `1` | `38` | `0` | `3× h3.text-h4` (`20px`), `18× h4.text-h4` (`18px`, `17px`, `16px`; `600 / 1.4`) | **PASS** |
| `/connect` | `1` | `37` | `0` | `21× h3.text-h4` (`20px`, `17px`, `16px`, `18px`; `600 / 1.4`) | **PASS** |
| `/locations` | `1` | `15` | `0` | `4× h3.text-h4` (`17px / 600 / 1.4`) | **PASS** |
| `/admission` | `1` | `16` | `0` | `7× h3.text-h4` (`16px`, `20px`; `600 / 1.4`) | **PASS** |
| `/legal` *(SPA fallback)* | `1` | `54` | `0` | Matches `/` | **PASS** |

---

## 6. Regression & Scope Verification

- **Production Build (`npm run build`):** **PASS** (`51` modules, `2.21s`, exit `0`).
- **QA Suite (`node --experimental-strip-types src/qa-test.ts`):** **PASS** (`116 PASSED, 0 FAILED`).
- **Responsive Matrix (`17 routes × 5 viewports`):** **PASS** (`85 / 85` cells):
  - Horizontal overflow failures: `0 / 85`
  - Header/nav clipping or overlap failures: `0 / 85`
  - Browser console / uncaught page errors: `0` across all `17` routes
  - `1280×800` nav-to-language-selector clearance: `72.86px–74.84px` (EN across all 17 routes) and `126.64px` (BN on `/`), exceeding the `24px` minimum requirement.
- **Mobile Navigation Keyboard & Focus (`390×844` on `/`):** **PASS**
  - `#mobileNavToggle` opens `#mobileDrawer` (`aria-expanded="true"`, `aria-hidden="false"`, focus moves to `#mobileDrawerClose`).
  - `Tab` navigates sequentially through `#mobileDrawer` links (`"Home"`, `"Why SCIFINITY"`).
  - `Escape` closes `#mobileDrawer` (`aria-expanded="false"`) and returns focus directly to `#mobileNavToggle`.
- **Scope Verification (`git status --short`):** **PASS**
  - No unauthorized source, CSS, content, asset, dependency, or configuration changes were introduced during Phase 5D-1 or this verification.

---

## 7. Verified Limitations & Outstanding Issues

1. **Screen-Reader Testing (`NOT TESTED`):** Live assistive technology announcements (NVDA, JAWS, VoiceOver) could not be tested in this environment.
2. **Form Reset Button (`NOT TESTED` in error state):** `#resetFormBtn` is only rendered inside the post-submission success view (`#admissionSuccessState`), so it was not exercised under the no-live-POST constraint.
3. **`button.lang-btn` Language Attribute (EN mode):** The `"বাংলা"` toggle button in the header does not carry `lang="bn"` in EN mode (`1` untagged Bangla text node per route in EN mode).
4. **`#reasonForApplying` Character Counter Association:** `#charCount` is not linked via `aria-describedby` on `#reasonForApplying` initially or after error clearing.
5. **Owner-Gated / Deferred Items (Unchanged):**
   - `A11Y-005`: Devanagari characters `स`/`ह` in `/collaboration` Bangla `<h1>`.
   - `A11Y-006`: `[TRANSLATION_REQUIRED]` banner on `/` in BN mode.
   - `DEC-001`–`DEC-005`, `UXA-009A/B`, Phase 5C-2 asset/markup integration, and dedicated route handlers for `/programs/admission-test`, `/programs/final-sprint`, and `/legal` (currently SPA fallback to `HomePage`).
   - Automated external scanners (`axe-core`, `lighthouse`, `pa11y`) remain unavailable in this environment.
