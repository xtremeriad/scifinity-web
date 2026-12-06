# 18 — SCIFINITY Website: Owner-Reviewable Redesign Proposal (Phase 5A)

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Status:** **Phase 5A Closed — Direction Accepted for Implementation Planning Only** (Zero code, assets, or content modified)  
**Governance Note:** Phase 5A proposal review is complete and the redesign direction is accepted solely as the basis for detailed implementation planning (`19_PHASE_5B_IMPLEMENTATION_PLAN.md`). **No implementation authorization is granted.** Each implementation stage requires separate, explicit owner authorization. Owner-gated decisions remain **unresolved** unless explicitly confirmed; recommendations in this document are not owner decisions, and no unapproved content, dates, translations, assets, or external service changes may be introduced.  
**Ground Truth:** `PROJECT_AUDIT/12_`–`17_`, `07_OWNER_DECISION_REGISTER.md`, `PROJECT_HANDOVER.md`, and SCIFINITY Design System V2.0 (`src/styles/tokens.css`).

---

## 1. Executive Design Direction

This proposal **evolves and hardens SCIFINITY Design System V2.0** rather than replacing it (`DEC-004`). Using `HomePage.ts` as the master visual benchmark, the redesign preserves SCIFINITY's modern educational-tech identity—Primary Navy (`#16366B`), Scientific Teal (`#087E8B`), Energetic Purple (`#6C3FD1`), Achievement Gold (`#D69E2E`), `Manrope` / `Noto Sans Bengali` typography, and moderate 3D card elevation—while eliminating every functional blocker, responsive overflow, accessibility barrier, and polish gap uncovered in the 85-cell browser audit.

---

## 2. Design Principles

1. **Brand Continuity (`DEC-004`):** Retain V2.0 tokens, atmospheric section rhythm, and signature STEM diagrams (`HeroVisual`, `LearningSystemFlow`, `TenMinuteBridge`, `SemicircularClassroom`, `DebuggingFlow`, `StudentDevelopmentPath`).
2. **Absolute Content Lock (`pre-design-content-frozen`):** Never rewrite, paraphrase, shorten, expand, reorder, or invent English or Bangla copy.
3. **Ethical & Domain Integrity:** Preserve `COMING_SOON` on `/success` (zero fabricated testimonials/metrics), keep Adyanta explicitly independent from SCIFINITY, keep `"Teacher"` absent on `/connect`, and include zero Google Maps `iframe`s.
4. **Mobile-First Structural Resilience:** Every grid, card, badge, and button must reflow cleanly down to `360×800` with `0px` horizontal overflow and `>= 44×44px` primary touch targets.
5. **Honest Error & State Feedback:** Never mask failed submissions (`ISS-002`) or display internal developer API jargon (`UXA-004A`) to students and guardians.

---

## 3. Proposed Design System Specification

### A. Colour-Role Definitions (Existing V2.0 Tokens Preserved)
| Role | Token(s) | Hex | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Primary Brand & CTA** | `--color-navy` / `--color-primary` | `#16366B` | Primary CTAs, active nav pills, `:focus-visible` outlines, primary card top-accents |
| **Scientific / Analytical** | `--color-teal` / `--color-accent` | `#087E8B` | Batch/system highlights, 10-Minute Bridge accents, analytical badges |
| **Dynamic / Pedagogy** | `--color-purple` | `#6C3FD1` | Founder pedagogy, HSC/debugging accents, eyebrow tags |
| **Achievement / Scholarship** | `--color-gold` | `#D69E2E` | `.card-gold`, `.btn-gold` (`#582C03` ink for contrast), Golden Seat & FINAL SPRINT accents |
| **Surfaces & Ink** | `--color-background`, `--color-surface`, `--color-ink` | `#F7F8FC`, `#FFFFFF`, `#172033` | Alternating section contrast; dark footer `#0D1B36` → `#081020` |
| **Semantic Feedback** | `--color-success`, `--color-error`, `--color-warning` | `#12B76A`, `#F04438`, `#F79009` | Form validation, status badges, error banners |

