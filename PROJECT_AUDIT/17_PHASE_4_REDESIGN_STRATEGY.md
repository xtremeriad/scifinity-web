# 17 — Phase 4: Redesign Strategy & Validation Completion

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Target:** `http://localhost:4173` (`dist/` production bundle, read-only)  
**Evidence Directory:** [uxui-audit-evidence](./uxui-audit-evidence/) (**33 PNG screenshots**)  
**Status:** **85 / 85 Route × Viewport Combinations Validated** — Ready for Owner-Reviewable Redesign Proposal.

---

## 1. Executive Assessment

With Phase 4 browser validation complete, all **17 routes across all 5 viewports (85 / 85 combinations)** have been directly tested in a live browser without modifying source code or submitting external forms.

The SCIFINITY website possesses a **strong visual and brand foundation**: SCIFINITY Design System V2.0 (`tokens.css`) establishes a distinctive Navy/Teal/Purple/Gold identity, `Manrope` typography scales cleanly at `1440×900` and `768×1024`, interactive controls on desktop (`.flow-step-card`, `/vault` filters, `/admission` query pre-fill, `:focus-visible` outlines) work reliably, and ethical restraint (`/success` `COMING_SOON`, no fabricated stats) is preserved.

However, the site cannot ship in its current state due to **five systemic defects**:
1. **Unusable Mobile/Tablet Navigation (`UXA-001` / `ISS-001`)**: Clicking or pressing `Enter`/`Space` on `#mobileNavToggle` fails to open `#mobileDrawer` across all routes `<= 1220px`.
2. **Grid/Button Horizontal Overflow (`UXA-002`)**: Unwrapped `.btn` (`white-space: nowrap`) and long badge strings stretch CSS Grid tracks past the viewport on `/programs` (`1280×800`, `390×844`, `360×800`), `/connect` (`390×844`, `360×800`), `/collaboration` (`360×800`), and `/admission` (`390×844`, `360×800`).
3. **Compact Desktop Header Collision (`UXA-003` / `ISS-004`)**: At `1280×800`, `"Locations"` overlaps `"EN | বাংলা"` by `10.22–14.33px` on every route.
4. **Admission Form Integrity & Jargon Leaks (`UXA-004A`, `UXA-005A/B`)**: Developer-facing `"API LIVE"` and `"Submission Endpoint..."` copy appears in applicant UI; `Router` ignores `result.success === false` (`ISS-002`); and `#charCount` (`250 min` / green at `25`) contradicts `validation.ts` (`>= 15`, `ISS-010`).
5. **Bilingual & Touch-Target Gaps (`UXA-006`, `UXA-007`)**: `বাংলা` leaves 15/17 routes in English under `<html lang="bn">`; mobile buttons, toggles, checkboxes (`13×13px`), and footer links (`22.4px`) fall below `44px` touch targets.

---

## 2. Complete Validation Coverage (85 / 85 Combinations)

All 85 planned combinations (`17 routes × 5 viewports`) are now **Browser-Tested** (`P2` = Phase 2, `P4` = Phase 4, `📸` = Screenshot in `uxui-audit-evidence/`):

| Route | `1440×900` | `1280×800` | `768×1024` | `390×844` | `360×800` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `/` | P2 📸 | P2 📸 | P2 📸 | P2 📸 | P2 📸 |
| `/why-scifinity` | P2 | P4 | P4 | P2 | P4 |
| `/system` | P2 📸 | P4 | P2 | P2 📸 | P2 |
| `/programs` | P2 📸 | P4 📸 | P2 | P2 📸 | P2 |
| `/programs/ssc` | P2 | P4 | P4 | P2 | P4 📸 |
| `/programs/hsc` | P2 | P4 | P4 | P2 | P4 |
| `/programs/admission` | P2 | P4 | P4 | P2 | P4 |
| `/founder` | P2 📸 | P2 | P4 📸 | P2 📸 | P2 |
| `/success` | P2 | P4 | P4 | P2 | P4 |
| `/golden-seat` | P2 | P4 | P4 | P2 | P4 |
| `/vault` | P2 📸 | P4 | P2 | P2 📸 | P2 |
| `/collaboration` | P2 📸 | P4 | P4 | P2 | P4 |
| `/connect` | P2 | P4 | P4 📸 | P4 📸 | P4 📸 |
| `/locations` | P2 📸 | P4 | P2 | P2 📸 | P2 |
| `/admission` | P2 📸 | P4 📸 | P2 📸 | P2 📸 | P2 📸 |
| `/privacy` | P2 | P4 | P4 | P2 | P2 |
| `/terms` | P2 | P4 | P4 | P2 | P4 |

