# 16 — UX/UI Audit Quality Review & Validation Report (Phase 3)

**Review Date:** `2026-12-05`  
**Scope:** Read-only quality review of Phase 2 reports (`12_`–`15_`), `11_UXUI_AUDIT_PLAN.md`, `06_ISSUE_AND_RISK_REGISTER.md`, and the 23 evidence screenshots in [uxui-audit-evidence](./uxui-audit-evidence/).  
**Policy:** No original audit reports, source code, dependencies, or Git state were modified.

---

## 1. Coverage Validation (17 Routes × 5 Viewports = 85 Combinations)

Comparing the approved plan ([11_UXUI_AUDIT_PLAN.md](./11_UXUI_AUDIT_PLAN.md)) against actual Phase 2 execution:

| Viewport | Planned | Browser Functionally Tested | Visually Inspected (Screenshots) | Keyboard Tested | Not Tested in Browser |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`1440×900` (Desktop Wide)** | 17 / 17 | **17 / 17** | **8 / 17** (`/`, `/system`, `/programs`, `/founder`, `/vault`, `/collaboration`, `/locations`, `/admission`) | **1 flow** (`/` → `/programs` via `Tab`/`Shift+Tab`/`Enter`) | 9 routes not screenshot-captured at `1440×900` |
| **`1280×800` (Desktop Compact)** | Spot-check (`/`, `/founder`) | **2 / 17** (`/`, `/founder`) | **1 / 17** (`/`) | **0 / 17** | 15 routes not tested at `1280×800` |
| **`768×1024` (Tablet)** | Archetype spot-checks | **6 / 17** (`/`, `/system`, `/programs`, `/vault`, `/locations`, `/admission`) | **2 / 17** (`/`, `/admission`) | **0 / 17** | 11 routes not tested at `768×1024` |
| **`390×844` (Mobile Standard)** | 17 / 17 | **17 / 17** | **7 / 17** (`/`, `/system`, `/programs`, `/founder`, `/vault`, `/locations`, `/admission`) | **1 flow** (`/` `#mobileNavToggle` via `Tab`/`Enter`/`Space`/`Escape`) | 10 routes not screenshot-captured at `390×844` |
| **`360×800` (Mobile Compact)** | Key routes | **8 / 17** (`/`, `/system`, `/programs`, `/founder`, `/vault`, `/locations`, `/admission`, `/privacy`) | **2 / 17** (`/`, `/admission`) | **0 / 17** | 9 routes not tested at `360×800` |

### How the 23 Screenshots Map to the 17 × 5 Matrix
- **20 unique route × viewport baseline captures** (8 at `1440×900`, 1 at `1280×800`, 2 at `768×1024`, 7 at `390×844`, 2 at `360×800`).
- **3 interactive/keyboard state captures**: `home-390x844-drawer-broken.png`, `admission-1440x900-validation-errors.png`, and `programs-1440x900-keyboard-focus.png`.
- **Coverage honesty note**: Out of 85 possible route×viewport cells, **50 cells** were browser-tested (DOM/overflow/console), **20 cells** (+ 3 state views) were visually inspected via screenshots, and **35 cells** were **not tested** in-browser (primarily non-spot-checked routes at `1280×800`, `768×1024`, and `360×800`). Source-code inspection of global components (`Header.ts`, `Footer.ts`) does not count as full per-route browser verification.

---

## 2. Finding-by-Finding Evidence Validation (`UXA-001` – `UXA-007`)