### B. Bilingual Typography Hierarchy (`typography.css`)
- **English (`--font-sans`):** `Manrope` (`400;500;600;700;800`), `font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11'`.
- **Bangla (`--font-bangla`):** `Noto Sans Bengali` (`400;500;600;700`), `line-height: 1.7` (`reset.css:34`) to prevent ascender/matra clipping.
- **Scale:** `.text-display` (`clamp(36px, 4.8vw, 60px)`), `.text-h1` (`clamp(32px, 4.2vw, 50px)`), `.text-h2` (`clamp(25px, 3.2vw, 36px)`), `.text-h3` (`clamp(20px, 2.2vw, 24px)`), `.text-lead` (`clamp(16.5px, 1.4vw, 18.5px)`), `.text-body` (`15.5px`), `.text-small` (`13.5px`).

### C. Component Specifications (Targeted Upgrades)
- **Buttons (`.btn`):** Retain 3D gradient + `inset` highlight. Add `@media (max-width: 640px)` rule: `white-space: normal; text-align: center; min-height: 44px;` so long WhatsApp/Email CTAs wrap cleanly without stretching grid tracks (`UXA-002`).
- **Cards (`.card`, `.card-elevated`, `.card-interactive`):** Add `min-width: 0; max-width: 100%;` and reduce mobile card padding from `var(--space-8)` (`64px`) to `var(--space-5)` (`24px`) below `640px` (`UXA-002`).
- **Badges / Pills:** Allow `white-space: normal; max-width: 100%;` on long badges (e.g., `/programs` Admission Test badge) so 4-column grids never clip at `1280×800` or `390×844`.
- **Touch Targets (Mobile `<= 640px`):** `.lang-btn` `min-height: 36px` inside a `44px`-tall `.lang-toggle` hit wrapper; `.btn-sm` / `.vault-filter-btn` `min-height: 44px`; checkboxes `20×20px` inside `44px`-tall `<label>` rows; footer links `padding: 10px 0` (`>= 44px` hit height).

### D. Asset Inventory & Approval Status (`public/assets/`)
- **Existing Approved & Active Assets (Preserve):** `scifinity-logo-web.webp` (`80.9 KB`), `founder-web.jpg` (`90.9 KB`), `scifinity-social-qr.png` (`80.2 KB`), `adyanta-social-qr.png` (`314.6 KB`), and `founder-signature.png` (`223.2 KB`).
- **Approved & Prepared, Not Yet Integrated:** `scifinity-logo-dark-web.webp` (`106.1 KB`) — prepared in `public/assets/`, **not currently used by any component**.
- **Preserved Master Asset (`DEC-003`):** `scifinity-logo.png` (`20.74 MB`) — must be preserved untouched pending explicit owner deletion authorization.
- **Proposed New or Modified Assets (Require Separate Individual Owner Approval):**
  1. Horizontal header wordmark/icon variant for the `40px` header slot (`UXA-009B`).
  2. Transparent-background `founder-signature` PNG/SVG (`UXA-009A`) to replace the opaque box on `/founder` and `/why-scifinity`.

---

## 4. Global Component Redesign

### A. Header & Navigation (`Header.ts` + `components.css`)
- **Problem:** 11 top-level links collide with `EN | বাংলা` at `1280×800` (`UXA-003`), and the `40×40` square logo makes its tagline illegible (`UXA-009B`).
- **Consistent Navigation Model (Desktop, Tablet & Mobile):**
  - **Desktop (`>= 1221px`, including `1280×800` and `1440×900`):** Horizontal `.nav-desktop` bar remains visible.
  - **Tablet & Mobile (`<= 1220px`, including `768×1024`, `390×844`, `360×800`):** `.nav-desktop` collapses to `#mobileNavToggle` + state-driven `#mobileDrawer`.