### Phase 4 Resolution of Open Questions
1. **`/` Overflow Discrepancy (`390×844` vs `360×800`)**: Re-tested in Phase 4 across all `581` DOM elements on `/` — **0 elements** overflowed (`maxRight = 375px` at `390×844`, `345px` at `360×800`). Earlier `437px` note was a measurement artifact.
2. **`/connect` Overflow (`547.42px`)**: Confirmed on both `390×844` and `360×800` ([connect-390x844-card-overflow.png](./uxui-audit-evidence/connect-390x844-card-overflow.png), [connect-360x800-card-overflow.png](./uxui-audit-evidence/connect-360x800-card-overflow.png)). Root cause: `.btn` (`white-space: nowrap`) on `"💬 Request Appointment via WhatsApp: 01711-997941"` forces `417.42px` + `130px` card padding = `547.42px` grid track.
3. **Hidden Empty `<img>` (`UXA-013`)**: Confirmed `#app.innerHTML` and `page.content()` contain only 3 `<img>` tags; the 4th `img[src=""]` resides inside an open shadow root on `#app > div:nth-child(2)` (browser/extension shadow DOM), **not** an application defect.

---

## 3. Consolidated Issue Register (Deduplicated)

| ID | Cross-Ref | Sev | Scope / Routes | Summary & Evidence | Verification Status |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`UXA-001`** | `ISS-001` | **4 🔴** | Global (`<= 1220px`) | `#mobileNavToggle` fails on click, `Enter`, `Space`, `Escape`; `#mobileDrawer` stays invisible; `aria-expanded` / `aria-hidden` static ([home-390x844-drawer-broken.png](./uxui-audit-evidence/home-390x844-drawer-broken.png)). | **Browser-Verified + Code** |
| **`UXA-002`** | — | **3 🟡** | `/programs` (`1280`, `390`, `360`), `/connect` (`390`, `360`), `/collaboration` (`360`), `/admission` (`390`, `360`) | `.btn` `white-space: nowrap` & long badges expand grid tracks past viewport (`1294.3px` on `/programs` at `1280px`; `563.4px` on `/connect`; `446px` on `/programs`; `463px` on `/admission`; `351.8px` on `/collaboration`). | **Browser-Verified + Code** |
| **`UXA-003`** | `ISS-004` | **3 🟡** | Global (`1280×800`, all 17 routes) | `"Locations"` overlaps `"EN \| বাংলা"` by `10.22–14.33px` ([programs-1280x800-header-overlap.png](./uxui-audit-evidence/programs-1280x800-header-overlap.png)). | **Browser-Verified + Code** |
| **`UXA-004A`** | — | **3 🟡** | `/admission` | Developer `"API LIVE"` badge & `"Submission Endpoint: Connected to live production endpoint..."` shown to applicants ([admission-1440x900-validation-errors.png](./uxui-audit-evidence/admission-1440x900-validation-errors.png)). | **Browser-Verified + Code** |
| **`UXA-004B`** | `DEC-001`, `DEC-005` | **2 🟢** | `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/vault`, `/success`, `/privacy`, `/terms` | Owner-gated placeholders (`[CURRENT CLASS SCHEDULE REQUIRED]`, `[PLANNED]`, `[PLACEHOLDER]`, `[INSERT DATE]`) visible in UI. | **Browser-Verified + Code** |
| **`UXA-005A`** | `ISS-002` | **3 🟡** | `/admission` | `Router` shows `#formSuccessState` even if `submitAdmissionApplication()` returns `success: false` (`router/index.ts:390–406`). | **Source-Code Observation** |
| **`UXA-005B`** | `ISS-010` | **2 🟢** | `/admission` | `#charCount` shows `20 / 250 min` (muted; green at `25`) while `validation.ts` accepts `>= 15`. | **Browser-Verified + Code** |
| **`UXA-006`** | `ISS-009` | **3 🟡** | Global (15/17 routes + Footer) | `বাংলা` toggle leaves 10+ `/` sections, `Footer.ts:119` (`adyantaNotice`), and 15/17 routes in English under `<html lang="bn">`. | **Browser-Verified + Code** |
| **`UXA-007`** | — | **3 🟡** | Global (`390×844`, `360×800`) | Interactive targets `< 44px`: header `EN` (`25.2px`), `Apply Now` (`34.2px`), `.vault-filter-btn` (`34.2px`), checkboxes (`13×13px`), footer links (`22.4px`). | **Browser-Verified** |
| **`UXA-008`** | — | **2 🟢** | `/system` | Console error: `<svg> attribute height: Expected length, "auto"` (`SemicircularClassroom.ts:23`). | **Browser-Verified + Code** |
| **`UXA-009A`** | `ISS-008` | **2 🟢** | `/founder`, `/why-scifinity` | `founder-signature.png` shows opaque white box on hero gradient ([founder-1440x900-desktop.png](./uxui-audit-evidence/founder-1440x900-desktop.png)). | **Browser-Verified** |
| **`UXA-009B`** | `ISS-008` | **1 🟢** | Global Header | `40×40` square header logo makes tagline illegible. | **Browser-Verified** |
| **`UXA-010`** | — | **2 🟢** | Global SPA | `Router.render()` replaces `#app.innerHTML` without moving focus or announcing route change. | **Source-Code Observation** |
| **`UXA-011`** | — | **2 🟢** | Global Footer | `Study Tips`, `Physics Tips`, `Math Tricks` all link to `/vault` without category filter params. | **Source-Code Observation** |
| **`UXA-012`** | — | **2 🟢** | Global Header | 11 top-level nav links create dense horizontal bar. | **Browser-Verified + Code** |
| **`ISS-005`** | `DEC-001` | **2 🟢** | `/`, `/programs/*`, `/locations`, `/admission` | `site-config.ts` `BATCHES` (`8:30–10:00`, `4:00–5:30`, `5:30–7:00`) conflicts with `LOCATIONS` (`8:45–10:15`, `3:30–5:00`, `5:15–6:45`). | **Source-Code Observation** |
| **`ISS-003`** | — | **3 🟡** | `/admission` (GAS) | Node QA `POST` returned HTTP `403`; live browser submission untested. | **Unverified Externally** |
| **`ISS-006`** | `DEC-002` | **2 🟢** | `robots.txt`, `sitemap.xml`, `seo.ts` | `scifinity.vercel.app` vs `scifinity.edu.bd` conflict; 4 routes missing from `sitemap.xml`. | **Source-Code Observation** |
| **`ISS-007`** | `DEC-003` | **2 🟢** | `public/assets/scifinity-logo.png` | Unused `20.74 MB` PNG copied to `dist/assets/`. | **Verified FS/Build** |
| **`ISS-011`** | — | **2 🟢** | Global | Automated `axe-core` contrast ratios, ARIA tree, and Lighthouse CWV (`LCP`, `CLS`, `INP`) unverified. | **Unverified (No CLI)** |

