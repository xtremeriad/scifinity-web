# 27 — UXA-009B: Code-Composed Header Wordmark Design Proposal

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Status:** **DESIGN PROPOSAL ONLY — NO WEBSITE IMPLEMENTATION AUTHORIZED**  
**Reference Plan:** `PROJECT_AUDIT/26_PHASE_5C_2_IMPLEMENTATION_PLAN.md` (Version 2.0)  
**Standalone Preview:** `PROJECT_AUDIT/design-preview/uxa-009b-header-wordmark-preview.html`

---

## 1. Design Rationale

Currently, `Header.ts` (`40×40` px) and `MobileNav.ts` (`44×44` px) render `public/assets/scifinity-logo-web.webp`, a `1:1` square stacked lockup (`SCIFINITY` + `"WHERE INGENUITY MEETS CURIOSITY."` + icon accents). At `40px` header height, the stacked composition shrinks the wordmark and renders the tagline illegible (`UXA-009B`). Because no horizontal vector or image lockup exists in the repository, the owner authorized design exploration of **Option 2: a code-composed typographic lockup** using only established SCIFINITY Design System V2.0 elements:
- **Typeface & Weight:** `Manrope`, `800` (ExtraBold)
- **Brand Colour:** Primary Navy `#16366B`
- **Footer Reference:** `.brand-symbol` (`36×36` px `#16366B` rounded `8px` badge with white `S`, `font-size: 19px`, `weight: 800`) and `.brand-text` (`21px`, `weight: 800`, `letter-spacing: 0.03em`)
- **Surfaces & Navigation Preserved:** Existing `72px` header (`rgba(255,255,255,0.94)`), `#mobileDrawer`, `EN | বাংলা` toggle, `Apply Now` / `ভর্তি আবেদন` CTA, and all `11` navigation links in exact approved order with `>= 24px` minimum desktop clearance.

---

## 2. Three Visual Alternatives

### Concept A — Wordmark Only
- **Typography:** `SCIFINITY` in `Manrope` `800`, `#16366B`, `font-size: 21px` (`19px` at `360px`), `letter-spacing: 0.03em`, `line-height: 1` (matches existing `.brand-text` scale).
- **Graphic Elements:** None.
- **Rendered Lockup Size:** `107.2 × 21.0 px` (`97.0 × 19.0 px` at `360px`).
- **Desktop Preview:** `PROJECT_AUDIT/design-preview/concept-a-desktop.png`
- **Mobile Preview:** `PROJECT_AUDIT/design-preview/concept-a-mobile.png`

### Concept B — Existing `S` Badge + Wordmark
- **Composition:** Reuses the exact footer `.brand-symbol` (`36×36` px `#16366B` square, `8px` radius, white `S` `800` `19px`, `box-shadow: 0 2px 6px rgba(22, 54, 107, 0.3)`) + `10px` gap + `SCIFINITY` (`Manrope` `800`, `21px`, `letter-spacing: 0.03em`, `#16366B`). At `360px`, scales to `32×32` badge + `7px` gap + `19px` wordmark.
- **Rendered Lockup Size:** `153.2 × 36.0 px` (`136.0 × 32.0 px` at `360px`); wordmark portion `107.2 × 21.0 px`.
- **Desktop Preview:** `PROJECT_AUDIT/design-preview/concept-b-desktop.png`
- **Mobile Preview:** `PROJECT_AUDIT/design-preview/concept-b-mobile.png`

### Concept C — Compact Wordmark
- **Typography:** `SCIFINITY` in `Manrope` `800`, `#16366B`, `font-size: 18px`, tighter `letter-spacing: -0.01em`, `line-height: 1`.
- **Graphic Elements:** None.
- **Rendered Lockup Size:** `85.4 × 18.0 px` across all desktop and mobile viewports.
- **Desktop Preview:** `PROJECT_AUDIT/design-preview/concept-c-desktop.png`
- **Mobile Preview:** `PROJECT_AUDIT/design-preview/concept-c-mobile.png`

---

## 3. Measured Dimensions, Navigation Clearance & Responsive Comparison

All measurements were captured directly from `PROJECT_AUDIT/design-preview/uxa-009b-header-wordmark-preview.html` in a headless Chromium browser at `1540×960` with `Manrope` and `Noto Sans Bengali` loaded, keeping existing Header Option 1 navigation CSS untouched (`<= 1360px`: `11.5px` links, `5px 4px` padding; `> 1360px`: `13px` links, `6px 7.5px` padding).

### A. English Navigation (EN)