- **Proposal (Two Options — Owner Approval for IA Grouping or New Asset):**
  - *Option 1 (Recommended — Zero IA Change, Consistent with `1280×800` Wireframe):* Keep all 11 links in the exact required order (`Home` → `Why SCIFINITY` → `Our System` → `Programs` → `Founder & Mentor` → `Success & Stories` → `The Golden Seat` → `The Vault` → `Collaboration` → `SCIFINITY Connect` → `Locations`) visible down to `1221px`. Tighten `1221px–1360px` spacing/type (`.nav-link { font-size: 12px; padding: 5px 5.5px; }`, `.nav-desktop { gap: 2px; }`, `.header-actions { gap: 6px; }`) so `Locations` clears `EN | বাংলা` by `>= 24px` at `1280×800`. Replacing the `40×40` square logo with a horizontal wordmark/icon variant (`UXA-009B`) requires separate owner asset approval.
  - *Option 2 (Requires Owner IA Approval):* Group secondary links (`Success & Stories`, `The Golden Seat`, `Collaboration`, `SCIFINITY Connect`) under a clean dropdown while preserving `The Vault -> Collaboration -> SCIFINITY Connect -> Locations` sequence in the drawer and footer.

### B. State-Driven Mobile Drawer (`MobileNav.ts` + `store.ts` + `router/index.ts`)
- **Problem:** `store.toggleMobileNav()` triggers `Router.render()`, replacing `#app.innerHTML` before `.open` is applied to the stale DOM node (`UXA-001`).
- **Proposal:** Render `class="mobile-drawer ${store.isMobileNavOpen ? 'open' : ''}"` and `aria-hidden="${!store.isMobileNavOpen}"` directly from `store.isMobileNavOpen` in `MobileNav.ts`; bind `aria-expanded="${store.isMobileNavOpen}"` and `aria-controls="mobileDrawer"` on `#mobileNavToggle` in `Header.ts`. Move focus to `#mobileDrawerClose` on open and return focus to `#mobileNavToggle` on `Escape`/close.

### C. Footer (`Footer.ts`)
- **Problem:** Long contact links (`white-space: nowrap`) push mobile width; 3 Resources links point identically to `/vault` (`UXA-011`); `adyantaNotice` renders English-only even when `বাংলা` is active (`UXA-006`, while `translations.status` is `'LATER'`).
- **Proposal:** Allow wrapping on mobile contact links (`white-space: normal; overflow-wrap: anywhere;`), wire verified Vault category query params (`?cat=study-tips`, `?cat=physics-tips`, `?cat=math-tricks` from `src/content/en/vault.ts:16–23`) on `/vault` links, and increase footer link vertical tap padding on mobile. Bangla localization of `adyantaNotice` (and any other untranslated strings) is **pending owner approval (`DEC-005`)** — do not invent or expand Bangla copy.

---

## 5. Homepage Proposal & Annotated Wireframes

### Homepage Section Hierarchy (Unchanged Order per `qa-test.ts`)
1. **Hero (`1440×900` Split / `< 1024px` Stacked):** Eyebrow pill → `text-display` H1 → lead paragraph → primary/secondary CTAs → `HeroVisual` orbital graphic → 5-column highlight strip.
2. **Core Question & Beliefs** → **9-Step Learning Loop** (interactive `.flow-step-card`) → **10-Minute Bridge** → **Programs (4 cards)** → **Founder Spotlight (Dark Section)** → **Student Development Path** → **Golden Seat** → **The Vault intro** → **Collaboration intro** → **SCIFINITY Connect intro** → **Locations** → **Footer**.

### Annotated Layout Wireframes (Desktop / Tablet / Mobile)
```text
[DESKTOP 1440x900 / 1280x800]
+-------------------------------------------------------------------+
| [Logo]  Home  Why  System  Programs ... Locations  [EN|BN] [Apply]| <- >=24px gap at 1280px
+-------------------------------------------------------------------+
| [Eyebrow Pill]                                  +---------------+ |
| Where ingenuity meets curiosity. (H1)           |  HeroVisual   | |
| Lead copy...                                    | (Orbital SVG) | |
| [Apply for Admission ->] [Explore Our System]   +---------------+ |
| +---------+ +---------+ +---------+ +---------+ +---------+       |
| |EST.2014 | |SMALL    | |FOUNDER  | |CORE     | |NCTB     |       |
| +---------+ +---------+ +---------+ +---------+ +---------+       |
+-------------------------------------------------------------------+

[TABLET 768x1024]                     [MOBILE 390x844 & 360x800]
+-------------------------------+     +-----------------------------+
| [Logo]     [EN|BN] [Apply] [=]|     | [Logo]    [EN|BN][Apply][=] | <- 0px overflow
+-------------------------------+     +-----------------------------+
| Hero Copy (Left-aligned)      |     | Hero Copy                   |
| [Apply ->] [Explore System]   |     | [Apply for Admission ->]    | <- full-width >=44px
|       [ HeroVisual SVG ]      |     | [Explore Our System]        |
| +---------------------------+ |     |      [ HeroVisual SVG ]     |
| | Highlight Card 1 (705px)  | |     | +-------------------------+ |
| +---------------------------+ |     | | Highlight Card 1 (100%) | |
+-------------------------------+     | +-------------------------+ |
                                      +-----------------------------+
```