*(Note: `UXA-013` is closed as a browser shadow-DOM artifact, not an application bug.)*

---

## 4. Shared Architectural Root Causes

1. **Full-DOM Re-Render Breaking Stateful Controls (`UXA-001`, `UXA-010`)**: `store.notify()` triggers `Router.render()` (`#app.innerHTML = ...`), destroying DOM references during drawer toggles and wiping keyboard focus on navigation.
2. **Unwrapped Inline Elements Inside CSS Grid (`UXA-002`)**: `.btn` (`white-space: nowrap` in `components.css:23`) and long pill badges lack `min-width: 0` / wrapping rules, forcing CSS Grid tracks wider than `360px`/`390px`/`1280px` viewports.
3. **Header IA Density vs. Breakpoint (`UXA-003`, `UXA-012`)**: 11 nav items in a single flex row exceed `1280px` available width before the `1220px` mobile collapse triggers.
4. **Unsynchronized Form & Content State (`UXA-004A`, `UXA-005A/B`, `UXA-006`, `ISS-005`)**: `AdmissionForm.ts`, `router/index.ts`, `validation.ts`, and `site-config.ts` duplicate thresholds/schedules/language state without a single synchronized contract.

---

## 5. Three Implementation Workstreams

### Workstream A — Functional Integrity (Navigation, Routing, Forms, Language)
- Fix `store.ts` + `Router` + `MobileNav.ts` + `Header.ts` so `#mobileDrawer` renders `.open`, `aria-expanded`, and `aria-hidden` from state without stale DOM refs, and responds to click, `Enter`, `Space`, and `Escape`.
- Handle `result.success === false` in `Router` (`ISS-002`), unify `#charCount` with `validation.ts` (`ISS-010`), and remove developer `"API LIVE"` / `"Submission Endpoint..."` copy (`UXA-004A`).
- Add `?cat=` query support on `/vault` for footer deep links (`UXA-011`), fix `<svg height="auto">` in `SemicircularClassroom.ts:23` (`UXA-008`), and resolve `EN | বাংলা` gating/translation scope (`UXA-006`, `Footer.ts:119`).

