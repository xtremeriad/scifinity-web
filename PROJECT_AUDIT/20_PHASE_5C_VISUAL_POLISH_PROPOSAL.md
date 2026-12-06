# 20 — Phase 5C Visual Polish Proposal

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Status:** **Proposal Only (Revised) — Awaiting Owner Review and Separate Implementation Authorization**  
**Foundation:** SCIFINITY Design System V2.0 (`src/styles/tokens.css`, `src/styles/typography.css`, `src/styles/layout.css`, `src/styles/components.css`), `HomePage.ts` master benchmark, and Phase 5B closure (`19_PHASE_5B_IMPLEMENTATION_PLAN.md`).

---

## 1. Executive Assessment

With Phase 5B-1 and 5B-2 complete, all structural blockers (mobile drawer, mobile/desktop overflow, card clipping, `1280px`/`1440px`/`1221px` header collisions in EN and BN, SVG console error, and form error/counter bugs) are resolved.

The website now has a **clean, reliable structural foundation**. Phase 5C focuses strictly on **visual refinement and polish**—elevating typography rhythm, card/section cadence, imagery/signature presentation, and interaction states—while preserving 100% of SCIFINITY's Design System V2.0 identity, frozen English/Bangla copy, and owner-gated boundaries.

---

## 2. Current Visual Baseline

- **Desktop (`1440×900`, `1280×800`):** Crisp above-the-fold split hero on `/`, disciplined Navy/Teal/Purple/Gold card-top accents, clean single-row 11-link header (`>= 39px` EN / `>= 96px` BN clearance).
- **Tablet (`768×1024`) & Mobile (`390×844`, `360×800`):** Zero horizontal overflow, functional slide-over `#mobileDrawer`, `>= 44px` non-header touch targets.
- **Remaining Visual Polish Opportunities:**
  1. `founder-signature.png` displays an opaque white/tinted box against the hero gradient on `/founder` and `/why-scifinity` (`UXA-009A`).
  2. `scifinity-logo-web.webp` (`40×40` square) renders the tagline illegible in the header (`UXA-009B`); `scifinity-logo-dark-web.webp` is prepared but not yet integrated.
  3. Long-form pages (`/system`, `/connect`, `/collaboration`, `/why-scifinity`) have dense vertical card stacks that can benefit from tighter visual rhythm and clearer section transitions (CSS-only).
  4. Header `EN | বাংলা` pill buttons (`25.2px` height) and `.btn:focus-visible` / hover states can be refined for visual consistency without changing header breakpoints or nav order.

---

## 3. Design-System Compliance Review (V2.0 Preserved)

| Token / Rule | Preserved Specification | Phase 5C Compliance |
| :--- | :--- | :--- |
| **Palette** | Navy `#16366B`, Purple `#6C3FD1`, Teal `#087E8B`, Gold `#D69E2E`, Surfaces `#F7F8FC` / `#FFFFFF` / `#0D1B36` | **100% Preserved** — zero palette replacement |
| **Typography** | `Manrope` (`400–800`) + `Noto Sans Bengali` (`400–700`, `line-height: 1.7`) | **100% Preserved** |
| **3D Depth** | Elevation Levels `0–4` (`--shadow-lvl1` through `--shadow-lvl4`) | **100% Preserved** |
| **Content & Order** | Frozen EN/BN copy; `The Vault -> Collaboration -> SCIFINITY Connect -> Locations`; Adyanta independent | **100% Preserved** |

---

## 4. Page-by-Page Visual Recommendations (All 17 Routes)

*Note: Stage 5C-1 is **strictly CSS-only** (`src/styles/*.css` only; `.ts` page/component files are **inspected read-only**, never modified). Any change requiring `.ts`, template markup, HTML, or asset modifications belongs to Stage 5C-2 or a separately gated proposal.*