---

## 6. Page-by-Page Redesign Proposal (All 17 Routes)

*All frozen copy, founder credentials, batch rules, and `COMING_SOON` / `PLANNED` gates remain unchanged unless explicitly marked as requiring owner approval.*

1. **`/` (`HomePage.ts`)** — *Purpose:* Master landing hub. *Strengths:* Hero split, 5-card strip, dark Founder contrast. *Problems:* `1280px` header overlap (`UXA-003`), broken mobile drawer (`UXA-001`), mixed EN/BN (`UXA-006`). *Improvements:* Fix global header/drawer, resolve `EN | বাংলা` gating/translation (`DEC-005`), maintain 100% copy/order.
2. **`/why-scifinity` (`WhyScifinityPage.ts`)** — *Purpose:* Origin story (2014) & philosophy. *Strengths:* Clean prose measure. *Problems:* `UXA-001`, `UXA-003`, `UXA-006` (`<html lang="bn">`), `founder-signature.png` white box (`UXA-009A`). *Improvements:* Transparent signature asset, global header/drawer/lang sync.
3. **`/system` (`SystemPage.ts`)** — *Purpose:* 14 pedagogical mechanisms & diagrams. *Strengths:* Dotted hero + 2-col accent cards. *Problems:* `UXA-001`, `UXA-003`, `<svg height="auto">` console error (`UXA-008`). *Improvements:* Move `height: auto` to CSS on `SemicircularClassroom.ts:23`; keep 14-mechanism copy intact.
4. **`/programs` (`ProgramsPage.ts`)** — *Purpose:* Academic overview (SSC, HSC, Admission, FINAL SPRINT). *Strengths:* 4-col color-coded grid at `1440px`. *Problems:* 4th card clipped at `1280×800` (`1294.3px`) & all 4 cards clipped at `390×844` / `360×800` (`UXA-002`). *Improvements:* Wrap long pill badge `"Engineering (BUET/CKRUET) & University A-Unit Aspirants"`, switch 4-col grid to 2-col at `1280px` (or `minmax(0, 1fr)`), 1-col on mobile.
5. **`/programs/ssc` (`SscProgramPage.ts`)** — *Purpose:* Classes 9–10 SSC curriculum. *Strengths:* Clear 4-subject layout. *Problems:* `UXA-001`, `UXA-003`, `"[CURRENT CLASS SCHEDULE REQUIRED]"` placeholder (`UXA-004B`). *Improvements:* Global nav/header fixes; replace schedule placeholder once `DEC-001` implementation is authorized.
6. **`/programs/hsc` (`HscProgramPage.ts`)** — *Purpose:* Classes 11–12 HSC curriculum. *Strengths:* Clean 3-subject structure. *Problems:* Same as `/programs/ssc`. *Improvements:* Global nav/header fixes + `DEC-001` schedule sync when authorized.
7. **`/programs/admission` (`AdmissionProgramPage.ts`)** — *Purpose:* Engineering & A-Unit admission prep. *Strengths:* `TenMinuteBridge` integration. *Problems:* `UXA-001`, `UXA-003`, `"[PLANNED]"` badge (`UXA-004B`). *Improvements:* Global nav/header fixes; refine `[PLANNED]` badge styling (`DEC-005`).
8. **`/founder` (`FounderPage.ts`)** — *Purpose:* Founder profile (`RASHED-UZ-ZAMAN NOOR`). *Strengths:* Clean 2-col hero & portrait (`founder-web.jpg`). *Problems:* `founder-signature.png` white rectangular box (`UXA-009A`). *Improvements:* Replace signature with a transparent PNG/SVG (**requires owner asset approval**).
9. **`/success` (`SuccessPage.ts`)** — *Purpose:* Mastery philosophy & `COMING_SOON` outcomes. *Strengths:* Ethical restraint. *Problems:* `"[PLACEHOLDER]"` internal tag (`UXA-004B`). *Improvements:* Style ethical notice cleanly without raw `[PLACEHOLDER]` bracket tag (pending `DEC-005`).
10. **`/golden-seat` (`GoldenSeatPage.ts`)** — *Purpose:* 100% tuition support & peer nomination. *Strengths:* Distinct `.card-gold` hierarchy. *Problems:* `UXA-001`, `UXA-003`, mobile CTA heights `34.2px` (`UXA-007`). *Improvements:* Increase mobile CTA height to `>= 44px`.
11. **`/vault` (`VaultPage.ts`)** — *Purpose:* Free study/exam/physics/math tips. *Strengths:* Working category filters. *Problems:* Filter buttons `34.2px` tall on mobile (`UXA-007`), `"[PLANNED]"` badge (`UXA-004B`), no `?cat=` URL support (`UXA-011`). *Improvements:* `44px` filter buttons + `?cat=` query parsing using verified `VAULT_CONTENT.categories` IDs (`all`, `study-tips`, `exam-tips`, `physics-tips`, `math-tricks`, `board-solutions` mapped to `cat.name` in `VaultPage.ts`).
12. **`/collaboration` (`CollaborationPage.ts`)** — *Purpose:* Academic collaboration & independent Adyanta publishing. *Strengths:* Clear 3-col pathways + Adyanta notice. *Problems:* `team.adyanta@gmail.com` button overflows `360×800` (`351.8px`, `UXA-002`). *Improvements:* Wrap `.btn` text on mobile; keep Adyanta separation exact.
13. **`/connect` (`ConnectPage.ts`)** — *Purpose:* Private student/guardian consultation. *Strengths:* Clear 7-stage Support Cycle. *Problems:* WhatsApp CTA forces `547.4px` card width on `390×844` & `360×800` (`UXA-002`). *Improvements:* Mobile `.btn` wrapping + `24px` mobile card padding; keep `"Teacher"` absent and zero Maps `iframe`s.
14. **`/locations` (`LocationsPage.ts`)** — *Purpose:* Uttara & Patuatuli center details. *Strengths:* Clean 4-col standards grid. *Problems:* `UXA-001`, `UXA-003`, `BATCHES` vs `LOCATIONS` schedule discrepancy (`ISS-005`). *Improvements:* Global fixes + `DEC-001` schedule alignment when authorized.
15. **`/admission` (`AdmissionPage.ts`)** — *Purpose:* Cohort application & intake form. *Strengths:* Query pre-fill (`?prog=`, `?loc=`, `?type=`) works. *Problems:* Card overflow (`463px`, `UXA-002`), `"API LIVE"` / `"Submission Endpoint..."` jargon (`UXA-004A`), false-success on `success: false` (`UXA-005A`), `#charCount` mismatch (`UXA-005B`), `13×13px` checkboxes (`UXA-007`). *Improvements:* Fix card padding, remove developer-only API status box/badge (technical removal; any replacement applicant-facing copy requires owner approval under content-freeze), add real error banner, sync `#charCount` with `validation.ts`, enlarge checkbox tap targets.
16. **`/privacy` (`PrivacyPage.ts`)** — *Purpose:* Data privacy policy. *Strengths:* Clean `.container-prose`. *Problems:* `"[INSERT DATE]"` (`UXA-004B`), `18px` inline link targets (`UXA-007`). *Improvements:* Owner date input (`DEC-005`) + link tap padding.
17. **`/terms` (`TermsPage.ts`)** — *Purpose:* Terms & conduct expectations. *Strengths:* Clean `.container-prose`. *Problems:* `"[INSERT DATE]"` (`UXA-004B`), `18px` inline link targets (`UXA-007`). *Improvements:* Owner date input (`DEC-005`) + link tap padding.

