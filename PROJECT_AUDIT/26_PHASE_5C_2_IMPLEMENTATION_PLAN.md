# SCIFINITY — Phase 5C-2 Implementation Plan (Revised)

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Status:** **PLANNING ONLY — No Implementation Authorization Granted**  
**Authoritative References:**
- `PROJECT_AUDIT/20_PHASE_5C_VISUAL_POLISH_PROPOSAL.md`
- `PROJECT_AUDIT/25_PHASE_5D_1_CLOSURE_RECORD.md`
- `PROJECT_AUDIT/26_PHASE_5C_2_IMPLEMENTATION_PLAN.md` (prior draft, superseded by this revision)

---

## 1. Revision History

| Version | Date | Summary of Changes |
|---|---|---|
| `1.0` | `2026-12-05` | Initial Phase 5C-2 implementation plan grouping asset & markup integration together. |
| `2.0` | `2026-12-05` | **Owner-Directed Revision:** Separated Phase 5C-2 into three independently gated packages (**Package A: `UXA-009A`**, **Package B: `UXA-009B`**, **Package C: Optional Footer Dark Logo**); added strict per-asset acceptance checklists; added runtime consumer & side-effect analysis for `src/content/placeholders.ts`; restricted supporting CSS changes to test-first minimal deltas; added SHA256-verified independent backup/rollback per package; expanded performance/visual acceptance & regression matrices; and codified 6 explicit owner approval gates. |

---

## 2. Preserved Objectives & Design Direction

Stage 5C-1 completed CSS-only visual polish (`src/styles/*.css`), and Phase 5D-1 completed code-only accessibility remediation (`116/116` QA, `85/85` responsive). Phase 5C-2 addresses **only** the separately gated asset and markup integrations while preserving 100% of SCIFINITY Design System V2.0:
- **Palette:** Navy `#16366B`, Purple `#6C3FD1`, Teal `#087E8B`, Gold `#D69E2E`, Surfaces `#F7F8FC` / `#FFFFFF` / `#0D1B36`.
- **Typography:** `Manrope` (`400–800`) + `Noto Sans Bengali` (`400–700`, `line-height: 1.7`).
- **Header & Navigation:** Option 1 (`>= 1221px` single-row 11-link desktop nav with `>= 24px` clearance; `<= 1220px` `#mobileDrawer`); exact existing labels and order (`The Vault -> Collaboration -> SCIFINITY Connect -> Locations`).
- **Brand & Content Integrity:** Master logo `public/assets/scifinity-logo.png` untouched; Adyanta independence preserved; zero content/translation edits.

---

## 3. Independently Controlled Work Packages

### Package A — `UXA-009A`: Founder Signature
- **Objective:** Replace the opaque white/tinted rectangular box around `founder-signature.png` on `/founder` and `/why-scifinity` with an owner-approved transparent signature asset.
- **Exact File & Asset Scope:**
  - `public/assets/<approved-founder-signature>.(png|svg)` *(new owner-approved file; never overwrite/delete pre-existing assets)*
  - `src/content/placeholders.ts` *(update `founder.signatureImagePath` only if filename changes; see Section 5)*
  - `src/pages/FounderPage.ts` *(verify existing `signatureUrl` rendering at lines `14`, `51`, `69`)*
  - `src/pages/WhyScifinityPage.ts` *(replace hardcoded `/assets/founder-signature.png` at line `39` with `SCIFINITY_OWNER_DATA.founder.signatureImagePath` or the approved path)*
  - **Supporting CSS:** None planned; allowed **only** if test-first verification proves existing inline sizing is technically insufficient (see Section 6).
- **Independence:** Must be implementable, testable, and rollable back completely independently of Packages B and C.

### Package B — `UXA-009B`: Horizontal Header Wordmark
- **Objective:** Replace the `40×40` square `scifinity-logo-web.webp` in the header and mobile drawer with an owner-approved horizontal SCIFINITY wordmark so branding and tagline remain legible at `40px` height.
- **Exact File & Asset Scope:**
  - `public/assets/<approved-header-wordmark>.(webp|png|svg)` *(new owner-approved file; does not exist yet)*
  - `src/content/placeholders.ts` *(update `assets.logoPath` only after verifying zero unintended consumers; see Section 5)*
  - `src/components/global/Header.ts` *(verify/update `<img class="brand-logo-img">` at line `29`)*
  - `src/components/global/MobileNav.ts` *(verify/update drawer logo `<img>` at line `28` for consistency)*
  - **Supporting CSS (`src/styles/components.css`):** None by default; `.brand-logo-img` (`max-width: 135px`) may be adjusted **only** if test-first verification shows clipping/compression (see Section 6).
