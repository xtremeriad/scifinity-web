# 14 — UX/UI Accessibility & Interaction Report

**Audit Date:** `2026-12-05`  
**Target:** `http://localhost:4173`  
**Evidence Directory:** [uxui-audit-evidence](./uxui-audit-evidence/)

---

## 1. Keyboard-Only Interaction Results (Browser-Verified)

| Test Case | Viewport / Route | Observed Behaviour | Status |
| :--- | :--- | :--- | :---: |
| **`Tab` & `Shift+Tab` Traversal** | `1440×900` on `/` | 6 `Tab` presses reached `Founder & Mentor`; 1 `Shift+Tab` returned to `Programs`. | **Pass** |
| **`:focus-visible` Indicator** | `1440×900` on `/` | High-contrast dark blue outline (`2px solid`, `3px` offset) clearly visible on `Programs` ([programs-1440x900-keyboard-focus.png](./uxui-audit-evidence/programs-1440x900-keyboard-focus.png)). | **Pass** |
| **`Enter` Link Activation** | `1440×900` on `/` | Pressing `Enter` on `Programs` navigated cleanly to `/programs` (`Academic Programs — SSC, HSC & Admission Test — SCIFINITY`). | **Pass** |
| **Mobile Toggle (`Tab` → `Enter` / `Space`)** | `390×844` on `/` | 5 `Tab` presses reached `#mobileNavToggle`, but `Enter` and `Space` did **not** open `#mobileDrawer` (`UXA-001`). | **Fail (S4)** |
| **`Escape` Drawer Dismissal** | `390×844` on `/` | `Escape` produced no state change because `#mobileDrawer` never opened (`UXA-001`). | **Fail (Blocked)** |
| **SPA Route Focus Management** | All routes | `Router.render()` replaces `#app.innerHTML` without moving focus to `<main>`/`<h1>` or announcing route changes (`UXA-010`). | **Gap (S2)** |

---

## 2. Explicit UI State Testing Results

| UI State | Test Method | Observed Behaviour | Status |
| :--- | :--- | :--- | :---: |
| **Mobile Nav Open / Closed** | Browser-Verified (`390×844`) | Click, `Enter`, `Space` all fail to open `#mobileDrawer`; `aria-expanded="false"` and `aria-hidden=""` never update (`UXA-001`). | **Fail (S4)** |
| **Admission Validation Errors** | Browser-Verified (`1440×900`) | Empty Submit on `/admission?prog=ssc&loc=uttara` triggers red borders & messages for `fullName`, `phoneNumber`, `preferredBatch` with `0` POSTs ([admission-1440x900-validation-errors.png](./uxui-audit-evidence/admission-1440x900-validation-errors.png)). | **Pass** |
| **Reason Counter (`#charCount`)** | Browser-Verified (`1440×900`) | Typing 20 chars shows `20 / 250 min` (muted grey), yet Submit passes because `validation.ts` checks `>= 15` (`UXA-005`). | **Fail (S3)** |
| **Loading / Success / Failure States** | Source-Code Observation | `#btnSpinner` & disabled state exist (`AdmissionForm.ts:143`); however, `router/index.ts:390–406` renders `#formSuccessState` even if `result.success === false` (`UXA-005`). *(Live GAS POST not executed.)* | **Fail (S3)** |
| **Language Switching (`EN \| বাংলা`)** | Browser-Verified (`1440×900`) | Clicking `বাংলা` sets `<html lang="bn">` and translates nav + partial `/` sections, but leaves 10+ `/` sections and 15/17 routes in English (`UXA-006`). | **Fail (S3)** |
| **Vault Category Filters** | Browser-Verified (`1440×900`) | Clicking `"Physics Tips"` updates active button styling and filters visible cards from `6` to `2`. | **Pass** |
| **Flow-Step Card Selection** | Browser-Verified (`1440×900`) | Clicking 3rd `.flow-step-card` on `/` adds `.selected` class cleanly. | **Pass** |

---

## 3. Accessibility (WCAG 2.2 POUR) Findings

### Verified Positive Baseline
- **Landmarks:** Semantic `<header role="banner">`, `<nav role="navigation">`, `<main id="main-content">`, and `<footer role="contentinfo">` present.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` implemented in [src/styles/reset.css:73–79](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/reset.css#L73-L79).
- **Form Labels:** All inputs in `AdmissionForm.ts` have explicit `<label for="...">` bindings and `novalidate` custom error containers.

### Accessibility Defects & Gaps
1. **Unreachable Mobile Navigation & Static ARIA (`UXA-001` — Browser-Verified):** `#mobileNavToggle` has `aria-controls=null` and static `aria-expanded="false"`; `#mobileDrawer` is empty/unreachable.
2. **Mobile Touch Targets `< 44px` (`UXA-007` — Browser-Verified):** On `390×844`, `EN` (`31.6×25.2px`), `বাংলা` (`46.5×25.2px`), `Apply Now` (`94.7×34.2px`), `.vault-filter-btn` (`h=34.2px`), inline links (`h=18px`), checkboxes (`13×13px`), and 22–25 footer links (`h=22.4px`) are below `44px`; checkboxes and inline links also fall below WCAG 2.2 AA `24×24px`.
3. **Incorrect `<html lang="bn">` (`UXA-006` — Browser-Verified):** `<html lang="bn">` remains active on English-only routes such as `/why-scifinity`, causing screen readers to apply Bengali pronunciation rules to English text.
4. **SPA Route Focus (`UXA-010` — Source-Code Observation):** No focus reset or `aria-live` route announcement on SPA navigation.
5. **DOM / Console Hygiene (`UXA-008` — Browser-Verified):** `/system` throws `Error: <svg> attribute height: Expected length, "auto".` (`SemicircularClassroom.ts:23`).

### Unverified Accessibility Areas (Deferred to Automated CLI)
- Exact WCAG contrast ratios across tinted hero gradients, status tags, and dark sections (`axe-core` / `pa11y` not installed).
- Full keyboard/screen-reader audit of `SemicircularClassroom` SVG and `HeroVisual` decorative SVG `aria-hidden` attributes.
- Automated Lighthouse Accessibility score (`ISS-011`).
