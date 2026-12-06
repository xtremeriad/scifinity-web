# 12 — Comprehensive UX/UI Audit Report

**Audit Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Framework:** `uxui-audit` (13-Dimension Rubric, 0–4 Nielsen Severity Scale)  
**Target:** `http://localhost:4173` (Production `dist/` bundle via `vite preview`, zero modifications)  
**Scope:** 17 routes × 5 viewports (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`), interactive UI states, keyboard-only navigation, and `ISS-001`–`ISS-011` revalidation.  
**Evidence Directory:** [uxui-audit-evidence](./uxui-audit-evidence/) (23 captured screenshots).

---

## 1. Executive Summary

The SCIFINITY website has a **strong, cohesive visual foundation** on wide desktop (`1440×900`) and tablet (`768×1024`): clean typography (`Manrope`), disciplined Navy/Teal/Purple/Gold token semantics (`tokens.css` V2.0), zero horizontal overflow at `1440×900` and `768×1024`, and clear educational positioning.

However, the comprehensive audit identified **two catastrophic/major mobile & header usability blockers**, **pervasive mobile horizontal overflow (`437px`–`563px`)**, **exposed internal developer/placeholder strings in user-facing UI**, and **bilingual/form-validation inconsistencies**:

1. **Broken Mobile Navigation (`UXA-001` / `ISS-001`, Severity 4 🔴 — Browser-Verified):** On `390×844` and `360×800`, `#mobileNavToggle` fails on click, `Enter`, `Space`, and `Escape`; `#mobileDrawer` remains empty (`innerHTML` length `0`) and invisible, leaving mobile/keyboard users with no way to reach 10 of 11 navigation routes.
2. **Mobile Horizontal Overflow & Clipped Cards (`UXA-002`, Severity 3 🟡 — Browser-Verified):** All 17 routes at `390×844` and 7 of 8 tested routes at `360×800` overflow to `437px` (pushing `Apply Now` and `#mobileNavToggle` off-screen), with `/programs` cards (`446px`), `/admission` cards (`463px`), and `/connect` consultation card (`563px`) clipping past the viewport.
3. **Desktop Header Overlap at `1280×800` (`UXA-003` / `ISS-004`, Severity 3 🟡 — Browser-Verified):** `"Locations"` overlaps the `"EN | বাংলা"` toggle by `15.73px`, clipping `"ns"` and creating colliding hit targets.
4. **Developer Jargon & Placeholder Leaks (`UXA-004`, Severity 3 🟡 — Browser-Verified):** `/admission` displays `"API LIVE"` and `"Submission Endpoint: Connected to live production endpoint. Form inputs are strictly validated on client and prepared for webhook/API integration."`; `/programs/ssc` and `/programs/hsc` display `"[CURRENT CLASS SCHEDULE REQUIRED]"`; `/privacy` and `/terms` display `"[INSERT DATE]"`; `/success` displays `"[PLACEHOLDER]"`.
5. **Admission Form False-Success & Counter Mismatch (`UXA-005` / `ISS-002` & `ISS-010`, Severity 3 🟡 — Source-Code + Browser-Verified):** `Router` ignores `submitAdmissionApplication()`'s `success: false` return value (code observation), while `#charCount` displays `0 / 250 min` and turns green at `25` while `validation.ts` accepts `>= 15` (browser-verified: 20 chars triggered no error).

---

## 2. Summary Tables

### Severity Distribution (New & Revalidated UX/UI Findings)
| Severity | Count | Summary |
| :--- | :---: | :--- |
| **4 🔴 Catastrophic** | 1 | `UXA-001` (Broken mobile navigation drawer on click & keyboard) |
| **3 🟡 Major** | 6 | `UXA-002` (Mobile overflow/card clipping), `UXA-003` (`1280px` header overlap), `UXA-004` (Developer/placeholder text leaks), `UXA-005` (Form false-success + char counter mismatch), `UXA-006` (Partial Bangla translation with `<html lang="bn">`), `UXA-007` (Mobile touch targets `< 44px`) |
| **2 🟢 Minor** | 5 | `UXA-008` (`/system` SVG `height="auto"` console error), `UXA-009` (`founder-signature.png` box + `40×40` header logo), `UXA-010` (SPA route change focus management), `UXA-011` (Footer duplicate `/vault` links & English-only notice), `UXA-012` (11-item header IA density & historical batch timings) |
| **1 🟢 Cosmetic** | 1 | `UXA-013` (Hidden empty `<img>` element across routes) |
| **0 — Clean** | — | Desktop `1440×900` & Tablet `768×1024` layout integrity, `:focus-visible` outlines, `/vault` filters |

### 13-Dimension Assessment Summary
| # | Dimension | Status | Key Findings |
| :-: | :--- | :--- | :--- |
| 1 | **Usability (Nielsen 10)** | Issues | `UXA-001` (mobile nav unreachable), `UXA-005` (false success / counter mismatch) |
| 2 | **Accessibility (WCAG 2.2)** | Issues | `UXA-001` (`aria-expanded`/`aria-hidden` static), `UXA-007` (targets `< 44px`), `UXA-010` (SPA focus); contrast/ARIA tree deferred |
| 3 | **Visual Design** | Strong (Desktop) / Issues | Strong V2.0 tokens & hierarchy at `1440px`; `UXA-009` (`founder-signature.png` box, `40×40` logo) |
| 4 | **Content & Language** | Issues | `UXA-004` (API/placeholder leaks), `UXA-006` (EN/BN mix), `ISS-005` (schedule mismatch) |
| 5 | **State & Data Coverage** | Mixed | Validation errors & `/vault` filters work; `/success` `COMING_SOON` gated; failure state masked (`UXA-005`) |
| 6 | **Responsive & Cross-Viewport** | Major Issues | `UXA-002` (`437px`–`563px` mobile overflow), `UXA-003` (`1280px` header overlap); `1440px` & `768px` clean |
| 7 | **Information Architecture** | Minor Issues | `UXA-012` (11 top-level nav links), `UXA-011` (3 footer links pointing identically to `/vault`) |
| 8 | **Interaction Design** | Mixed | `.flow-step-card`, `/vault` filters, `:focus-visible` work; `UXA-001` drawer & `UXA-007` touch targets fail |
| 9 | **User Journey / Flow** | Issues | `/programs/*` → `/admission?prog=` pre-fill works; mobile users cannot navigate beyond `/` (`UXA-001`) |
| 10 | **Cognitive Load & Onboarding** | Clean / Minor | Clean section chunking; 11-link header & dense `/system` 14-mechanism list add mild load |
| 11 | **Trust & Credibility** | Issues | Ethical `COMING_SOON` avoids fake stats, but `UXA-004` (`API LIVE`, `[INSERT DATE]`, `[PLACEHOLDER]`) hurts polish |
| 12 | **Error Prevention & Recovery** | Issues | Client validation catches empty fields, but `UXA-005` masks API failures & misleads on reason min length |
| 13 | **Performance Perception** | Unverified / Minor | Clean fast local render; `ISS-007` (`20.74 MB` unused PNG in `dist/`) & `ISS-011` (CWV unverified) |

---

## 3. ✅ Strengths (Preserve in Redesign)

1. **Cohesive Visual Identity (`1440×900`):** Crisp typography (`Manrope`), disciplined Navy/Teal/Purple/Gold accent borders, and clean above-the-fold composition on `/` ([home-1440x900-desktop.png](./uxui-audit-evidence/home-1440x900-desktop.png)).
2. **Keyboard Focus Visibility (`:focus-visible`):** High-contrast dark blue outline (`2px solid var(--color-primary)`, `3px` offset) verified on `Tab` / `Shift+Tab` ([programs-1440x900-keyboard-focus.png](./uxui-audit-evidence/programs-1440x900-keyboard-focus.png)).
3. **Tablet (`768×1024`) Grid Reflow:** Zero horizontal overflow across all 6 tested tablet routes; multi-column grids stack cleanly ([home-768x1024-tablet.png](./uxui-audit-evidence/home-768x1024-tablet.png)).
4. **Interactive Controls on Desktop:** `.flow-step-card` selection, `/vault` category filtering (`6` → `2` cards), and `/admission?prog=ssc&loc=uttara` query pre-fill all function cleanly.
5. **Ethical Restraint (`DEC-005`):** `/success` avoids fabricated testimonials or inflated metrics.

---

## 4. Detailed Findings (0–4 Severity Schema)

### 🔴 [S4] UXA-001 (`ISS-001`) — Mobile Navigation Drawer Completely Non-Functional
- **Route & Viewport:** All 17 routes at `390×844` and `360×800` (and `768×1024` where `.nav-desktop` is hidden).
- **Reproduction Steps:** Open `/` at `390×844`. Click `#mobileNavToggle` (or focus via `Tab` and press `Enter`/`Space`). Press `Escape`.
- **Evidence:** [home-390x844-drawer-broken.png](./uxui-audit-evidence/home-390x844-drawer-broken.png). `#mobileDrawer` remained `isVisible()=false`, `class=""`, `innerHTML` length `0`, `aria-hidden=""`; `#mobileNavToggle` remained `aria-expanded="false"`, `aria-controls=null`.
- **Severity:** **4 🔴 (Catastrophic)** — Verified via S4 refutation pass: JS execution confirmed working on same page via `বাংলা` toggle; drawer failure is persistent across click and keyboard, blocking 10 of 11 nav routes on mobile/tablet.
- **Verification Status:** **Browser-Verified** (click, `Enter`, `Space`, `Escape`) + **Source-Code Observation**.
- **Source Reference:** [src/router/index.ts:209–220](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/router/index.ts#L209-L220), [src/state/store.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/state/store.ts), [src/components/global/Header.ts:46](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/Header.ts#L46), [src/components/global/MobileNav.ts:24](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/MobileNav.ts#L24).
- **Recommended Investigation Direction:** Investigate why `store.toggleMobileNav()` triggers `this.render()` (replacing `#app` DOM before `.open` is applied to the stale `mobileDrawer` reference) and why `#mobileDrawer` had empty `innerHTML` on mobile; also bind `aria-expanded` and `aria-hidden` dynamically.

### 🟡 [S3] UXA-002 — Mobile Horizontal Overflow (`437px`–`563px`) & Clipped Cards
- **Route & Viewport:** All 17 routes at `390×844`; 7 of 8 routes at `360×800` (`/system`, `/programs`, `/founder`, `/vault`, `/locations`, `/admission`, `/privacy`).
- **Reproduction Steps:** Load `/programs`, `/connect`, or `/admission` at `390×844` or `360×800` and inspect `scrollWidth` and right card edges.
- **Evidence:** [programs-390x844-mobile-overflow.png](./uxui-audit-evidence/programs-390x844-mobile-overflow.png), [admission-390x844-mobile-overflow.png](./uxui-audit-evidence/admission-390x844-mobile-overflow.png), [admission-360x800-compact-mobile.png](./uxui-audit-evidence/admission-360x800-compact-mobile.png). Base `#app`/`header`/`main`/`footer` expand to `437px`; `/programs` cards reach `446px` (long badge `"Engineering (BUET/CKRUET) & University A-Unit Aspirants"`); `/admission` cards reach `463px`; `/connect` consultation card reaches `563px`.
- **Severity:** **3 🟡 (Major)** — Pushes `Apply Now` and `#mobileNavToggle` off-screen and clips card borders/text.
- **Verification Status:** **Browser-Verified**.
- **Source Reference:** [src/styles/components.css](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/components.css), [src/styles/layout.css](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/layout.css), [src/components/global/Footer.ts:105–107](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/Footer.ts#L105-L107) (`white-space: nowrap` on long email/contact links).
- **Recommended Investigation Direction:** Audit grid children lacking `min-width: 0`, `white-space: nowrap` badges/links, and `.card` padding/max-width rules below `640px`.

### 🟡 [S3] UXA-003 (`ISS-004`) — Desktop Header Overlap at `1280×800`
- **Route & Viewport:** Global header at `1280×800` (observed on `/`).
- **Reproduction Steps:** Open `/` at `1280×800` and inspect the `"Locations"` nav link and `"EN | বাংলা"` toggle.
- **Evidence:** [home-1280x800-header-overlap.png](./uxui-audit-evidence/home-1280x800-header-overlap.png). `"Locations"` (`x=1008.08..1077.89`) overlaps `"EN | বাংলা"` (`x=1062.16`) by `15.73px`, clipping `"ns"`.
- **Severity:** **3 🟡 (Major)**.
- **Verification Status:** **Browser-Verified** + **Source-Code Observation**.
- **Source Reference:** [src/styles/components.css:454–468](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/components.css#L454-L468) (`@media (max-width: 1220px)` leaves `1221–1360px` overcrowded for 11 nav links).
- **Recommended Investigation Direction:** Adjust desktop nav breakpoint, condense top-level nav items (e.g., grouping secondary links), or tighten header spacing for `1221–1360px`.

### 🟡 [S3] UXA-004 — Exposed Developer Jargon & Placeholder Tags in User-Facing UI
- **Route & Viewport:** `/admission`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/vault`, `/success`, `/privacy`, `/terms` (all viewports).
- **Reproduction Steps:** Navigate to `/admission`, `/programs/ssc`, `/success`, `/terms`.
- **Evidence:** [admission-1440x900-validation-errors.png](./uxui-audit-evidence/admission-1440x900-validation-errors.png) shows `"Submission Endpoint: Connected to live production endpoint. Form inputs are strictly validated on client and prepared for webhook/API integration."` and `"API LIVE"` badge; `390×844` audit observed `"[CURRENT CLASS SCHEDULE REQUIRED]"` on `/programs/ssc` & `/programs/hsc`, `"[PLANNED]"` on `/programs/admission` & `/vault`, `"[PLACEHOLDER]"` on `/success`, and `"[INSERT DATE]"` on `/privacy` & `/terms`.
- **Severity:** **3 🟡 (Major)** — Erodes user trust and signals unfinished internal tooling.
- **Verification Status:** **Browser-Verified** + **Source-Code Observation**.
- **Source Reference:** [src/components/functional/AdmissionForm.ts:18–21,137–140](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/functional/AdmissionForm.ts#L18-L21), [src/content/placeholders.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/content/placeholders.ts).
- **Recommended Investigation Direction:** Remove developer-facing API status boxes/badges from applicant UI; resolve owner-gated placeholders (`DEC-001`, `DEC-005`) before public launch.

### 🟡 [S3] UXA-005 (`ISS-002`, `ISS-010`) — Admission Form False-Success Path & Character Counter Mismatch
- **Route & Viewport:** `/admission` (all viewports).
- **Reproduction Steps:** (1) Open `/admission?prog=ssc&loc=uttara`, type 20 chars into `#reasonForApplying`, click Submit. (2) Inspect `router/index.ts` submit handler.
- **Evidence:** [admission-1440x900-validation-errors.png](./uxui-audit-evidence/admission-1440x900-validation-errors.png). Counter shows `"20 / 250 min"` in muted grey, yet Submit triggers no error on `#reasonForApplying` (because `validation.ts` enforces `>= 15`, while `router/index.ts:330-331` displays `250 min` and turns green at `>= 25`). Additionally, `router/index.ts:390-406` renders `#formSuccessState` without checking `result.success`.
- **Severity:** **3 🟡 (Major)** — Risks silent application loss (`ISS-002`) and confusing validation feedback (`ISS-010`).
- **Verification Status:** **Browser-Verified** (counter + 20-char submit) + **Source-Code Observation** (false-success branch; live POST not executed per audit restriction).
- **Source Reference:** [src/router/index.ts:329–331,390–406](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/router/index.ts#L329-L331), [src/components/functional/AdmissionForm.ts:129](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/functional/AdmissionForm.ts#L129), [src/utils/validation.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/utils/validation.ts).
- **Recommended Investigation Direction:** Handle `result.success === false` with an actionable error banner/retry path; align `#charCount` label, color threshold, and `validation.ts` minimum length.

### 🟡 [S3] UXA-006 (`ISS-009`) — Mixed EN/BN Presentation & `<html lang="bn">` Mismatch
- **Route & Viewport:** `/` and `/why-scifinity` (and 14 other EN-only routes) when `বাংলা` is selected (`1440×900`).
- **Reproduction Steps:** Click `বাংলা` on `/`, scroll sections, then navigate to `/why-scifinity`.
- **Evidence:** Browser-verified: on `/`, header nav, hero, Core Question, 9-Step Loop, and 10-Min Bridge headings switched to Bangla, while Pillars, Programs, Founder, Development, Golden Seat, Vault, Collaboration, Connect, Locations, and Footer ecosystem notice remained English. Navigating to `/why-scifinity` kept `<html lang="bn">` while rendering 100% English page content.
- **Severity:** **3 🟡 (Major)** — Mixed-language UI on a single screen and incorrect `lang` attribute for screen readers.
- **Verification Status:** **Browser-Verified**.
- **Source Reference:** [src/pages/HomePage.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/pages/HomePage.ts), [src/content/bn/index.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/content/bn/index.ts), [src/components/global/Footer.ts:119](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/Footer.ts#L119).
- **Recommended Investigation Direction:** Per `DEC-005`, either gate/hide the `বাংলা` toggle on untranslated routes or complete Bangla translations and keep `<html lang>` synchronized with the actual rendered page language.

### 🟡 [S3] UXA-007 — Undersized Mobile Touch Targets (`< 44px`)
- **Route & Viewport:** All 17 routes at `390×844` and `360×800`.
- **Reproduction Steps:** Measure interactive element bounding boxes at `390×844`.
- **Evidence:** Browser-verified: on every route, header `EN` (`31.6×25.2px`), `বাংলা` (`46.5×25.2px`), `Apply Now` (`94.7×34.2px`), `.btn-sm` / `.vault-filter-btn` (`h=34.2px`), inline links (`h=18px`), checkboxes (`13×13px`), and 22–25 footer links (`h=22.4px`) fall below the `44px` mobile touch target recommendation (and `13×13px` checkboxes / `18px` links fall below WCAG 2.2 AA `24×24px`).
- **Severity:** **3 🟡 (Major)**.
- **Verification Status:** **Browser-Verified**.
- **Source Reference:** [src/styles/components.css](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/components.css), [src/components/functional/AdmissionForm.ts:63–74](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/functional/AdmissionForm.ts#L63-L74).
- **Recommended Investigation Direction:** Increase mobile button/toggle/checkbox hit areas to `>= 44×44px` (or `>= 24×24px` minimum for inline/dense controls with spacing).

### 🟢 [S2] UXA-008 — Console SVG Attribute Error on `/system`
- **Route & Viewport:** `/system` at `390×844` and `360×800`.
- **Reproduction Steps:** Navigate to `/system` and check browser console.
- **Evidence:** Console logged `Error: <svg> attribute height: Expected length, "auto".` (`index-CNxXD2CS.js:3376`).
- **Severity:** **2 🟢 (Minor)**.
- **Verification Status:** **Browser-Verified** + **Source-Code Observation**.
- **Source Reference:** [src/components/signature/SemicircularClassroom.ts:23](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/signature/SemicircularClassroom.ts#L23) (`<svg viewBox="0 0 400 200" width="100%" height="auto" ...>`).
- **Recommended Investigation Direction:** Move `height: auto` into CSS `style` rather than the SVG `height` attribute.

### 🟢 [S2] UXA-009 (`ISS-008`) — Signature White Box & `40×40` Header Logo Legibility
- **Route & Viewport:** `/` (header, all viewports) and `/founder` (`1440×900`, `1280×800`).
- **Reproduction Steps:** Inspect header logo on `/` and signature images on `/founder`.
- **Evidence:** [home-1440x900-desktop.png](./uxui-audit-evidence/home-1440x900-desktop.png) (`40×40` square logo renders tagline illegible); [founder-1440x900-desktop.png](./uxui-audit-evidence/founder-1440x900-desktop.png) (`founder-signature.png` shows a visible white/tinted rectangular box on the hero gradient).
- **Severity:** **2 🟢 (Minor)**.
- **Verification Status:** **Browser-Verified**.
- **Source Reference:** [src/components/global/Header.ts:29](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/Header.ts#L29), [src/pages/FounderPage.ts](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/pages/FounderPage.ts).
- **Recommended Investigation Direction:** Use a clean horizontal wordmark/icon variant for the `40px` header slot and a true transparent PNG/SVG for `founder-signature`.

### 🟢 [S2] UXA-010 — Missing Focus Management & Route Announcement on SPA Navigation
- **Route & Viewport:** All 17 routes (keyboard-only).
- **Reproduction Steps:** Activate any `[data-route]` link via `Enter` and observe `document.activeElement` / screen-reader announcement.
- **Evidence:** `Router.render()` replaces `this.appElement.innerHTML` completely without moving focus to `<main>`/`<h1>` or an `aria-live` region.
- **Severity:** **2 🟢 (Minor)**.
- **Verification Status:** **Source-Code Observation** + **Browser-Verified** (SPA navigation via `Enter` verified; screen reader behavior inferred).
- **Source Reference:** [src/router/index.ts:178–197](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/router/index.ts#L178-L197).
- **Recommended Investigation Direction:** Manage focus on route transitions (e.g., focus `<main tabindex="-1">` or `<h1>` and add a visually hidden `aria-live="polite"` route announcer).

### 🟢 [S2] UXA-011 — Footer Redundant `/vault` Links & English-Only Ecosystem Notice
- **Route & Viewport:** Global footer (all 17 routes).
- **Reproduction Steps:** Inspect Footer "Resources" column and `Independent Ecosystem Notice` when `বাংলা` is active.
- **Evidence:** `The Vault (Free)`, `Study Tips`, `Physics Tips`, and `Math Tricks` all link identically to `href="/vault"` without category pre-filtering; `adyanta-separation-box` renders English-only text regardless of `isBn`.
- **Severity:** **2 🟢 (Minor)**.
- **Verification Status:** **Source-Code Observation**.
- **Source Reference:** [src/components/global/Footer.ts:74–78,118–120](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/components/global/Footer.ts#L74-L78).
- **Recommended Investigation Direction:** Support `?cat=` query params on `/vault` (matching `/admission?prog=`) or consolidate duplicate links; localize `adyantaNotice` using `SITE_CONFIG.adyantaNotice.textBn`.

### 🟢 [S2] UXA-012 (`ISS-005`) — 11-Item Header Density & Internal Batch Schedule Discrepancy
- **Route & Viewport:** Global header (`1280px`–`1440px`) and `/locations` vs `/programs/*` & `/admission`.
- **Reproduction Steps:** Compare `BATCHES` in `site-config.ts` (`8:30–10:00`, `4:00–5:30`, `5:30–7:00`) with `LOCATIONS` (`8:45–10:15`, `3:30–5:00`, `5:15–6:45`).
- **Evidence:** `NAVIGATION_ITEMS` places 11 top-level links + toggle + CTA in one row; `site-config.ts` displays conflicting batch times across `/locations` vs `/programs/*` (`DEC-001`).
- **Severity:** **2 🟢 (Minor)** (`ISS-005` content discrepancy).
- **Verification Status:** **Source-Code Observation** + **Browser-Verified** (header density).
- **Source Reference:** [src/content/site-config.ts:41–84](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/content/site-config.ts#L41-L84).
- **Recommended Investigation Direction:** Group header IA into 5–6 primary items with secondary items in footer/dropdown; apply `DEC-001` approved schedule consistently when authorized.

### 🟢 [S1] UXA-013 — Hidden Empty `<img>` Element Across All Routes
- **Route & Viewport:** All 17 routes (`1440×900`).
- **Reproduction Steps:** Query `document.querySelectorAll('img')` on any route.
- **Evidence:** Browser-verified: every route contains 1 hidden `<img>` with `src=""`, `alt=""`, `visible: false`, `box: null` (non-rendered, likely from `placeholders.ts` / conditional asset markup or browser injection).
- **Severity:** **1 🟢 (Cosmetic)** — No visible impact, but worth verifying whether an unguarded `<img>` tag is rendered with an empty `src`.
- **Verification Status:** **Browser-Verified** (presence in DOM) / **Unverified Hypothesis** (exact template origin).

---

## 5. Revalidation Matrix: `ISS-001` through `ISS-011`

| Existing ID | Phase 2 Revalidation Result | Mapped UXA ID |
| :--- | :--- | :--- |
| `ISS-001` | **Confirmed (Browser-Verified)** at `390×844` & `360×800` (click, `Enter`, `Space`, `Escape` all fail; `#mobileDrawer` empty). | `UXA-001` |
| `ISS-002` | **Confirmed (Source-Code Observation)** (`router/index.ts:390-406` ignores `result.success`). Live POST not triggered. | `UXA-005` |
| `ISS-003` | **Not Re-tested (Restricted)** — External GAS POST prohibited in Phase 2. Remains unverified in-browser. | — |
| `ISS-004` | **Confirmed (Browser-Verified)** at `1280×800` (`-15.73px` overlap between `Locations` and `EN \| বাংলা`). | `UXA-003` |
| `ISS-005` | **Confirmed (Source-Code Observation)** — `site-config.ts` `BATCHES` vs `LOCATIONS` mismatch (`DEC-001` pending). | `UXA-012` |
| `ISS-006` | **Confirmed (Source-Code Observation)** — `DEC-002` (`scifinity.vercel.app` vs `scifinity.edu.bd`) remains pending. | — |
| `ISS-007` | **Confirmed (Prior Build/FS)** — `20.74 MB` `scifinity-logo.png` untouched per `DEC-003`. | — |
| `ISS-008` | **Confirmed (Browser-Verified)** — `40×40` logo tagline illegible; `founder-signature.png` white box visible. | `UXA-009` |
| `ISS-009` | **Confirmed (Browser-Verified)** — `/` partial `bn`; `/why-scifinity` stays EN under `<html lang="bn">`. | `UXA-006` |
| `ISS-010` | **Confirmed (Browser-Verified)** — 20 chars shows `20 / 250 min` muted grey and passes Submit validation. | `UXA-005` |
| `ISS-011` | **Unverified (Tooling Absent)** — `lighthouse`, `axe-core`, `pa11y`, and `chrome-devtools` MCP not installed. | — |

---

## 6. Unverified Areas & Limitations

1. **Automated Contrast Ratios & ARIA Tree:** No `axe-core`, `pa11y`, or `lighthouse` CLI is installed; exact WCAG contrast ratios on gradients/badges and full screen-reader ARIA tree compliance remain **Unverified**.
2. **Core Web Vitals (`LCP`, `CLS`, `INP`):** Cannot be measured without Lighthouse or Chrome DevTools Performance trace.
3. **Live Admission Submission (`POST`) & States:** Loading spinner (`#btnSpinner`), live API success, and API failure UI states were **not** triggered live due to the restriction against external service requests.
4. **Tablet (`768×1024`) Exhaustive Sweep:** 6 representative routes (`/`, `/system`, `/programs`, `/vault`, `/locations`, `/admission`) were tested at `768×1024` (all clean); the remaining 11 routes were not individually captured at `768×1024`.