| Concept | Viewport | Lockup W × H | Wordmark W × H | Nav Clearance (`min 24px`) / Mobile Gap | Overflow | Status |
|---|---|---|---|---|---|---|
| **Concept A** | `1221px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `19.27px` | `0px` | **FAIL** (`< 24px`) |
| **Concept A** | `1280px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `48.77px` | `0px` | **PASS** |
| **Concept A** | `1360px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `88.77px` | `0px` | **PASS** |
| **Concept A** | `1440px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `8.41px` | `0px` | **FAIL** (`< 24px`) |
| **Concept A** | `768px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `391.7px` gap | `0px` | **PASS** |
| **Concept A** | `390px` | `107.2 × 21.0 px` | `107.2 × 21.0 px` | `13.7px` gap | `0px` | **PASS** |
| **Concept A** | `360px` | `97.0 × 19.0 px` | `97.0 × 19.0 px` | `43.2px` gap | `0px` | **PASS** |
| **Concept B** | `1221px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `-13.45px` (overlap) | `0px` | **FAIL** (`< 24px`) |
| **Concept B** | `1280px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `25.77px` | `0px` | **PASS** |
| **Concept B** | `1360px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `65.77px` | `0px` | **PASS** |
| **Concept B** | `1440px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `-37.16px` (overlap) | `0px` | **FAIL** (`< 24px`) |
| **Concept B** | `768px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `345.7px` gap | `0px` | **PASS** |
| **Concept B** | `390px` | `153.2 × 36.0 px` | `107.2 × 21.0 px` | `8.0px` gap | `25px` | **FAIL** (Overflow) |
| **Concept B** | `360px` | `136.0 × 32.0 px` | `97.0 × 19.0 px` | `4.2px` gap | `0px` | **FAIL** (Crowded) |
| **Concept C** | `1221px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `30.16px` | `0px` | **PASS** |
| **Concept C** | `1280px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `59.66px` | `0px` | **PASS** |
| **Concept C** | `1360px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `99.66px` | `0px` | **PASS** |
| **Concept C** | `1440px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `19.31px` | `0px` | **FAIL** (`< 24px`) |
| **Concept C** | `768px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `413.5px` gap | `0px` | **PASS** |
| **Concept C** | `390px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `35.5px` gap | `0px` | **PASS** |
| **Concept C** | `360px` | `85.4 × 18.0 px` | `85.4 × 18.0 px` | `54.8px` gap | `0px` | **PASS** |

### B. Bangla Navigation (BN)

| Concept | Viewport | Nav Clearance (`min 24px`) / Mobile Gap | Overflow | Status |
|---|---|---|---|---|
| **Concept A** | `1221 / 1280 / 1360 / 1440px` | `80.39px` / `109.89px` / `149.89px` / `77.60px` | `0px` | **PASS** (`4/4`) |
| **Concept A** | `768 / 390 / 360px` | `388.6px` / `10.6px` / `40.4px` gap | `0px` | **PASS** (`3/3`) |
| **Concept B** | `1221 / 1280 / 1360 / 1440px` | `57.39px` / `86.89px` / `126.89px` / `54.60px` | `0px` | **PASS** (`4/4`) |
| **Concept B** | `768 / 390 / 360px` | `342.6px` / `8.0px` (`28px` overflow) / `4.0px` gap | `28px` at `390px` | **FAIL** at `390px` & `360px` |
| **Concept C** | `1221 / 1280 / 1360 / 1440px` | `91.29px` / `120.79px` / `160.79px` / `88.49px` | `0px` | **PASS** (`4/4`) |
| **Concept C** | `768 / 390 / 360px` | `410.4px` / `32.4px` / `52.0px` gap | `0px` | **PASS** (`3/3`) |

### C. `.brand-logo-img` CSS Reuse Assessment
- **Cannot be reused directly:** `.brand-logo-img` (`src/styles/components.css:348-354`) targets an `<img>` element (`height: 40px; max-width: 135px; object-fit: contain;`). A code-composed typographic lockup replaces the `<img>` in `Header.ts` and `MobileNav.ts` with a text element (`.brand-text` or dedicated `.brand-wordmark` class), requiring a small, scoped CSS rule (e.g., `.brand-wordmark { font-family: var(--font-sans); font-weight: 800; color: var(--color-navy); ... }`).

---

## 4. Evaluation & Recommendation

