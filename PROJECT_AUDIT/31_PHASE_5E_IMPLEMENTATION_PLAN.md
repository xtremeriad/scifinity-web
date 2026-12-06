# SCIFINITY — Phase 5E Implementation Plan (Stage 5E-0)

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Planning Status:** **PROPOSAL ONLY — IMPLEMENTATION NOT YET AUTHORIZED**  
**Prior Closures:** Phase 5B, Phase 5C-1, Phase 5D-1 (`25_PHASE_5D_1_CLOSURE_RECORD.md`), Phase 5C-2 (`30_PHASE_5C_2_CLOSURE_RECORD.md`)

---

## 1. Purpose & Protected Boundaries

Phase 5E addresses the remaining verified technical accessibility gaps, owner-gated Bangla content/language decisions, incomplete SPA route handling, and automated accessibility/performance baselines—without introducing new design features or altering approved content.

**Strictly Preserved Boundaries:**
- **Content Integrity:** Preserve all approved EN/BN copy; no paraphrasing, inventing, or unapproved removal of `COMING_SOON`, `[TRANSLATION_REQUIRED]`, `[INSERT DATE]`, or `[PLACEHOLDER]` markers; no fabricated testimonials/results.
- **Brand & Design Integrity:** Preserve Design System V2.0, C4 header wordmark (`85.4 × 18.0` px), approved V2 founder signature, approved footer dark logo (`120 × 120` px), untouched `scifinity-logo.png` master (`20.74 MB`, `DEC-003`), and Adyanta independence.
- **Technical Integrity:** No merging Firebase/CMS/admin branches (`DEC-006`), no domain/deployment changes, no unauthorized Git operations, no live Google Apps Script `POST`s (`ISS-003`), and no edits to the protected content-frozen backup.

---

## 2. Reconciled Issue Register (Stage 5E-0 Inspection)

### A. Already Resolved Issues (Do Not Re-Open)
- **Phase 5B-1 / 5B-2:** Mobile drawer ARIA/focus/Escape, admission form failure path & 15-char counter, Vault category query handling, SPA `#routeAnnouncer` & `#main-content` focus, `SemicircularClassroom.ts` SVG height, Header Option 1 (`1221px`–`1440px` EN & BN clearances).
- **Phase 5C-1:** CSS-only visual polish, dark/light `:focus-visible`, reduced-motion safety.
- **Phase 5D-1:** `A11Y-001` (form `aria-invalid`, `aria-describedby`, `role="alert"`), `A11Y-002` (`targetSubjects` `<fieldset>`/`<legend>`), `A11Y-003` (`17/17` heading hierarchy, `0` skips), `A11Y-004` (`<html lang="en">` + scoped `lang="bn"` on Bangla sections/header/footer).
- **Phase 5C-2:** `UXA-009A` (Package A transparent V2 founder signature on `/founder` & `/why-scifinity`), `UXA-009B` (Package B C4 compact header wordmark + `360px`/`1221px` fit, and Package C footer dark logo `120×120`).