| ID | Claimed Defect | Evidence Check (Screenshots + Source) | Validation Verdict |
| :--- | :--- | :--- | :--- |
| **`UXA-001`** | Mobile drawer fails on click, `Enter`, `Space`, `Escape` | **Confirmed.** `store.ts:39` calls `this.notify()` → `Router.render()` replaces `#app` DOM before `router/index.ts:217` toggles `.open` on the stale `mobileDrawer` ref; `Header.ts:46` hardcodes `aria-expanded="false"`. *(Minor subagent telemetry discrepancy: subagent reported `#mobileDrawer` `innerHTML` length `0`, whereas `MobileNav.ts:24-54` renders content inside `#mobileDrawer`; however, `.open` never applies and `visibility: hidden` keeps it unreachable.)* | **Confirmed (Browser + Code)** |
| **`UXA-002`** | Mobile horizontal overflow (`437px`–`563px`) & clipped cards | **Partially Confirmed / Needs Refinement.** `programs-390x844-mobile-overflow.png` and `admission-390x844-mobile-overflow.png` visually prove card right-edge clipping. However, `/` passed at `360×800` (`345px`) yet failed at `390×844` (`437px`) in subagent runs — this anomaly and `/connect` (`547px`) lack dedicated screenshots and require re-verification of the exact overflowing element. | **Confirmed on `/programs` & `/admission`; Global `437px` vs `345px` Anomaly Needs Recheck** |
| **`UXA-003`** | `1280×800` header overlap (`Locations` vs `EN \| বাংলা`) | **Confirmed.** `home-1280x800-header-overlap.png` clearly shows `"ns"` of `"Locations"` clipped by the `"EN"` pill (`-15.73px` gap); `components.css:454-468` leaves `1221–1360px` overcrowded. | **Confirmed (Browser + Code)** |
| **`UXA-004`** | Developer jargon & placeholder tags in UI | **Confirmed, but conflated.** `admission-1440x900-validation-errors.png` proves `"Submission Endpoint: Connected to live production endpoint..."` on `/admission`. Placeholder tags (`[INSERT DATE]`, `[PLACEHOLDER]`, etc.) were observed in browser text checks and `placeholders.ts`, but belong to owner gates (`DEC-001`/`DEC-005`), not developer bugs. | **Confirmed (Split Required)** |
| **`UXA-005`** | Admission false-success & `#charCount` mismatch | **Confirmed, but conflated.** `admission-1440x900-validation-errors.png` proves `20 / 250 min` muted grey with no validation error (`ISS-010`). False-success (`ISS-002`) is a **Source-Code Observation** (`router/index.ts:390-406`), not browser-tested (live POST restricted). | **Confirmed (Split Required)** |
| **`UXA-006`** | Mixed EN/BN & `<html lang="bn">` mismatch | **Confirmed.** Browser-verified on `/` and `/why-scifinity`; `store.ts:19` sets `document.documentElement.lang = lang` globally even though 15/17 routes are EN-only (`DEC-005`). | **Confirmed (Browser + Code)** |
| **`UXA-007`** | Mobile touch targets `< 44px` | **Confirmed.** Subagent DOM measurements at `390×844` confirm `EN` (`25.2px`), `Apply Now` (`34.2px`), `.vault-filter-btn` (`34.2px`), footer links (`22.4px`), and checkboxes (`13×13px`) are `< 44px` (and checkboxes/inline links `< 24px` WCAG 2.2 AA). | **Confirmed (Browser DOM)** |

---

## 3. Severity Review (`uxui-audit` 0–4 Rubric)

- **`UXA-001` (4 🔴 vs. 3 🟡):** Under `uxui-audit/dimensions.md`, `4 🔴` is reserved for catastrophic blockers (broken/blank screen, data loss, illegible content), while `3 🟡` covers major usability/mobile navigation barriers. Because footer links and the header `Apply Now` button remain visible on mobile, `UXA-001` sits on the **3–4 boundary**. **Recommendation:** Keep `UXA-001` at **4 🔴** if mobile top-nav is treated as a primary task blocker (since 10/11 routes are unreachable from the header), or downgrade to **3 🟡** if footer navigation is treated as an available fallback. Either way, it remains **P0** in remediation priority.
- **Unrelated Defects Grouped Under One ID (Must Be Split):**
  1. **`UXA-004` → Split into `UXA-004A` & `UXA-004B`:**
     - `UXA-004A` (**3 🟡**): Developer API status box & `"API LIVE"` badge on `/admission` (`AdmissionForm.ts:18-21, 137-140`).
     - `UXA-004B` (**2 🟢 / Owner Gate**): Gated content placeholders (`[INSERT DATE]`, `[PLACEHOLDER]`, `[PLANNED]`, `[CURRENT CLASS SCHEDULE REQUIRED]`) governed by `DEC-001` & `DEC-005`.
  2. **`UXA-005` → Split into `UXA-005A` & `UXA-005B`:**
     - `UXA-005A` (`ISS-002`, **3 🟡**, Source-Code Observation): `Router` ignores `result.success === false`.
     - `UXA-005B` (`ISS-010`, **2 🟢**, Browser-Verified): `#charCount` displays `250 min` & turns green at `25` while `validation.ts` enforces `>= 15`.
  3. **`UXA-009` → Split into `UXA-009A` & `UXA-009B`:**
     - `UXA-009A` (**2 🟢**): `founder-signature.png` opaque white box on `/founder`.
     - `UXA-009B` (**1 🟢**): `40×40` header logo tagline illegible.
  4. **`UXA-011` → Reallocate:** Move English-only `adyantaNotice` (`Footer.ts:119`) into **`UXA-006`** (bilingual consistency); keep duplicate `/vault` footer links as **`UXA-011`** (**2 🟢**).
  5. **`UXA-012` → Split into `UXA-012` & `ISS-005`:** Keep 11-item header IA density as **`UXA-012`** (**2 🟢**); track batch schedule mismatch separately under **`ISS-005`** (`DEC-001`).
- **Cosmetic / Isolated Checks:** `UXA-013` (hidden empty `<img>`, **1 🟢**) and `UXA-008` (`/system` SVG `height="auto"`, **2 🟢**) are appropriately calibrated and not inflated.

---

## 4. Root-Cause Analysis