- **Independence:** Must be implementable, testable, and rollable back completely independently of Package A (zero dependency on Package A) and Package C.

### Package C — Optional Footer Dark Logo
- **Objective:** Optionally integrate the already prepared `public/assets/scifinity-logo-dark-web.webp` (`106,132` bytes) into the dark `.site-footer` identity column.
- **Exact File & Asset Scope:**
  - `public/assets/scifinity-logo-dark-web.webp` *(already exists; no asset creation/modification)*
  - `src/components/global/Footer.ts` *(replace or pair `<div class="brand-symbol">S</div>` at line `24` using `SCIFINITY_OWNER_DATA.assets.logoDarkPath`)*
  - **Supporting CSS:** None planned; allowed **only** if technically necessary for alignment on `#0D1B36` / `#081020`.
- **Gate:** Entirely optional and separately gated. **Must NOT be implemented unless separately authorized.**

---

## 4. Asset Acceptance Checklists (Mandatory Pre-Integration Gate)

No asset may be integrated into `public/assets/` or `src/` without passing its checklist and receiving individual owner approval.

### A. Founder Signature (`Package A — UXA-009A`)
- [ ] Transparent background (alpha channel / SVG transparency; zero opaque white or tinted rectangular box).
- [ ] Format is **PNG** or **SVG**.
- [ ] Suitable horizontal aspect ratio and safe transparent margins (no clipped strokes).
- [ ] Renders clearly on both `/founder` (hero and story surfaces) and `/why-scifinity` (`.section-atmosphere-question` card).
- [ ] Exact filename, format, pixel/viewBox dimensions, byte size, and transparency verified and recorded.
- [ ] Confirmed exact owner-approved file.

### B. Horizontal Header Wordmark (`Package B — UXA-009B`)
- [ ] Owner-approved official SCIFINITY branding.
- [ ] Exact original brand colours and proportions preserved.
- [ ] Transparent background where appropriate for the header surface (`#FFFFFF` / translucent header) and `#mobileDrawer`.
- [ ] Suitable aspect ratio for a `40px`-high desktop header (`44px` in mobile drawer).
- [ ] Legible at rendered size on desktop (`1221px`, `1280px`, `1360px`, `1440px`) and mobile (`360px`, `390px`, `768px`).
- [ ] Exact filename, format, dimensions, byte size, and transparency verified and recorded.
- [ ] Confirmed exact owner-approved file.

### C. Footer Dark Logo (`Package C — Optional`)
- [ ] Existing `public/assets/scifinity-logo-dark-web.webp` (`106,132` bytes) confirmed suitable for dark `.site-footer` (`#0D1B36` / `#081020`) without distortion or contrast loss.

### D. Universal Asset Integrity Rules (All Packages)
1. Record exact **filename, format, dimensions, file size, and transparency** in the implementation report.
2. Verify the file is the **exact owner-approved file**.
3. **Prohibited:** Do not recreate, redraw, recolour, crop, compress, upscale, or otherwise alter approved brand artwork without separate owner approval.
4. **Prohibited:** Do not substitute an AI-generated or internet-sourced image for an owner-approved asset.

---

## 5. Asset-Reference Dependency Analysis (`src/content/placeholders.ts`)

`public/assets/scifinity-logo.png` (`20,738,057` bytes, `DEC-003`) has **zero** runtime consumers and **must remain completely untouched**.

