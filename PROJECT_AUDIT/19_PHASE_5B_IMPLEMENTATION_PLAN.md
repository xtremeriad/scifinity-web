# 19 — Phase 5B Implementation Plan (Functional Integrity & Responsive Layout)

**Date:** `2026-12-05`  
**Active Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Protected Backup (Untouched):** `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web-BACKUP-CONTENT-FROZEN`  
**Scope:** Technical repair plan for Workstreams A (Functional Integrity) & B (Responsive Layout & Accessibility), grounded in `18_SCIFINITY_REDESIGN_PROPOSAL.md` (Phase 5A closed; direction accepted for planning only).

---

## 1. Technical Repair Scope & Exact Files Involved

### A. Functional Integrity (7 Items)

| # | Issue / ID | Technical Repair Scope | Exact Files Involved |
| :-: | :--- | :--- | :--- |
| **1** | **Mobile Navigation Drawer** (`UXA-001` / `ISS-001`) | Render `.open` and `aria-hidden` directly from `store.isMobileNavOpen` in `MobileNav.ts`; bind `aria-expanded` and `aria-controls="mobileDrawer"` in `Header.ts`; avoid mutating stale DOM refs after `Router.render()`; handle `Enter`, `Space`, `Escape`, backdrop click, and focus move/return (`#mobileDrawerClose` ↔ `#mobileNavToggle`). | `src/state/store.ts`, `src/router/index.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts` |
| **2** | **Admission Form Failure Handling** (`UXA-005A` / `ISS-002`) | Check `if (!result.success)` in `Router` submit handler (`router/index.ts:390–406`). Never render `#formSuccessState` on failed submission; surface an inline error state inside `#admissionFormContainer` while preserving user inputs for retry. | `src/router/index.ts`, `src/components/functional/AdmissionForm.ts` |
| **3** | **Character Counter Alignment** (`UXA-005B` / `ISS-010`) | Align `#charCount` displayed minimum (`15 min`) and green threshold (`len >= 15`) with `validation.ts:291` (`reasonForApplying.length < 15`) without changing established validation rules or error keys. | `src/components/functional/AdmissionForm.ts` (`:129`), `src/router/index.ts` (`:329–331, :412`) |
| **4** | **Developer-Only API Info Removal** (`UXA-004A`) | Remove the developer-only `"API LIVE"` / `[SUBMISSION ENDPOINT PENDING]` status badge and `"Submission Endpoint: Connected to live production endpoint..."` notice box from applicant-facing UI (`AdmissionForm.ts:18–21, 137–140`). **Do not invent replacement marketing or applicant-facing copy.** | `src/components/functional/AdmissionForm.ts` |
| **5** | **SVG Height Attribute** (`UXA-008`) | Remove invalid SVG `height="auto"` attribute in `SemicircularClassroom.ts:23` and rely on CSS `style="height: auto; max-height: 200px;"` to eliminate console errors on `/system`. | `src/components/signature/SemicircularClassroom.ts` (`:23`) |
| **6** | **Vault Category Query Handling** (`UXA-011`) | Parse `?cat=` query parameter on `/vault` using verified `VAULT_CONTENT.categories` IDs (`all`, `study-tips`, `exam-tips`, `physics-tips`, `math-tricks`, `board-solutions`) mapped to `cat.name` (`src/content/en/vault.ts:16–23`), and wire matching `?cat=` links in `Footer.ts:74–78`. | `src/router/index.ts`, `src/pages/VaultPage.ts`, `src/components/global/Footer.ts` |
| **7** | **SPA Route Focus Management** (`UXA-010`) | On route transitions in `Router.render()`, focus `<main id="main-content" tabindex="-1">` (or page `<h1>`) and update a visually hidden `aria-live="polite"` route-announcement element for screen readers. | `src/router/index.ts`, `src/styles/reset.css` (`.sr-only` utility if needed) |

### B. Responsive Layout & Touch Targets (7 Items)