| Priority Criterion | Concept A (`21px` Wordmark) | Concept B (`S` Badge + Wordmark) | Concept C (`18px` Compact Wordmark) |
|---|---|---|---|
| **1. Brand identity consistency** | High — exact `.brand-text` colour & weight | Highest — mirrors footer `.brand-symbol` + `.brand-text` | High — exact Manrope 800 & `#16366B` |
| **2. Legibility at actual size** | Very clear (`21px`) | Very clear (`21px`) | Clear & crisp (`18px`) |
| **3. Desktop nav clearance (`>= 24px`)** | Fails EN `1221px` (`19.27px`) & `1440px` (`8.41px`) | Fails EN `1221px` (`-13.45px`) & `1440px` (`-37.16px`) | Passes `1221px` (`30.16px`), `1280px`, `1360px`, all BN; misses `1440px` EN by `4.69px` (`19.31px`) |
| **4. Mobile header fit (`360/390/768`)** | Passes (`13.7px` gap at `390px`) | **Fails** (`25–28px` overflow at `390px`, `4px` crowd at `360px`) | **Best** (`35.5px` gap at `390px`, `54.8px` at `360px`) |
| **5. Simplicity & maintainability** | High (text-only) | Moderate (badge + text + mobile scale) | **Highest** (single text span, uniform across viewports) |
| **6. Desktop ↔ Mobile drawer consistency** | High | Moderate (requires shrinking badge at `360px`) | **Highest** (identical `85.4 × 18.0 px` lockup everywhere) |

### Recommended Concept: **Concept C — Compact Wordmark (`18px`, `Manrope 800`, `#16366B`)**
**Rationale:**
- **Concept B** is disqualified as-is because its `153.2px` width causes desktop nav overlap at `1221px` and `1440px` (`-13.45px` / `-37.16px`) and overflows the `390px` mobile header (`25–28px` overflow, clipping `#mobileNavToggle`).
- **Concept A** passes mobile cleanly, but its `107.2px` width fails the `24px` desktop clearance rule at both `1221px` (`19.27px`) and `1440px` (`8.41px`).
- **Concept C** (`85.4 × 18.0 px`) is the **only** concept that passes `1221px` (`30.16px`), `1280px` (`59.66px`), `1360px` (`99.66px`), all BN viewports (`>= 88.49px`), and all mobile viewports (`768px`, `390px`, `360px`) with generous breathing room and identical desktop/drawer presentation.
- **One Remaining `1440px` Trade-Off (Reported Transparently):** At `1440px` EN, `.nav-link` expands from `11.5px` (`4px` horizontal padding) to `13px` (`7.5px` horizontal padding), leaving `19.31px` clearance (`4.69px` below `24px`). When/if Package B is authorized for implementation, the owner can choose either:
  1. Slightly tighter wordmark sizing (`17px` → `~80.5px` wide, yielding `~24.2px` clearance at `1440px` with zero nav CSS change), **or**
  2. Keeping `18px` and adjusting `> 1360px` `.nav-link` horizontal padding by `0.5px` (`7.5px → 7px`, recovering `+11px` clearance to `~30.3px`).

**No implementation is authorized by this proposal. Waiting for owner review and explicit authorization.**

---

## 5. Concept C Refinement: Final Visual Evaluation (C1 vs. C2 vs. C3)

Following the owner's selection of **Concept C — Compact Wordmark** for refinement, three variations were evaluated side by side in `PROJECT_AUDIT/design-preview/uxa-009b-header-wordmark-preview.html`:
- **Version C1 (Current Baseline):** `Manrope` `800`, `18px`, `letter-spacing: -0.01em`, `#16366B`, current navigation spacing (`> 1360px`: `.nav-link` `padding: 6px 7.5px`).
- **Version C2 (Smaller Wordmark):** `Manrope` `800`, `17px`, `letter-spacing: -0.01em`, `#16366B`, current navigation spacing unchanged.
- **Version C3 (Adjusted Nav Spacing `> 1360px` only):** `Manrope` `800`, `18px`, `letter-spacing: -0.01em`, `#16366B`, reducing `.nav-link` horizontal padding by `0.5px` (`7.5px → 7px`) **only** above `1360px` (`<= 1360px` untouched).

### A. Measured Results — English Mode (EN)