### B. Verified Open Technical Issues (Actionable in Phase 5E)
1. **Language Toggle `lang="bn"` (`5E-1.1`):** `src/components/global/Header.ts:39` renders `<button ... data-lang="bn">বাংলা</button>` without `lang="bn"`, leaving `1` untagged Bangla text node per route in EN mode.
2. **Character Counter Association (`5E-1.2`):** `src/components/functional/AdmissionForm.ts:123-125` has `<span id="charCount">0 / 15 min</span>` and `<textarea id="reasonForApplying">` with no initial `aria-describedby="charCount"`, and `src/router/index.ts` sets/clears `aria-describedby` solely for `<field>Error`.
3. **Form Reset Verification (`5E-1.3`):** `#resetFormBtn` (`AdmissionForm.ts:158`, `router/index.ts:489-496`) sits inside `#admissionSuccessState` and was not exercised in Phase 5D-1 under the no-live-POST rule; requires a controlled local mocked-response test.
4. **Three SPA Fallback Routes (`5E-3`):** `src/router/index.ts:39-125` defines `17` canonical routes (`/`, `/why-scifinity`, `/system`, `/programs`, `/collaboration`, `/connect`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/founder`, `/success`, `/golden-seat`, `/vault`, `/locations`, `/admission`, `/privacy`, `/terms`).
   - `/programs/admission-test` falls back to `HomePage` because `ROUTE_MAP` registers `/programs/admission` (`renderAdmissionProgramPage`).
   - `/programs/final-sprint` falls back to `HomePage` because no `FinalSprintPage.ts` or route entry exists in `src/pages/` or `ROUTE_MAP`.
   - `/legal` falls back to `HomePage` because `ROUTE_MAP` registers `/privacy` and `/terms` separately.

### C. Owner-Gated Decisions (Must Be Explicitly Decided Before Implementation)
- **`A11Y-005` (`5E-2.1`):** `/collaboration` Bangla `<h1>` `"सहযোগিতা ও যৌথ উদ্যোগ"` (`CollaborationPage.ts`) begins with Devanagari `स` (`U+0938`) and `ह` (`U+0939`).
- **`A11Y-006` (`5E-2.2`):** `HomePage.ts:27` renders `<span class="status-tag review">[TRANSLATION_REQUIRED]</span>` in BN mode (`StatusBadge.ts:16-17`).
- **Untranslated Routes Language Toggle (`5E-2.3`):** `15` English-only routes remain accessible when global language mode is Bangla; owner must choose to either keep the toggle available with English-only content or gate/restrict Bangla mode on untranslated routes.
- **Separate Governance Gates (`5E-2.4`):** `DEC-001` (schedule source/QA), `DEC-002` (canonical domain), `DEC-003` (`20.74 MB` `scifinity-logo.png`), `DEC-004` (Design System V2.0), `DEC-005` (legal dates & translations), `DEC-006` (Firebase/CMS/admin branches), `DEC-007` (Git/protected history), and `ISS-003` (live GAS `POST`).

### D. Tooling & Assistive-Tech Limitations (Verified by Read-Only Check)
- **CLI Scanners Unavailable:** `lighthouse`, `axe`, `pa11y`, and `chrome` (on `PATH`) are all `NOT FOUND` globally (only `firebase-tools@15.32.1` and `hyperframes@0.9.91` are installed globally). Headless browser automation is available for DOM/layout/network checks; running `lighthouse`/`axe-core`/`pa11y` in Stage 5E-4 will require separate authorization for a safe execution method (e.g., temporary `npx` or devDependency).
- **Screen-Reader Testing:** Live assistive technology (NVDA, JAWS, VoiceOver) is unavailable in this automated environment; unless run externally on Windows with NVDA, screen-reader announcements must be explicitly documented as `NOT TESTED` (never claimed as certified).

---

## 3. Workstreams, Target Files & Acceptance Criteria

### Workstream 5E-1 — Accessibility Completion *(Stage 5E-1, Highest Priority)*
- **Expected Files:** `src/components/global/Header.ts` (`L39`), `src/components/functional/AdmissionForm.ts` (`L123-125`), `src/router/index.ts` (error/clear/reset `aria-describedby` token handling).
- **Scope:**
  1. Add `lang="bn"` to the Bangla language-switch button (`button.lang-btn[data-lang="bn"]`) in `Header.ts`.
  2. Set `aria-describedby="charCount"` on `#reasonForApplying` in `AdmissionForm.ts`; update `router/index.ts` so validation errors append `reasonForApplyingError` (`"charCount reasonForApplyingError"`), clearing restores `"charCount"` (preserving non-error tokens), and `#resetFormBtn` restores `"charCount"`.
  3. Test `#resetFormBtn` via mocked local `fetch` success response (zero live GAS `POST`s).
  4. Document screen-reader checks (or NVDA unavailability).
- **Acceptance:** `0` untagged Bangla nodes in EN mode across `17/17` routes; `#reasonForApplying` preserves `#charCount` association across initial/error/clear/reset states; mocked reset restores clean form state with `0` live `POST`s.

### Workstream 5E-2 — Content & Language Integrity *(Stage 5E-2, Owner Approval Required)*
- **Expected Files (Only After Explicit Owner Decision):** `src/pages/CollaborationPage.ts` (`A11Y-005`), `src/pages/HomePage.ts` / `src/components/global/StatusBadge.ts` (`A11Y-006`), and `src/state/store.ts` / `Header.ts` / `MobileNav.ts` (if untranslated-route gating is chosen).
- **Acceptance:** Only owner-approved text/behavior changes applied; `0` unauthorized copy edits; `34/34` bilingual checks pass.

### Workstream 5E-3 — SPA Routing Integrity *(Stage 5E-3, Owner Decision Required)*
- **Expected Files:** `src/router/index.ts` (and `src/pages/*` only if a dedicated page is authorized).
- **Options to Present to Owner:**
  - `/programs/admission-test`: Redirect/alias to `/programs/admission` (`renderAdmissionProgramPage`) vs. dedicated route vs. 404.
  - `/programs/final-sprint`: Dedicated section anchor `/programs#final-sprint`, dedicated page, or 404 (no `FinalSprintPage.ts` exists).
  - `/legal`: Dedicated legal index/combined view, redirect to `/privacy`, or 404 (since `/privacy` and `/terms` already exist).
- **Acceptance:** Every approved route resolves to its intended view with `0` accidental `HomePage` fallbacks, working browser back/forward, direct URL loads, and accurate titles/headings/`#routeAnnouncer`.

### Workstream 5E-4 — Accessibility & Performance Measurement *(Stage 5E-4, Medium Priority)*
- **Scope:** Propose safe non-destructive execution for `axe-core` / `lighthouse` / `pa11y` (only after approval if dependencies/temp installs are needed); run `17`-route automated a11y audit and local lab performance measurements (LCP, CLS, INP, FCP, TBT, JS/CSS/image payloads, noting `scifinity-logo.png` remains protected under `DEC-003`). Never invent CrUX/RUM data.

### Workstream 5E-5 — Final Regression & Closure *(Stage 5E-5)*
- **Scope:** `npm run build` (PASS), `qa-test.ts` (`116/116`), `85/85` responsive (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`), `34/34` bilingual checks, functional & C4/signature/dark-logo brand regression, followed by reports `32_` through `36_`.

---

## 4. Stage Execution Governance & Mandatory Controls

| Stage | Scope | Authorization Gate | Deliverable |
|---|---|---|---|
| **5E-0** | Inspect source, reconcile register, produce plan | **Current (Planning Only)** | `31_PHASE_5E_IMPLEMENTATION_PLAN.md` |
| **5E-1** | `lang="bn"` toggle, `#charCount` `aria-describedby`, mocked reset test | Separate written approval | `32_PHASE_5E_ACCESSIBILITY_REMEDIATION_REPORT.md` |
| **5E-2** | `A11Y-005`, `A11Y-006`, untranslated-route toggle policy | Individual owner decisions | Included in `32_` / `35_` |
| **5E-3** | `/programs/admission-test`, `/programs/final-sprint`, `/legal` | Owner route-intent decision | `33_PHASE_5E_ROUTING_INTEGRITY_REPORT.md` |
| **5E-4** | `axe-core` / Lighthouse / CWV lab baseline | Approval for tooling execution | `34_PHASE_5E_PERFORMANCE_ACCESSIBILITY_REPORT.md` |
| **5E-5** | Full regression & formal closure | After 5E-1..5E-4 completion | `35_` & `36_PHASE_5E_CLOSURE_RECORD.md` |

**Mandatory Controls Before/After Every Implementation Stage:** Verify `git status --short`, identify exact target files, record before/after SHA256 hashes, create timestamped scratch backups, confirm zero overlap with protected files, and run `npm run build`, `qa-test.ts`, and relevant browser checks.

---

## 5. Immediate Owner Decisions Requested Before Proceeding

1. **Authorize Stage 5E-1** (`Header.ts` `lang="bn"`, `AdmissionForm.ts`/`router/index.ts` `#charCount` `aria-describedby`, mocked `#resetFormBtn` test).
2. **Stage 5E-2 Decisions:** Approve exact Bangla text for `A11Y-005` (`/collaboration` `<h1>`), approve handling of `A11Y-006` (`[TRANSLATION_REQUIRED]`), and choose language-toggle policy on the `15` English-only routes.
3. **Stage 5E-3 Decisions:** Confirm intended behavior (alias/redirect, dedicated page, or 404) for `/programs/admission-test`, `/programs/final-sprint`, and `/legal`.
4. **Stage 5E-4 Decision:** Approve safe execution method for `axe-core` / Lighthouse / `pa11y` if automated CLI scanning is required.