| # | Issue / ID | Technical Repair Scope | Exact Files Involved |
| :-: | :--- | :--- | :--- |
| **1** | **Desktop Nav Overlap at `1280px`** (`UXA-003` / `ISS-004`) | **Pending Owner Decision (Option 1 vs. Option 2):** Do **not** finalize Header IA grouping or breakpoint changes until the owner selects Option 1 (keep all 11 links visible down to `1221px` with tightened `1221–1360px` spacing) or Option 2 (group secondary links). | `src/styles/components.css` (`:373–468`), `src/components/global/Header.ts` (only if Option 2 approved) |
| **2** | **Header Behavior at `1221px` Breakpoint** | Ensure clean transition between `.nav-desktop` (`>= 1221px`) and `#mobileNavToggle` (`<= 1220px`) with zero overlap (`>= 24px` clearance) once the owner confirms Option 1 or Option 2. | `src/styles/components.css` (`:454–468`) |
| **3** | **Mobile Horizontal Overflow** (`UXA-002`) | Add `min-width: 0; max-width: 100%;` on `.grid > *` and `.card`; allow `.btn` text wrapping (`white-space: normal; text-align: center;`) and footer contact link wrapping below `640px`; reduce mobile `.card` padding from `var(--space-8)` to `var(--space-5)` (`24px`). | `src/styles/components.css`, `src/styles/layout.css`, `src/components/global/Footer.ts` (`:105–107`) |
| **4** | **`/programs` Card Clipping** (`UXA-002`) | Allow long program pill badges (`"Engineering (BUET/CKRUET) & University A-Unit Aspirants"`) to wrap (`white-space: normal; max-width: 100%;`) and use `minmax(0, 1fr)` / 2-col below `1320px` so the 4th card (`FINAL SPRINT Batch`) never clips at `1280×800`, `390×844`, or `360×800`. | `src/pages/ProgramsPage.ts` (`:82`), `src/styles/components.css`, `src/styles/layout.css` |
| **5** | **`/connect` Button & Grid Overflow** (`UXA-002`) | Ensure `.btn` wraps cleanly on mobile so `"💬 Request Appointment via WhatsApp: 01711-997941"` fits within `390px` and `360px` containers without stretching `.grid-2` tracks to `547px`. | `src/styles/components.css` (`:9–27`), `src/pages/ConnectPage.ts` |
| **6** | **`/collaboration` Email Button Overflow** (`UXA-002`) | Ensure `.btn` wrapping + `overflow-wrap: anywhere;` prevents `"✉️ Apply via Email: team.adyanta@gmail.com"` from overflowing `360×800`. | `src/styles/components.css` (`:9–27`), `src/pages/CollaborationPage.ts` |
| **7** | **Touch Targets `>= 44×44px`** (`UXA-007`) | Increase mobile interactive target sizes (`<= 640px`): `.btn`, `.btn-sm`, `.vault-filter-btn`, and `.lang-btn` hit areas to `>= 44px` height; checkboxes (`20×20px` inside `44px`-tall `<label>` rows); footer/inline action links `>= 44px` tap height on mobile. | `src/styles/components.css`, `src/components/functional/AdmissionForm.ts` |

### C. Content & Design Restrictions (Strictly Enforced)
- Preserve all existing English and Bangla website copy **exactly** (no paraphrasing, rewriting, shortening, or adding copy; no unapproved translations).
- Do not alter the approved homepage section order (`The Vault -> Collaboration intro -> SCIFINITY Connect intro -> Locations -> Footer`) or main nav order (`The Vault -> Collaboration -> SCIFINITY Connect -> Locations`).
- Do not change the SCIFINITY Design System V2.0 foundation (`tokens.css`), do not modify or create assets (`public/assets/*`), and do not touch `DEC-001` schedules, `DEC-002` SEO/domain files, `DEC-003` `scifinity-logo.png`, or `DEC-005` legal dates/Bangla gating in Phase 5B.

---

## 2. Dependencies & Unresolved Owner Decisions

1. **Header IA Decision (`UXA-003`):** Owner must choose **Option 1** vs. **Option 2** before modifying header CSS/markup.
2. **Explicit Phase 5B Authorization:** Required before editing any `.ts` or `.css` file.
3. **Separate Out-of-Scope Gates:** `DEC-001` (schedule source/QA updates), `DEC-002` (domain/SEO), `DEC-003` (`20.74 MB` PNG), `DEC-005` (legal dates, Bangla translations), new visual assets (`UXA-009A/B`), and live GAS `POST` (`ISS-003`) are **excluded** from Phase 5B unless separately authorized.

---

## 3. Testing & Acceptance Plan

- **Build & Automated QA:**
  - `npm run build` (`tsc && vite build`) passes with `0` errors.
  - Existing QA suite (`node --experimental-strip-types src/qa-test.ts`) passes **116 / 116** assertions.
