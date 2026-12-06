# SCIFINITY — Stage 5E-4-1: Accessibility Audit Report

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **AUDIT ONLY — ZERO CODE OR CONTENT MODIFICATIONS**  
**Tools Executed (Isolated Scratch Runner):** `axe-core v4.14.1` via Chrome DevTools Protocol (`Google Chrome v158.0.8127.108`), `lighthouse v13.7.0`, `npm run build`, `src/qa-test.ts`  
**Evidence Directory:** `PROJECT_AUDIT/phase-5e-4-evidence/axe-40-routes.json`, `lighthouse-summary.json`

---

## 1. Executive Summary

- **Automated `axe-core v4.14.1` Coverage:** `40 / 40` checks (`20` routes × `EN` & `BN` modes, including `/programs/admission-test` redirect to `/programs/admission`).
- **Violations Summary:** `0` Critical, `78` Serious (`color-contrast` only, across `22` of `40` checks / `11` routes × 2 modes), `0` Moderate, `0` Minor.
- **Clean Routes (`0` axe violations in both EN & BN):** `/programs/final-sprint`, `/golden-seat`, `/vault`, `/connect`, `/locations`, `/admission`, `/privacy`, `/terms`, `/legal` (`9` routes / `18` checks).
- **Lighthouse Accessibility Scores (`8` representative routes):** `96` (`/`, `/programs`, `/programs/admission`, `/founder`) and `100` (`/programs/final-sprint`, `/admission`, `/vault`, `/legal`).
- **Screen-Reader Testing:** **NOT TESTED** (Windows Narrator `v10.0.26100.10075` is available on the OS for manual human testing; NVDA/JAWS are not installed).

---

## 2. Automated `axe-core` Results (`40` Route-Language Checks)

Run tags: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `best-practice`.

### Findings Register

| Finding ID | Rule ID & WCAG | Severity | Affected Routes (`EN` & `BN`) | Node Count | Evidence & Likely Root Cause | Recommended Correction *(Not Implemented)* |
|---|---|---|---|---|---|---|
| **`A11Y-5E4-001`** | `color-contrast` (`WCAG 2 AA 1.4.3`) | **Serious** | `/`, `/why-scifinity`, `/system`, `/programs`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/programs/admission-test` *(→ `/programs/admission`)*, `/founder`, `/success` | `72` (`36` EN + `36` BN) | `.badge-teal` text/background contrast fails `4.5:1` ratio across teal badges (`#087E8B` / light teal surface or white text on teal). | Darken `.badge-teal` text or background token in `src/styles/components.css` to achieve `>= 4.5:1` contrast. |
| **`A11Y-5E4-002`** | `color-contrast` (`WCAG 2 AA 1.4.3`) | **Serious** | `/collaboration` | `6` (`3` EN + `3` BN) | `.grid-3 > .card-interactive.card:nth-child(2)` children (`.text-label`, `h3`, `.text-small`) fail `4.5:1` contrast against card background. | Adjust text/surface colour tokens on the highlighted collaboration card in `CollaborationPage.ts` / CSS to meet `>= 4.5:1`. |

### Zero-Violation Checks Confirmed by `axe-core`
Across all `40` checks, `0` violations were reported for: `aria-*`, `label`, `fieldset`/`legend`, `heading-order`, `landmark-one-main`, `html-has-lang`, `valid-lang`, `button-name`, `link-name`, `image-alt`, and `bypass`.

---

## 3. Manual, Keyboard, Touch-Target & Reduced-Motion Observations

1. **Keyboard Navigation, Focus & Drawer (`Stage 5E-1` & `5C-2` Verified Baseline):**
   - `Tab` / `Shift+Tab`, `Enter` / `Space` on `#mobileNavToggle`, `Escape` focus return to `#mobileNavToggle`, `lang="bn"` on `button.lang-btn[data-lang="bn"]`, `#reasonForApplying` `aria-describedby="charCount"` lifecycle, and `a.footer-brand-link` (`aria-label="SCIFINITY Home"`, `alt=""`) all function without console errors.
2. **`prefers-reduced-motion: reduce` Check (`/`, `/admission`, `/programs/final-sprint`, `/legal`):**
   - **PASS:** `0` `.reveal-init` elements remained stuck at `opacity: 0` under emulated `prefers-reduced-motion: reduce`.
3. **Touch-Target Dimension Observation (`1440×900` Check — Potential Finding `A11Y-5E4-003`):**
   - Desktop header `.nav-link` items (`32.8–34.8px` height), `.brand-logo` (`85.4×18px`), and some footer/inline links measured `< 44×44` px (`51` on `/`, `45` on `/admission`, `41` on `/programs/final-sprint`, `43` on `/legal`).
   - *Distinction:* All desktop `.nav-link` heights (`>= 32.8px`) exceed the `WCAG 2.2 SC 2.5.8` minimum (`24×24` px), while `.brand-logo` (`18px` height) is below `24px` vertical target size without link padding. On mobile, `#mobileNavToggle` is `44×44` px.

---

## 4. Screen-Reader Testing Status & Manual Narrator Procedure

- **Status:** **NOT TESTED** — Automated `axe-core` and DOM/ARIA checks do **not** verify actual assistive-technology speech output.
- **Manual Operator Procedure (Windows Narrator — `C:\WINDOWS\System32\Narrator.exe`):**
  1. Start `npm run preview` (`http://localhost:4173`) and open Google Chrome (`v158`).
  2. Press `Win + Ctrl + Enter` to start Windows Narrator.
  3. Navigate `/` in EN & BN modes: verify `SCIFINITY Home` header/footer brand link announces once (no duplicate `SCIFINITY`), and `বাংলা` button announces in Bangla without breaking EN flow.
  4. At `390px` width, activate menu button with `Enter`, verify drawer announcement, `Tab` through links, press `Escape`, and confirm focus returns to menu button.
  5. On `/admission`, `Tab` through `targetSubjects` (`fieldset`/`legend`), `#reasonForApplying` (`charCount` description), submit empty form, and confirm `role="alert"` error announcements.

---

## 5. Limitations & Preserved Owner-Gated Decisions

- **Limitations:** `pa11y` and `NVDA`/`JAWS` were unavailable; `axe-core` cannot evaluate human-readability of text or live screen-reader announcements.
- **Preserved Decisions:** `DEC-001`–`DEC-007`, `ISS-003` (no live GAS `POST`), `ISS-006`, and `[INSERT DATE]` / `COMING_SOON` / `[PLANNED]` markers remain untouched.