| Route | Existing Condition | Proposed Visual Improvement | Reason & Benefit | Files Inspected (Read-Only) | Files Modified (Stage 5C-1 CSS-Only vs. Gated) | Responsive (D / T / M) | Approval Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | Strong hero & 5-card strip; subtle vertical monotony in lower sections | Refine section padding/divider rhythm and `.flow-step-card` selected-state contrast | Strengthens scannability across 11 sections without altering order | `src/pages/HomePage.ts` | **Stage 5C-1:** `components.css`, `layout.css` | Balanced spacing D/T/M | Stage 5C-1 (CSS-only) |
| `/why-scifinity` | Long prose + `founder-signature.png` white box | Refine prose card spacing (**5C-1**); replace signature with transparent asset (**5C-2**) | Improves prose rhythm & removes box artifact | `src/pages/WhyScifinityPage.ts` | **Stage 5C-1:** `components.css` \| **Stage 5C-2 (Gated):** `WhyScifinityPage.ts`, `public/assets/*` | Clean 1-col T/M | 5C-1 CSS \| 5C-2 Asset Approval |
| `/system` | 14 mechanism cards in long 2-col stack (`6731px` at `1280px`) | Refine mechanism card spacing & diagram container framing | Reduces perceived density | `src/pages/SystemPage.ts` | **Stage 5C-1:** `components.css`, `layout.css` | 2-col D → 1-col T/M | Stage 5C-1 (CSS-only) |
| `/programs` | 4-col grid clean; badge wraps nicely | Align card height/flex stretch & badge spacing via CSS | Uniform card baselines across row | `src/pages/ProgramsPage.ts` | **Stage 5C-1:** `components.css` | 4-col D → 2-col T → 1-col M | Stage 5C-1 (CSS-only) |
| `/programs/ssc` | Clean curriculum cards; `[CURRENT CLASS SCHEDULE REQUIRED]` tag | Improve subject-card visual alignment & spacing (keep gated text intact) | Cleaner curriculum scannability | `src/pages/SscProgramPage.ts` | **Stage 5C-1:** `components.css` | 1-col M, 2-col D/T | Stage 5C-1 CSS (`DEC-001` gated) |
| `/programs/hsc` | Clean curriculum cards; `[CURRENT CLASS SCHEDULE REQUIRED]` tag | Improve subject-card visual alignment & spacing (keep gated text intact) | Cleaner curriculum scannability | `src/pages/HscProgramPage.ts` | **Stage 5C-1:** `components.css` | 1-col M, 2-col D/T | Stage 5C-1 CSS (`DEC-001` gated) |
| `/programs/admission` | Clean curriculum + `TenMinuteBridge`; `[PLANNED]` badge | Improve card/status-tag spacing (keep gated text intact) | Cleaner curriculum scannability | `src/pages/AdmissionProgramPage.ts` | **Stage 5C-1:** `components.css` | 1-col M, 2-col D/T | Stage 5C-1 CSS (`DEC-001` / `DEC-005` gated) |
| `/founder` | `founder-web.jpg` crisp; `founder-signature.png` shows opaque white box | Refine portrait frame shadow (**5C-1**); replace `founder-signature.png` (**5C-2**) | Eliminates distracting white rectangle | `src/pages/FounderPage.ts` | **Stage 5C-1:** `components.css` \| **Stage 5C-2 (Gated):** `FounderPage.ts`, `public/assets/*` | Clean 2-col D → 1-col T/M | 5C-1 CSS \| 5C-2 Asset Approval |
| `/success` | Ethical `COMING_SOON` framing + `[PLACEHOLDER]` tag | Refine Integrity Policy card elevation & whitespace (keep `COMING_SOON` copy) | Calmer, more authoritative presentation | `src/pages/SuccessPage.ts` | **Stage 5C-1:** `components.css` | Centered narrow D/T/M | Stage 5C-1 CSS (`DEC-005` gated) |
| `/golden-seat` | Distinct `.card-gold` hierarchy | Refine gold border/glow contrast and CTA alignment | Highlights scholarship without visual clutter | `src/pages/GoldenSeatPage.ts` | **Stage 5C-1:** `components.css` | Clean stacking T/M | Stage 5C-1 (CSS-only) |
| `/vault` | 6 filter buttons + 3-col grid | Refine active filter pill contrast & card metadata alignment via CSS | Clearer active filter state | `src/pages/VaultPage.ts` | **Stage 5C-1:** `components.css` | Wrap filters cleanly T/M | Stage 5C-1 (CSS-only) |
| `/collaboration` | Very tall (`8616px` T / `10527px` M); Adyanta QR & separation box | Tighten vertical section rhythm and Adyanta card framing (keep separation explicit) | Improves scanability on long page | `src/pages/CollaborationPage.ts` | **Stage 5C-1:** `components.css`, `layout.css` | 3-col D → 1-col T/M | Stage 5C-1 (CSS-only) |
| `/connect` | 7-stage cycle + 6-step loop + 9 measures | Refine step-card visual hierarchy and consultation card spacing | Reduces cognitive load on mobile | `src/pages/ConnectPage.ts` | **Stage 5C-1:** `components.css`, `layout.css` | Clean 1-col T/M | Stage 5C-1 CSS (Keep `"Teacher"` absent) |
| `/locations` | 4-col standards + dual campus cards | Align campus card header/schedule typography rhythm | Easier side-by-side comparison | `src/pages/LocationsPage.ts` | **Stage 5C-1:** `components.css` | 2-col D → 1-col T/M | Stage 5C-1 CSS (`DEC-001` gated) |
| `/admission` | Clean 5-stage + 7-field form | Refine stage-card spacing, form focus/error visual polish, checkbox alignment | Smoother applicant flow | `src/pages/AdmissionPage.ts`, `AdmissionForm.ts` | **Stage 5C-1:** `components.css` | 2-col D → 1-col T/M | Stage 5C-1 (CSS-only) |
| `/privacy` | `.container-prose` card; `[INSERT DATE]` | Refine prose heading spacing & list rhythm | Improved legal readability | `src/pages/PrivacyPage.ts` | **Stage 5C-1:** `components.css`, `typography.css` | Clean prose D/T/M | Stage 5C-1 CSS (`DEC-005` gated) |
| `/terms` | `.container-prose` card; `[INSERT DATE]` | Refine prose heading spacing & list rhythm | Improved legal readability | `src/pages/TermsPage.ts` | **Stage 5C-1:** `components.css`, `typography.css` | Clean prose D/T/M | Stage 5C-1 CSS (`DEC-005` gated) |