| Version | Viewport | Wordmark W × H | Desktop Clearance (`min 24px`) / Mobile Gap | Overflow | Status |
|---|---|---|---|---|---|
| **C1** | `1221px` | `85.4 × 18.0 px` | `30.16px` | `0px` | **PASS** |
| **C1** | `1280px` | `85.4 × 18.0 px` | `59.66px` | `0px` | **PASS** |
| **C1** | `1360px` | `85.4 × 18.0 px` | `99.66px` | `0px` | **PASS** |
| **C1** | `1440px` | `85.4 × 18.0 px` | `19.31px` | `0px` | **FAIL** (`< 24px`) |
| **C1** | `768px` / `390px` / `360px` | `85.4 × 18.0 px` | `413.5` / `35.5` / `54.8px` gap | `0px` | **PASS** |
| **C2** | `1221px` | `80.7 × 17.0 px` | `32.54px` | `0px` | **PASS** |
| **C2** | `1280px` | `80.7 × 17.0 px` | `62.04px` | `0px` | **PASS** |
| **C2** | `1360px` | `80.7 × 17.0 px` | `102.04px` | `0px` | **PASS** |
| **C2** | `1440px` | `80.7 × 17.0 px` | `21.69px` | `0px` | **FAIL** (`< 24px`) |
| **C2** | `768px` / `390px` / `360px` | `80.7 × 17.0 px` | `418.2` / `40.2` / `59.5px` gap | `0px` | **PASS** |
| **C3** | `1221px` | `85.4 × 18.0 px` | `30.16px` | `0px` | **PASS** |
| **C3** | `1280px` | `85.4 × 18.0 px` | `59.66px` | `0px` | **PASS** |
| **C3** | `1360px` | `85.4 × 18.0 px` | `99.66px` | `0px` | **PASS** |
| **C3** | `1440px` | `85.4 × 18.0 px` | `24.81px` | `0px` | **PASS** |
| **C3** | `768px` / `390px` / `360px` | `85.4 × 18.0 px` | `413.5` / `35.5` / `54.8px` gap | `0px` | **PASS** |

### B. Measured Results — Bangla Mode (BN)

| Version | Desktop Clearance (`1221` / `1280` / `1360` / `1440` px) | Mobile Gap (`768` / `390` / `360` px) | Overflow | Status |
|---|---|---|---|---|
| **C1** (`85.4 × 18.0 px`) | `91.29` / `120.79` / `160.79` / `88.49px` | `410.4` / `32.4` / `52.0px` | `0px` | **PASS** (`7/7`) |
| **C2** (`80.7 × 17.0 px`) | `93.66` / `123.16` / `163.16` / `90.86px` | `415.1` / `37.1` / `56.8px` | `0px` | **PASS** (`7/7`) |
| **C3** (`85.4 × 18.0 px`) | `91.29` / `120.79` / `160.79` / `93.99px` | `410.4` / `32.4` / `52.0px` | `0px` | **PASS** (`7/7`) |

### C. Screenshot Set (Separate from Original Concept A/B/C Set)
- **EN Desktop (`1221px`, `1440px`):** `c1-c2-c3-en-desktop-1221.png`, `c1-c2-c3-en-desktop-1440.png`
- **EN Mobile & Drawers (`390px`, `360px`):** `c1-c2-en-mobile-390.png`, `c3-en-mobile-390.png`, `c1-c2-en-mobile-360.png`, `c3-en-mobile-360.png`
- **BN Desktop (`1221px`, `1440px`):** `c1-c2-c3-bn-desktop-1221.png`, `c1-c2-c3-bn-desktop-1440.png`
- **BN Mobile & Drawers (`390px`, `360px`):** `c1-c2-bn-mobile-390.png`, `c3-bn-mobile-390.png`, `c1-c2-bn-mobile-360.png`, `c3-bn-mobile-360.png`

### D. Final Recommendation: **Version C3**
- **C1** fails EN `1440px` (`19.31px < 24px`).
- **C2** (`17px`) still fails EN `1440px` (`21.69px < 24px`) while reducing wordmark readability.
- **Version C3** is the **only** variation that passes **14 / 14** viewport × language checks (`>= 24px` at every desktop width including `24.81px` at `1440px` EN, `0px` mobile overflow, identical `85.4 × 18.0 px` wordmark across desktop and `#mobileDrawer`, zero changes at `<= 1360px`, and only a `0.5px` horizontal `.nav-link` padding adjustment above `1360px`).

**Waiting for explicit owner approval before implementing Package B.**

---

## 6. Final Design Refinement & Proposal Closure (`C3` vs. `C4`)

### A. Final Selection: **Version C4** (`18px Manrope 800`, `#16366B`, `6.75px` `.nav-link` Horizontal Padding Above `1360px`)
- **Wordmark Specification:** Text `"SCIFINITY"` in `Manrope` `800` (ExtraBold), `#16366B`, `font-size: 18px`, `letter-spacing: -0.01em`, `line-height: 1` (`85.4 × 18.0 px` rendered).
- **Navigation Padding Specification:** `.nav-link` `padding: 6px 6.75px` **only above `1360px`** (`min-width: 1361px`); `<= 1360px` (`5px 4px`, `11.5px` font) and `<= 1220px` mobile drawer rules remain 100% untouched.
- **Selection Rationale:** Both `C3` and `C4` pass `14/14` EN and BN checks, but `C3` clears `1440px` EN by only `0.81px` (`24.81px`), leaving almost no buffer against cross-browser font metric variance. `C4` increases `1440px` EN clearance to **`27.56px`** (`+3.56px` above the `24px` floor) with an imperceptible `0.25px` per-side link padding change and identical visual appearance and usability.