### Workstream B — Responsive Design & Accessibility
- Allow `.btn` text wrapping on narrow viewports (`max-width: 640px`), add `min-width: 0` on `.grid > *` and `.card`, and allow long badges (e.g., `/programs`) to wrap cleanly (`UXA-002`).
- Resolve `1280×800` header collision (`UXA-003`) by adjusting the collapse breakpoint or grouping secondary nav links while preserving the required nav order (`The Vault -> Collaboration -> SCIFINITY Connect -> Locations`).
- Upgrade mobile touch targets (`>= 44×44px` for primary buttons/toggles, `>= 24×24px` minimum for checkboxes/links, `UXA-007`).
- Add SPA focus management + `aria-live="polite"` route announcement (`UXA-010`), then run `axe-core` and Lighthouse (`ISS-011`).

### Workstream C — Visual Redesign (Brand-Preserving Evolution per `DEC-004`)
- Preserve SCIFINITY's V2.0 Navy/Teal/Purple/Gold palette, `Manrope` / `Noto Sans Bengali` typography, and `HomePage.ts` card-accent benchmark.
- Improve header logo legibility (`UXA-009B`) with a clean horizontal wordmark/icon variant and replace `founder-signature.png` with a transparent alpha asset (`UXA-009A`).
- Refine spacing, card rhythm, and visual hierarchy on long-form pages (`/system`, `/connect`, `/collaboration`, `/locations`) without altering frozen copy, page order, or Adyanta separation.

---

## 6. Dependencies & Implementation Sequence

1. **Workstream A (Navigation & Form Safety)** must precede Workstream C so mobile navigation and form error handling are solid before visual polish.
2. **Workstream B (Overflow, Header Breakpoint, Touch Targets, A11y)** runs in lockstep with Workstream C's layout refinements so card/grid fixes are not duplicated.
3. **Owner-Gated Updates (`DEC-001`–`DEC-005`)** and **External GAS/Lighthouse Checks (`ISS-003`, `ISS-011`)** gate final production readiness.