---

## 5. Component-Level Recommendations

1. **Header & Footer Consistency:**
   - *Header Logo (`UXA-009B`):* Swap `40×40` square logo for a horizontal wordmark/icon variant (**Requires New/Modified Asset + Owner Approval**).
   - *Footer Dark-Surface Logo (`scifinity-logo-dark-web.webp`):* Already approved and prepared in `public/assets/`, **not yet integrated**; optionally integrate into dark `.site-footer` identity block (**Requires Separate Owner Approval**).
   - *Header `EN | বাংলা` Pill:* Refine pill padding/focus ring visually without changing `>= 1221px` layout or `>= 24px` clearance (**CSS-only**).
2. **Cards, Buttons & Badges:** Standardize card internal spacing (`--space-6` desktop, `--space-5` mobile), hover elevation transitions (`--transition-normal`), and badge pill alignment (**CSS-only**).
3. **Interactive, Hover, Focus & Reduced-Motion States:**
   - Enhance `:focus-visible` contrast on dark sections (`.section-dark`, `.site-footer`) using light/gold outline (`#FFFFFF` or `--color-gold-light`) so keyboard focus is unmistakable on dark backgrounds (**CSS-only**).
   - Verify `.reveal-init` / `.reveal-visible` and `@media (prefers-reduced-motion: reduce)` transitions remain smooth and non-jarring (**CSS-only**).

---

## 6. Asset Requirements & Approval Gates

| Asset | Current Status | Phase 5C Action | Owner Approval Required? |
| :--- | :--- | :--- | :---: |
| `scifinity-logo.png` (`20.74 MB`) | Preserved master (`DEC-003`) | **Preserve untouched** | Yes (if ever deleted) |
| `scifinity-logo-dark-web.webp` (`106.1 KB`) | Approved & prepared, **not yet integrated** | Optional integration into dark footer/sections | **Yes (Separate Approval)** |
| Horizontal header wordmark (`UXA-009B`) | **Does not exist** | Proposed new/modified asset for crisp `40px` header | **Yes (Individual Approval)** |
| Transparent `founder-signature` (`UXA-009A`) | `founder-signature.png` has opaque box | Proposed transparent PNG/SVG replacement | **Yes (Individual Approval)** |

---

## 7. Prioritized Implementation Stages (Pending Authorization)