---

## 7. Three Coordinated Workstreams

| Workstream | Problems Addressed | Proposed Solution | Affected Routes / Components | Dependencies | Priority | Owner Approval? |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| **A. Functional Integrity** | `UXA-001`, `UXA-004A`, `UXA-005A/B`, `UXA-006`, `UXA-008`, `UXA-011` | State-driven drawer + ARIA; real `success: false` error UI; sync `#charCount` & `validation.ts`; remove developer-only API box/badge (replacement copy requires owner approval); fix `<svg height>`; `?cat=` Vault routing (`study-tips`, `physics-tips`, `math-tricks`); `lang` sync | `store.ts`, `router/index.ts`, `Header.ts`, `MobileNav.ts`, `Footer.ts`, `AdmissionForm.ts`, `src/components/signature/SemicircularClassroom.ts`, `VaultPage.ts` | None for technical fixes; `DEC-005` for `EN\|বাংলা` gating/copy | **P0 / P1** | **Yes** (Stage 5B auth; plus `DEC-005` for copy/translation) |
| **B. Responsive & Accessibility** | `UXA-002`, `UXA-003`, `UXA-007`, `UXA-010`, `ISS-011` | `.btn` mobile wrap; `min-width: 0` on grids; mobile card padding `24px`; `1221–1360px` header spacing (`>= 24px` gap at `1280px`); `>= 44px` touch targets; SPA focus + `aria-live` | `components.css`, `layout.css`, `typography.css`, `router/index.ts` | Coordinated with Workstream A (`Header`/`MobileNav`) | **P1** | **Yes** (Stage 5B auth; Option 2 IA requires separate approval) |
| **C. Visual Redesign** | `UXA-009A/B`, `UXA-012`, `UXA-004B` polish | Proposed transparent `founder-signature` & horizontal header wordmark (new/modified assets); refined card/spacing rhythm preserving V2.0 tokens | `Header.ts`, `FounderPage.ts`, `WhyScifinityPage.ts`, `public/assets/*`, `components.css` | Follows A & B; `DEC-001`, `DEC-003`, `DEC-004` | **P2** | **Yes** (Stage 5C auth + asset & copy approvals) |