| Property (`SCIFINITY_OWNER_DATA`) | Current Value | All Runtime Consumers (Verified) | Intended Change (If Package Approved) | Potential Side Effects & Safeguards |
|---|---|---|---|---|
| `assets.logoPath` (`placeholders.ts:251`) | `'/assets/scifinity-logo-web.webp'` | `src/components/global/Header.ts:12`, `src/components/global/MobileNav.ts:11` | **Package B only:** Point to approved horizontal wordmark path (or keep separate if `Header` and `MobileNav` ever diverge). | Updates both desktop header and mobile drawer simultaneously. Must verify header clearance (`>= 24px`) and mobile `360px` fit. Zero effect on `Footer.ts` or pages. |
| `assets.logoDarkPath` (`placeholders.ts:252`) | `'/assets/scifinity-logo-dark-web.webp'` | **None** (`0` consumers currently) | **Package C only:** Keep existing path; consume in `Footer.ts` if Package C is authorized. | None on existing routes until `Footer.ts` reads it. |
| `founder.signatureImagePath` (`placeholders.ts:197`) | `'/assets/founder-signature.png'` | `src/pages/FounderPage.ts:14` (used at lines `51`, `69`) | **Package A only:** Point to approved transparent signature asset. | Updates both signature placements on `/founder`. Also wire `WhyScifinityPage.ts:39` to read this same property so both pages stay synchronized. |
| `assets.founderSignaturePath` (`placeholders.ts:254`) | `'/assets/founder-signature.png'` | **None** (`0` consumers currently) | **Package A only:** Leave unchanged unless explicitly needed for registry parity; do not assume interchangeability with `founder.signatureImagePath`. | Zero runtime impact because no component reads `assets.founderSignaturePath`. |

---

## 6. Minimal Supporting CSS Policy

CSS modifications are **not** pre-authorized by inclusion in the proposed file list. For every package:
1. **Test-First Rule:** Integrate the approved asset with **zero CSS changes** first and inspect rendered output across target viewports.
2. **If CSS Adjustment Is Technically Necessary:**
   - **Package A:** `FounderPage.ts` (`height: 52px` / `46px`) and `WhyScifinityPage.ts` (`height: 38px`) already use inline `width: auto; object-fit: contain;`. Only add/adjust CSS if the transparent asset's intrinsic padding requires margin/max-width tuning.
   - **Package B:** `src/styles/components.css:348-354` defines `.brand-logo-img { height: 40px; width: auto; max-width: 135px; object-fit: contain; display: block; }`. Existing `max-width: 135px` may clip/shrink a wide horizontal wordmark at `40px` height; if so, document the exact aspect ratio and adjust **only** `.brand-logo-img { max-width: <exact-px>; }` (and `MobileNav.ts:28` inline `max-width` if needed) while verifying `>= 24px` nav clearance.
   - **Package C:** Adjust only footer brand image sizing in `.site-footer` if `Footer.ts` integration requires it.
3. **Prohibited:** Do not redesign the header, footer, page sections, typography, or navigation. Verify all Phase 5B-2 and Phase 5C-1 CSS rules remain intact.

---

## 7. Independent Backup & Rollback Procedures

### Pre-Implementation Backup (Per Package)
Before editing any file for an authorized package:
1. Create a timestamped backup directory under `<Artifact Directory Path>/scratch/pre-5c2-pkg<A|B|C>-<YYYYMMDD-HHMMSS>/` containing **only** the files authorized for that package.
2. Generate and record a **file manifest with SHA256 hashes** (`Get-FileHash -Algorithm SHA256`) for every backed-up file and any pre-existing asset in `public/assets/`.
3. **Never modify** `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web-BACKUP-CONTENT-FROZEN`, `pre-5d1-backup`, or backups of other packages.