- **Stage 5C-1 (Strictly CSS-Only Visual Polish — `src/styles/*.css` Only):** No TypeScript, template markup, HTML, application logic, content, asset, or configuration changes permitted. Covers dark-section `:focus-visible` outlines, card/section spacing rhythm, badge/button alignment, `.flow-step-card` & `/vault` active-state polish, and prose typography rhythm.
- **Stage 5C-2 (Separately Gated Asset & Markup Integration):** Any change requiring `.ts`/template markup or asset updates — integrating separately approved `founder-signature` (`UXA-009A` in `FounderPage.ts`/`WhyScifinityPage.ts`), horizontal header wordmark (`UXA-009B` in `Header.ts`), and/or `scifinity-logo-dark-web.webp` (in `Footer.ts`).

---

## 8. Risks & Dependencies

- **Header Regression Risk:** Any header logo/wordmark swap could alter `1221px`/`1280px`/`1440px` clearance; must re-run full EN + BN 68-check header matrix after any header asset change.
- **Content-Freeze Risk:** Zero copy, schedule, legal date, or Bangla translation changes may be bundled into CSS polish.
- **Tooling Dependency:** `axe-core`, Lighthouse, and CWV (`ISS-011`) require external CLI availability.

---

## 9. Visual Acceptance Criteria

- **Regression & Header Clearances:**
  - **85 / 85** route × viewport checks (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`) pass with `0` horizontal overflow and `0` clipping.
  - **English header regression:** **68 / 68** checks (`17 routes × 4 desktop widths`: `1221px`, `1280px`, `1360px`, `1440px`) maintain `>= 24px` clearance (`39.31px–114.85px` baseline).
  - **Bangla header regression:** **68 / 68** checks (`17 routes × 4 desktop widths`: `1221px`, `1280px`, `1360px`, `1440px`) maintain `>= 24px` clearance (`96.72px–167.83px` baseline).
- **Build & QA:** `npm run build` and `116/116` `qa-test.ts` pass.
- **Contrast:** Text, badges, buttons, and placeholders remain clearly legible against light (`#FFFFFF`, `#F7F8FC`), tinted, and dark (`#0D1B36`, `#081020`) surfaces (automated `axe-core` contrast audit pending CLI availability).
- **Keyboard Focus Visibility (Light & Dark Surfaces):** `:focus-visible` outlines are unmistakably visible on both light surfaces (navy outline) and dark surfaces (`.section-dark`, `.site-footer` light/gold outline).
- **Hover-Independent Functionality:** All information, actions, and visual cues remain fully usable and understandable without hover (touch and keyboard-only parity).
- **Reduced-Motion Behaviour:** `@media (prefers-reduced-motion: reduce)` disables/reduces transitions and animations cleanly without hiding `.reveal-init` content or causing layout jumps.
- **Text Readability:** English (`Manrope`) and Bangla (`Noto Sans Bengali`, `line-height: 1.7`) maintain comfortable measure, clear heading hierarchy, and zero clipped or overlapping glyphs.
- **Stage 5C-2 Assets (Only If Separately Approved):** `founder-signature` renders without white box; header logo is legible at `40px`.

---

## 10. Owner Decisions Required

1. **Authorize Stage 5C-1 (CSS-only visual polish)** separately from asset changes.
2. **Individual Asset Approvals:** Approve/provide transparent `founder-signature` (`UXA-009A`), horizontal header wordmark (`UXA-009B`), and integration of `scifinity-logo-dark-web.webp`.
3. **Unresolved Prior Gates (Still Separate):** `DEC-001` (schedule source/QA authorization), `DEC-002` (canonical domain), `DEC-003` (`20.74 MB` PNG), `DEC-005` (legal dates, Bangla translations), and `ISS-003` (controlled live GAS `POST`).

---

## 11. Explicit Exclusions

- Creating, editing, replacing, or deleting assets without separate individual approval.
- Rewriting, paraphrasing, or adding EN/BN copy; fabricating testimonials, scores, or outcomes.
- Altering schedules, legal dates, SEO/domain settings, or merging Adyanta into SCIFINITY.
- Merging remote Firebase/CMS `/admin*` branches (`DEC-006`) or modifying Git state / protected backup.