---

## 8. Responsive Strategy

- **`1440×900` (Wide Desktop):** Preserve `1280px` max container and 2–5 column grids.
- **`1280×800` (Compact Desktop):** Guarantee `>= 24px` clearance between `Locations` and `EN | বাংলা`; switch 4-column `/programs` grid to 2×2 below `1320px` (or `minmax(0, 1fr)` with wrapped badges).
- **`768×1024` (Tablet):** Collapse to functional `#mobileDrawer`; maintain 1-col/2-col card stacking.
- **`390×844` & `360×800` (Mobile):** Enforce `0px` horizontal overflow (`scrollWidth <= innerWidth`), `24px` card padding, wrapped `.btn` labels, and `>= 44px` touch targets.

---

## 9. Accessibility Strategy

1. **Keyboard & Drawer:** `Tab`/`Shift+Tab` reaches `#mobileNavToggle`; `Enter`/`Space` opens `#mobileDrawer` and moves focus inside; `Escape` closes and restores focus to `#mobileNavToggle`.
2. **ARIA & Landmarks:** Dynamic `aria-expanded` & `aria-controls="mobileDrawer"` on toggle; dynamic `aria-hidden` on drawer; `<html lang>` synchronized with actual rendered page language (`UXA-006`).
3. **SPA Focus Management:** Move focus to `<main tabindex="-1">` or `<h1>` on route change + `aria-live="polite"` announcement (`UXA-010`).
4. **Target Sizing & Automated Verification:** `>= 44×44px` primary mobile targets (`>= 24×24px` inline/checkboxes); run `axe-core` and Lighthouse after implementation (`ISS-011`).

---

## 10. Implementation Sequence & Dependencies

