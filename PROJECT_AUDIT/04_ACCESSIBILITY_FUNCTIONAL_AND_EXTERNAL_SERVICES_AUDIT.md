# 04 — Accessibility, Functional & External Services Audit

## 1. Accessibility Audit

- **Positive Baseline (Verified via Code + Browser)**:
  - Semantic `<header role="banner">`, `<nav role="navigation" aria-label="...">`, `<main id="main-content">`, and `<footer role="contentinfo">`.
  - **Keyboard Focus (`:focus-visible`)**: Verified in browser on `/` (`1280×800`) across 5 `Tab` presses — dark blue rounded `:focus-visible` outlines (`src/styles/reset.css:68`) appeared on `"SCIFINITY Home"`, `"Home"`, `"Why SCIFINITY"`, `"Our System"`, and `"Programs"`.
  - **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` is implemented in both `src/styles/reset.css:73` and `src/styles/components.css:742`.
  - `Escape` key handler in `Router` closes the mobile drawer; `AdmissionForm.ts` uses `novalidate` with explicit per-field error containers; `alt` attributes are present on all active `<img>` elements.
  - **Automated Lighthouse Accessibility Score & Contrast Ratios**: **Unverified** (`lighthouse` CLI not installed; programmatic contrast ratios not computed across all sections).
- **Identified Accessibility Issues (Documented Only)**:
  1. **Broken Mobile Menu (`390px`)**: `#mobileNavToggle` fails to open `#mobileDrawer` (due to `Router.render()` replacing DOM before toggling `.open`), and `aria-expanded` remains `"false"`. Keyboard and mobile touch users cannot access navigation links inside the drawer.
  2. **Header Overlap (`1280px`)**: `"Locations"` link overlaps `"EN | বাংলা"` language toggle by ~16px, clipping text and creating overlapping hit targets.
  3. **Language Attribute on Partial Translations**: `store.setLanguage('bn')` sets `<html lang="bn">`, even though 15 of 17 pages remain in English.
  4. **Focus Management on SPA Navigation**: `Router.render()` replaces `#app` `innerHTML` without moving focus or announcing route changes to screen readers.

---

## 2. Functional Audit

- **SPA Navigation & Links**: Internal `[data-route]` links intercept clicks and update History API cleanly (`/` and `/founder` verified in browser with `0` console errors and `0` failed asset requests).
- **Admission Form (`AdmissionForm.ts` + `validation.ts`)**:
  - Client-side validation (`validateAdmissionForm`) enforces required fields, length bounds, enum allowlists, optional email format, and phone format.
  - Honeypot `_website_hp` silently blocks bot submissions.
- **The Vault (`/vault`)**: Category filter buttons (`data-vault-filter`) filter tip cards client-side.

---

## 3. External Services & Environment Audit

- **Admission Google Apps Script Endpoint (`src/content/placeholders.ts` & `src/services/admissionService.ts`)**:
  - Configured URL: `https://script.google.com/macros/s/AKfycbzHGaVXlmJ4EHVhS_wmBeMQdp5A26e2xj7eeZ_m21v0AK__oXEW06shztBohT0DWsRv/exec`
  - **Observed Behavior**: During `node --experimental-strip-types src/qa-test.ts`, the live `POST` returned **HTTP `403`** (`[Admission Service] API Error: Error: Server returned status 403`). Passing the QA suite does **not** verify live form delivery; browser CORS/deployment permissions on the Apps Script Web App must be verified separately.
- **GitHub & Remote Branches (`origin`)**:
  - Remote `origin` (`https://github.com/xtremeriad/scifinity-web.git`) has unmerged commits on `origin/main` (`4a93129`) and `origin/ai/website-audit` (`f6609bd`).
  - Previously, `github-mcp-server` returned `401 Bad credentials` and `gh` CLI is absent locally.
- **Vercel & Firebase Console State**:
  - `.vercel/` and `vercel` CLI are absent locally; live production commit (`86a0d62` vs `4a93129`) and custom domain (`scifinity.vercel.app` vs `scifinity.edu.bd`) remain unverified externally.
  - Firebase Console rules/indexes/project state remain unverified externally (Firebase integration is currently excluded/deferred).