### B. Complete `C3` vs. `C4` Measured Results (EN & BN)

| Version | Mode | `1221px` | `1280px` | `1360px` | `1440px` | `768px` (Gap / Overflow) | `390px` (Gap / Overflow) | `360px` (Gap / Overflow) | Status |
|---|---|---|---|---|---|---|---|---|---|
| **C3** | **EN** | `30.16px` | `59.66px` | `99.66px` | `24.81px` | `413.5px` / `0px` | `35.5px` / `0px` | `54.8px` / `0px` | **PASS** (`7/7`) |
| **C3** | **BN** | `91.29px` | `120.79px` | `160.79px` | `93.99px` | `410.4px` / `0px` | `32.4px` / `0px` | `52.0px` / `0px` | **PASS** (`7/7`) |
| **C4** | **EN** | `30.16px` | `59.66px` | `99.66px` | **`27.56px`** | `413.5px` / `0px` | `35.5px` / `0px` | `54.8px` / `0px` | **PASS** (`7/7`) |
| **C4** | **BN** | `91.29px` | `120.79px` | `160.79px` | **`96.74px`** | `410.4px` / `0px` | `32.4px` / `0px` | `52.0px` / `0px` | **PASS** (`7/7`) |

### C. Final Screenshot Set (`C4`)
- EN Desktop (`1440px`, `1221px`): `final-c4-en-desktop-1440.png`, `final-c4-en-desktop-1221.png`
- EN Mobile & Drawers (`390px`, `360px`): `final-c4-en-mobile-390.png`, `final-c4-en-mobile-360.png`
- BN Desktop (`1440px`): `final-c4-bn-desktop-1440.png`
- BN Mobile & Drawers (`390px`, `360px`): `final-c4-bn-mobile-390.png`, `final-c4-bn-mobile-360.png`

### D. Final Acceptance Checklist
- [x] Desktop navigation clearance `>= 24px` at `1221px`, `1280px`, `1360px`, and `1440px` in both EN (`27.56–99.66px`) and BN (`91.29–160.79px`).
- [x] Zero horizontal overflow at `360px`, `390px`, `768px`, and all desktop widths (`0px` overflow).
- [x] All `11` navigation links visible in exact approved order (`0` hidden or reordered links).
- [x] Zero overlap with `EN | বাংলা` selector, `Apply Now` / `ভর্তি আবেদন`, or `#mobileNavToggle`.
- [x] Wordmark crisp and readable at `85.4 × 18.0 px` across desktop header, mobile header, and `#mobileDrawer`.
- [x] **Remaining Limitation:** Cross-browser font subpixel variance (e.g., Windows DirectWrite vs. macOS CoreText) should be verified in the live Vite bundle once Package B is authorized; no tagline is included in the header lockup.

### E. Final Implementation Specification (For Future Authorized Package B Task Only)
When Package B is explicitly authorized by the owner:
1. **`src/components/global/Header.ts`:** Replace `<img src="${logoUrl}" ... class="brand-logo-img" />` inside `<a href="/" class="brand-logo" data-route="/" aria-label="SCIFINITY Home">` with `<span class="brand-wordmark">SCIFINITY</span>`.
2. **`src/components/global/MobileNav.ts`:** Replace `<img src="${logoUrl}" ... />` inside `#mobileDrawer` `.brand-logo` with `<span class="brand-wordmark">SCIFINITY</span>`.
3. **`src/styles/components.css`:**
   - Add `.brand-wordmark { font-family: var(--font-sans); font-weight: 800; font-size: 18px; letter-spacing: -0.01em; line-height: 1; color: var(--color-navy); white-space: nowrap; }`.
   - Adjust `.nav-link` base rule (`> 1360px`) from `padding: 6px 7.5px;` to `padding: 6px 6.75px;` (leaving `@media (max-width: 1360px) and (min-width: 1221px)` and `@media (max-width: 1220px)` completely untouched).
4. **Untouched:** `Footer.ts`, `placeholders.ts`, all existing logo assets (`scifinity-logo.png`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`), navigation labels/order, language switching, and breakpoints.

**Proposal Status:** `UXA-009B` Design Proposal **COMPLETE**.  
**Implementation Status:** **Package B Implementation PENDING explicit owner authorization.**