### Independent Rollback Procedure (Per Package)
If any acceptance check fails:
1. Restore **only** the modified `.ts`/`.css` files from that package's timestamped backup.
2. Remove **only** newly introduced asset files belonging to that package from `public/assets/`. **Never** delete or overwrite pre-existing assets (`scifinity-logo.png`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`, `founder-signature.png`, etc.).
3. Verify restored SHA256 hashes match the pre-package manifest.
4. Re-run `npm run build`, `node --experimental-strip-types src/qa-test.ts`, and the relevant browser regression checks.
5. Record the rollback outcome in the package report. Rollback of Package A must not affect Package B or C, and vice versa.

---

## 8. Performance, Visual Acceptance Criteria & Regression Matrix

### A. Pre-Implementation Baseline (To Be Recorded Before Any Package Edit)
- Record current `dist/` JS/CSS bundle sizes (`npm run build`), `public/assets/` byte sizes, and current rendered dimensions of header logo (`40×40`) and founder signature (`52px` / `46px` / `38px` height).

### B. Per-Asset Verification Metrics (For Each New Asset Integrated)
- Original file size (bytes) and final file size (bytes — must be identical unless owner explicitly approved optimization; **no arbitrary compression targets**).
- Intrinsic image dimensions (`naturalWidth × naturalHeight`) and aspect ratio.
- Rendered dimensions (`width × height`) on desktop and mobile.
- Network request status (`HTTP 200`, zero 404s).
- Confirmation that the asset is **not** loaded unnecessarily on unrelated pages (note: `Header`/`Footer` logos load on all routes by design; founder signature must load **only** on `/founder` and `/why-scifinity`).

### C. Package-Specific Visual Criteria
- **Package A:** Transparent signature renders cleanly on `/founder` and `/why-scifinity` with zero opaque rectangular background, zero clipping/distortion, zero unexpected whitespace, and intact page layouts.
- **Package B:** Horizontal wordmark is legible at `40px` height (`44px` in `#mobileDrawer`), desktop (`1221px`–`1440px`) and mobile (`360px`–`768px`) header layouts remain intact, and zero overlap occurs with `.lang-toggle`, `Apply Now`, or `#mobileNavToggle`.
- **Package C (if authorized):** `scifinity-logo-dark-web.webp` renders crisply in `.site-footer` against `#0D1B36` / `#081020` with zero layout shift.

### D. Mandatory Regression Matrix (Required Before Package Acceptance)

| Check | Required Passing Threshold | Scope for Package Acceptance |
|---|---|---|
| Production Build (`npm run build`) | **PASS** (exit `0`) | Required for all packages |
| Automated QA (`qa-test.ts`) | **116 / 116 PASS** | Required for all packages |
| Responsive Matrix (`17 routes × 5 viewports`) | **85 / 85 PASS** (`0` overflow, `0` clipping, `0` console errors) | Required for all packages |
| English Header Matrix (`17 routes × 1221, 1280, 1360, 1440`) | **68 / 68 PASS** (`>= 24px` clearance) | Required for Package B (and C if footer/header layout touched) |
| Bangla Header Matrix (`17 routes × 1221, 1280, 1360, 1440`) | **68 / 68 PASS** (`>= 24px` clearance) | Required for Package B (and C if footer/header layout touched) |
| Heading Hierarchy (`17 routes`) | **17 / 17 PASS** (`1` `<h1>`, `0` skips) | Required for all packages |
| Bilingual Language Checks (`17 × 2`) | **34 / 34 PASS** (preserving Phase 5D-1 baseline) | Required for all packages |
| Affected Pages Visual Inspection | Clean render on `/founder` & `/why-scifinity` (Pkg A), header/drawer (Pkg B), footer (Pkg C) | Required per package |

---

## 9. Explicit Owner Approval Gates

1. **Package A** requires separate written implementation authorization **and** approval of the exact founder signature asset (`UXA-009A`).
2. **Package B** requires separate written implementation authorization **and** approval of the exact horizontal wordmark asset (`UXA-009B`).
3. **Package C** requires separate written authorization for `.site-footer` integration of `scifinity-logo-dark-web.webp`.
4. **Approval of one package does not authorize another.**
5. **Approval of an asset does not automatically authorize its integration.**
6. **Approval of this overall plan does not authorize implementation.**

---

## 10. Protected Boundaries & Outstanding Owner Decisions

### Protected Boundaries (Strictly Enforced)
- Frozen English and Bangla copy, existing translations, and owner-gated translation markers (`[TRANSLATION_REQUIRED]`).
- Adyanta's independent identity and `"Teacher"` exclusion on `/connect`.
- SCIFINITY master logo (`public/assets/scifinity-logo.png`) and original brand colours.
- Legal placeholders (`[INSERT DATE]`) and `COMING_SOON` / `[PLACEHOLDER]` / `[PLANNED]` markers.
- Existing navigation labels, 11-link order, and Header Option 1 breakpoints (`>= 1221px` / `<= 1220px`).
- Existing admission form validation rules and Google Apps Script integration.
- **Explicitly Excluded / Not Silently Resolved:** `A11Y-005` (Devanagari `स`/`ह` on `/collaboration` BN `<h1>`), `A11Y-006`, `DEC-001`–`DEC-006`, `ISS-003` (controlled live GAS `POST`), and the 3 SPA fallback routes (`/programs/admission-test`, `/programs/final-sprint`, `/legal`).

### Outstanding Owner Decisions
1. Written authorization + approved transparent asset for **Package A (`UXA-009A`)**.
2. Written authorization + approved horizontal wordmark asset for **Package B (`UXA-009B`)**.
3. Written authorization for optional **Package C (`scifinity-logo-dark-web.webp` in `Footer.ts`)**.
4. Separate resolution (outside Phase 5C-2) of `DEC-001`–`DEC-006`, `A11Y-005`, `A11Y-006`, `ISS-003`, and the 3 SPA fallback routes.