---

## 7. Owner Decisions & External Dependencies

| Item | Status | Action Required |
| :--- | :--- | :--- |
| **`DEC-001`** | **Approved Values, Pending Implementation** | Authorize updating `site-config.ts`, `admission.ts`, and `qa-test.ts` to `Dawn 7:00–8:30`, `Zenith 8:45–10:15`, `Prime 3:30–5:00`, `Vesper 5:15–6:45`. |
| **`DEC-002`** | **Pending External Verification** | Confirm canonical domain (`scifinity.vercel.app` vs `scifinity.edu.bd`) before updating `robots.txt` / `sitemap.xml` (`ISS-006`). |
| **`DEC-003`** | **Deferred** | Authorize deleting unused `20.74 MB` `public/assets/scifinity-logo.png` (`ISS-007`) before production deploy. |
| **`DEC-004`** | **Approved Foundation** | Proceed with brand-preserving redesign proposal. |
| **`DEC-005`** | **Gated** | Provide legal `effectiveDate` for `/privacy` & `/terms`, and decide `EN \| বাংলা` visibility until full Bangla copy is approved. |
| **`ISS-003`** | **External** | Verify Google Apps Script Web App permissions (`403` in Node QA) and test live form POST when authorized. |

---

## 8. Design Principles (Content-Freeze & Brand-Safe)

- **Preserve Identity**: Evolve SCIFINITY Design System V2.0 (`tokens.css`); never replace the palette, typography, or `HomePage.ts` tone.
- **Zero Unapproved Copy Edits**: Preserve all frozen EN/BN strings, founder credentials, and `qa-test.ts` invariants (no `"Teacher"` on `/connect`, no Maps `iframe`s, preserve nav/homepage lower order, keep Adyanta independent).
- **Evidence-First Honesty**: Never fabricate testimonials, scores, or metrics (`COMING_SOON` remains intact).

---

## 9. Proposed Implementation Phases

1. **Phase 5A — Redesign Proposal & Visual Mockups (Owner Review)**: Present layout/header/mobile-card/form-UX design specs for owner approval.
2. **Phase 5B — Workstream A & B Fixes (Functional, Responsive, A11y)**: Fix mobile drawer, grid/button overflow, `1280px` header, form error/counter logic, touch targets, SVG attribute, SPA focus; verify with `npm run build`, `qa-test.ts`, and browser re-capture.
3. **Phase 5C — Workstream C Visual Polish & Owner-Gated Sync**: Apply approved visual refinements, asset cleanups (`DEC-003`, `UXA-009`), and authorized content/SEO updates (`DEC-001`, `DEC-002`, `DEC-005`).
4. **Phase 5D — Final Verification**: Live GAS `POST` test (`ISS-003`), `axe-core` + Lighthouse CWV audit (`ISS-011`), and full 85-cell regression check.

---

## 10. Acceptance Criteria

- **Functional (Workstream A):** `#mobileNavToggle` opens/closes `#mobileDrawer` via click, `Enter`, `Space`, and `Escape` with accurate `aria-expanded` / `aria-hidden`; `submitAdmissionApplication()` failure displays an actionable error state; `#charCount` matches `validation.ts`; zero developer API strings visible; `0` console errors across all 17 routes.
- **Responsive & A11y (Workstream B):** `0` horizontal overflow (`scrollWidth <= innerWidth`) and `0` clipped cards/buttons across all **85 / 85** route × viewport combinations; `0` header overlaps at `1280×800`; primary mobile targets `>= 44×44px` (inline/checkboxes `>= 24×24px`); focus moves/announces on SPA navigation; `npm run build` and `116/116` `qa-test.ts` assertions pass.
- **Visual & Brand (Workstream C):** `founder-signature` renders without white box; header logo is crisp at `40px`; all frozen copy, nav order, and Adyanta separation rules remain 100% intact.