| Root Cause | Affected Findings | Scope | Relevant Source Files |
| :--- | :--- | :--- | :--- |
| **1. State-driven full `#app` re-render destroys DOM refs** | `UXA-001` (`ISS-001`) | **Global** (`<= 1220px`) | `store.ts:32–44`, `router/index.ts:149–151, 213–220`, `Header.ts:46`, `MobileNav.ts:24` |
| **2. Overcrowded 11-link header + `1220px` breakpoint** | `UXA-003` (`ISS-004`), `UXA-012` | **Global** (`1221–1360px`) | `site-config.ts:41–53`, `components.css:373–468` |
| **3. Unconstrained mobile widths / `white-space: nowrap`** | `UXA-002` | **Global + Route-specific** (`/programs`, `/connect`, `/admission`) | `Footer.ts:105–107`, `ProgramsPage.ts:82`, `components.css`, `layout.css` |
| **4. Unsynchronized form validation vs. UI copy & status boxes** | `UXA-004A`, `UXA-005A` (`ISS-002`), `UXA-005B` (`ISS-010`) | **Isolated** (`/admission`) | `AdmissionForm.ts:18–21, 129, 137–140`, `router/index.ts:329–331, 390–406`, `validation.ts` |
| **5. Partial `bn` rollout without route-level `lang` guard** | `UXA-006` (`ISS-009`), `Footer.ts:119` | **Global** (15/17 routes + Footer) | `store.ts:16–22`, `Footer.ts:119`, `HomePage.ts`, `bn/index.ts` |

---

## 5. Report Consistency Check (`12_`–`15_` & `06_`)

1. **Severity Scale Alignment:** `06_ISSUE_AND_RISK_REGISTER.md` uses `High / Medium / Low`, whereas `12_`–`15_` use `uxui-audit` `0–4` (`4 🔴`–`1 🟢`). Mapping is consistent, except `ISS-010` was `Low` in `06_` and absorbed into `3 🟡` `UXA-005` in `12_` (splitting `UXA-005A`/`UXA-005B` resolves this).
2. **Evidence Gaps:**
   - `/connect` `547px` overflow is documented in `12_` and `13_` from subagent DOM measurements, but has **no screenshot** in `uxui-audit-evidence/`.
   - `Home` `/` `437px` overflow at `390×844` vs. `345px` fit at `360×800` is reported in `13_` without explaining the discrepancy.
   - `UXA-013` (hidden `<img>` with `src=""`) has no confirmed source line yet.
3. **Consistent Cross-References:** `ISS-003` (GAS `403`), `ISS-006` (domain/sitemap), `ISS-007` (`20.74 MB` PNG), and `ISS-011` (Lighthouse/CWV) are consistently marked unverified/restricted across `12_`–`15_`.

---

## 6. Confirmed Findings vs. Findings Requiring Further Testing

### Confirmed Findings (Ready for Remediation Planning)
- `UXA-001` (`ISS-001`) — Broken mobile drawer & static `aria-expanded` / `aria-hidden`
- `UXA-002` (on `/programs` & `/admission`) — Mobile card right-edge clipping
- `UXA-003` (`ISS-004`) — `1280×800` header `"Locations"` overlap
- `UXA-004A` — Developer API status box & badge on `/admission`
- `UXA-005A` (`ISS-002`, code-confirmed) & `UXA-005B` (`ISS-010`, browser-confirmed)
- `UXA-006` (`ISS-009`) — Mixed EN/BN & `<html lang="bn">` mismatch
- `UXA-007` — Undersized mobile touch targets (`< 44px`)
- `UXA-008` — `/system` `<svg height="auto">` console error
- `UXA-009A` (`ISS-008`) — `founder-signature.png` white box; `UXA-009B` — `40×40` header logo

### Findings Requiring Further Testing
- **Global `437px` vs `345px` mobile overflow discrepancy** on `/` (`390×844` vs `360×800`) and **visual capture of `/connect` (`547px`)**.
- **Remaining untested cells**: 15 routes at `1280×800`, 11 routes at `768×1024`, 9 routes at `360×800`.
- **`UXA-013`**: Locate source of hidden empty `<img>` tag.
- **`ISS-003` & `ISS-011`**: Live GAS `POST` behavior, automated `axe-core` contrast/ARIA ratios, and Lighthouse CWV (`LCP`, `CLS`, `INP`).

---

## 7. Recommended Remediation Sequence

1. **Phase A — Critical Mobile & Navigation Unblockers:** Fix `UXA-001` (state-driven drawer + ARIA) → `UXA-002` (mobile overflow/card wrapping) → `UXA-003` + `UXA-012` (`1280px` header overlap / IA).
2. **Phase B — Form Integrity & Accessibility:** Fix `UXA-005A` (`success: false` handling), `UXA-005B` (`#charCount` alignment), `UXA-004A` (remove dev API box), `UXA-007` (touch targets), `UXA-008` (SVG `height`), and `UXA-010` (SPA focus management).
3. **Phase C — Visual Polish & Owner-Gated Items:** Resolve `UXA-009A/B` (transparent signature, header wordmark), `UXA-011` (`/vault` deep links), and apply owner decisions `DEC-001`–`DEC-005` (`UXA-004B`, `UXA-006`, `ISS-005`–`ISS-007`), followed by `ISS-003` & `ISS-011` verification.