1. **Phase 5B — Workstream A & B Fixes (Requires Separate Owner Authorization):** Fix mobile drawer, grid/button overflow, `1221–1360px` header spacing, form error/counter logic, touch targets, `SemicircularClassroom.ts` SVG attribute, SPA focus; verify with `npm run build`, `qa-test.ts`, mocked/local error-path test, and 85-cell browser re-capture.
2. **Phase 5C — Workstream C Visual Polish & Owner-Gated Sync (Requires Separate Owner Authorization):** Apply approved visual refinements, approved new/modified assets (`UXA-009A/B`), and separately authorized content/SEO/schedule updates (`DEC-001`, `DEC-002`, `DEC-003`, `DEC-005`).
3. **Phase 5D — Automated A11y & Optional Controlled Integration Verification:** Run `axe-core` and Lighthouse CWV (`ISS-011`) locally. Live Google Apps Script `POST` verification (`ISS-003`) is a **separately authorized controlled integration test** and is **not** an unconditional requirement for ordinary local build and regression completion.

---

## 11. Acceptance Criteria

- `0` console errors and `0` horizontal overflow across all **85 / 85** route × viewport combinations.
- `#mobileNavToggle` and `#mobileDrawer` pass click + keyboard (`Tab`, `Enter`, `Space`, `Escape`) tests at `768×1024`, `390×844`, and `360×800`.
- `0` header overlaps at `1280×800`; `0` clipped cards on `/programs`, `/connect`, `/collaboration`, `/admission`.
- `AdmissionForm` handles `success: false` with a local/mocked error banner, aligns `#charCount` with `validation.ts`, and shows `0` developer API strings (any replacement applicant copy requires owner approval).
- `npm run build` and `src/qa-test.ts` (`116/116`) pass with all frozen copy and invariants intact (ordinary local build/regression does not require live GAS `POST`).
- **Visual & Brand (Workstream C):** Separately approved `founder-signature` and header wordmark assets render cleanly; all frozen copy, nav order, and Adyanta separation rules remain 100% intact.

---

## 12. Owner Decisions Required (All Unresolved Pending Explicit Confirmation)

*Note: Recommendations in this proposal (including Header Option 1) are not owner decisions. All items below remain unresolved until explicitly authorized:*

1. **Implementation Stage Authorizations:** Phase 5A closure does **not** authorize implementation; Stages 5B, 5C, 5D, and controlled GAS testing each require separate explicit owner authorization.
2. **Header IA Decision (`UXA-003` / `UXA-012`):** Option 1 (recommendation — keep all 11 links visible down to `1221px` with tightened `1221–1360px` spacing) vs. Option 2 (group secondary links). Remains **unresolved**.
3. **Individual New/Modified Visual Asset Approvals:** Separate individual approval for creating/replacing `founder-signature` (`UXA-009A`) and horizontal header wordmark (`UXA-009B`), plus any replacement applicant copy on `/admission` (`UXA-004A`).
4. **`DEC-001` (Separate Implementation Authorization):** Although the Version B schedule (`Dawn 7:00–8:30`, `Zenith 8:45–10:15`, `Prime 3:30–5:00`, `Vesper 5:15–6:45`) is approved, **updating `site-config.ts`, `admission.ts`, `placeholders.ts`, and `qa-test.ts` requires separate implementation authorization**.
5. **`DEC-002` & `DEC-003`:** Canonical domain (`scifinity.vercel.app` vs `scifinity.edu.bd`) remains subject to verification; original `20.74 MB` master logo (`scifinity-logo.png`) must be preserved unless deletion is explicitly authorized.
6. **`DEC-005`:** Legal `effectiveDate` for `/privacy` & `/terms` and Bangla translations (including `adyantaNotice` and untranslated routes) remain **pending owner approval**.
7. **`ISS-003` Controlled Integration Test:** Live Google Apps Script `POST` verification requires **separate authorization**.

---

## 13. Explicitly Excluded from This Proposal

- Rewriting, paraphrasing, shortening, or inventing English/Bangla copy.
- Fabricating student testimonials, scores, or outcomes on `/success`.
- Merging remote Firebase/CMS/Admin branches (`/admin*`, `DEC-006`).
- Merging Adyanta into SCIFINITY or adding Google Maps `iframe`s.
- Modifying the protected backup (`scifinity-web-BACKUP-CONTENT-FROZEN`) or Git history (`DEC-007`).