- **Controlled Local Functional Tests (No Live GAS `POST`):**
  - **Local mocked admission failure test:** Simulate `submitAdmissionApplication()` returning `{ success: false }` locally (without external network requests) and verify `#formSuccessState` does **not** appear and an error state is shown.
  - Verify `#charCount` displays `15 min` and turns green at `>= 15`, matching `validation.ts`.
  - Verify `0` developer-only API strings (`"API LIVE"`, `"Submission Endpoint..."`) appear on `/admission`.
  - Verify `/vault?cat=physics-tips` (and other verified category IDs) pre-filters cards.
- **Mobile Drawer Mouse, Keyboard & A11y Tests:**
  - At `768×1024`, `390×844`, and `360×800`: test `#mobileNavToggle` via click, `Tab`, `Enter`, `Space`, and `Escape`; verify `aria-expanded`, `aria-hidden`, focus move to drawer, and focus return to toggle.
  - Verify SPA route navigation focus move + `aria-live` announcement.
- **Full 85-Cell Browser Matrix (`17 routes × 5 viewports`):**
  - Test all 17 routes at `1440×900`, `1280×800`, `768×1024`, `390×844`, and `360×800`.
  - Acceptance: `0` unintended horizontal overflow (`scrollWidth <= innerWidth`), `0` desktop header overlap at `1280×800`, `0` clipped cards on `/programs`, `/connect`, `/collaboration`, `/admission`, and `0` console errors (including `/system` SVG).
- **Pending External Tooling:** `axe-core`, Lighthouse, and Core Web Vitals (`LCP`, `CLS`, `INP`) remain **pending** if those CLIs are not installed.

---

## 4. Risks & Rollback Approach

- **Risks:**
  1. `Store.notify()` refactoring for `#mobileDrawer` could inadvertently break language-toggle re-renders if `Router` subscription semantics are altered; mitigate by keeping `Store` notification intact or reading `store.isMobileNavOpen` directly during `MobileNav.ts` / `Header.ts` render.
  2. Changing `.btn` or `.card` padding globally could affect desktop alignment; mitigate by scoping wrapping/padding adjustments to `@media (max-width: 640px)` (plus `min-width: 0` on grids).
  3. Any accidental copy or `qa-test.ts` invariant drift is immediately caught by `116/116` `qa-test.ts`.
- **Rollback Approach:** Before Phase 5B edits begin (once authorized), record a clean `git diff` patch of pre-5B unstaged baseline (`Items 1–3`) or use `git checkout -- <file>` per modified Phase 5B file to revert cleanly without touching `PROJECT_AUDIT/`, `PROJECT_HANDOVER.md`, or `scifinity-web-BACKUP-CONTENT-FROZEN`.

---

**Status: Phase 5B Closed (5B-1 & 5B-2 Completed and Verified).**

---

## 5. Phase 5B Closure Record (`2026-12-05`)

- **Phase 5B-1 (Functional Integrity & Non-Header Responsive Repairs):** Completed (`Header.ts`, `MobileNav.ts`, `router/index.ts`, `AdmissionForm.ts`, `SemicircularClassroom.ts`, `VaultPage.ts`, `Footer.ts`, `reset.css`, `layout.css`, `components.css`).
- **Phase 5B-2 (Header Option 1):** Completed in `src/styles/components.css` (11 desktop links preserved down to `1221px`, mobile drawer at `<= 1220px`).
- **Build & QA:** `npm run build` (`tsc && vite build`, `51` modules, `583ms`) **PASS**; `node --experimental-strip-types src/qa-test.ts` **116 / 116 PASS**.
- **Regression Verification:**
  - **85 route × viewport matrix** (`17 routes × 5 viewports`: `1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`) **PASS** (`0` unintended horizontal overflow, `0` card clipping, `0` console errors).
  - **English & Bangla Header Regression** (`1221px`, `1280px`, `1360px`, `1440px` × 17 routes = 68 checks each) **PASS** (`EN` clearance `39.31–114.85px`; `BN` clearance `96.72–167.83px`; `EN ↔ বাংলা` toggle & `1220px`/`390px` mobile drawer verified).
  - **Mocked Admission Failure:** Verified locally via Node mocked `fetch` (`500`) test (`success: false` → error state shown, inputs preserved, no success screen).
- **Remaining Limitations & Excluded Items:**
  - `axe-core`, Lighthouse, and Core Web Vitals (`LCP`, `CLS`, `INP`) remain **unperformed / pending** (tools not installed).
  - In-browser `page.route()` mock is unsupported in `webview_browser`.
  - Live Google Apps Script `POST` (`ISS-003`), `DEC-001`–`DEC-005` owner-gated items, and Phase 5C visual polish remain excluded/pending separate authorization.
