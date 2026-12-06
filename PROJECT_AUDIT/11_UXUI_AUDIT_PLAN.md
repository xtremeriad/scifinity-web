# 11 — Comprehensive UX/UI Audit Plan (Phase 1)

**Date:** `2026-12-05`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Primary Framework:** `uxui-audit` (`C:\Users\USER\.agents\skills\uxui-audit`)  
**Supporting Capabilities:** `web-design-guidelines`, `ui-ux-pro-max`, `a11y-debugging`, `chrome-devtools`, `browser-automation`, `mobbin` MCP (design-reference comparison only)  
**Mode:** **AUDIT ONLY** — No code, copy, assets, configs, dependencies, Git state, or protected backups will be modified.

---

## 1. Scope & Route Inventory (All 17 Routes)

All 17 client-side routes in `src/router/index.ts` will be audited, plus key parameterized/interactive states:

| # | Route | Page Controller | Key Interactive / State Variants to Audit |
| :-: | :--- | :--- | :--- |
| 1 | `/` | `HomePage.ts` | Default EN, `বাংলা` toggle (`bn`), `.flow-step-card` selection, scroll-reveal sections |
| 2 | `/why-scifinity` | `WhyScifinityPage.ts` | Origin story, `founder-signature.png` rendering, internal CTAs |
| 3 | `/system` | `SystemPage.ts` | `SemicircularClassroom` SVG, `DebuggingFlow`, `TenMinuteBridge`, 14-stage layout |
| 4 | `/programs` | `ProgramsPage.ts` | 4 core program cards, subject matrix, `PLANNED` board bank notice |
| 5 | `/programs/ssc` | `SscProgramPage.ts` | 4-subject curriculum cards, `Apply for SSC` CTA (`/admission?prog=ssc`) |
| 6 | `/programs/hsc` | `HscProgramPage.ts` | 3-subject curriculum cards, `Apply for HSC` CTA (`/admission?prog=hsc`) |
| 7 | `/programs/admission` | `AdmissionProgramPage.ts` | `TenMinuteBridge` integration, `Apply for Admission` CTA (`/admission?prog=admission`) |
| 8 | `/founder` | `FounderPage.ts` | `founder-web.jpg` portrait, `founder-signature.png` contrast/box on gradient |
| 9 | `/success` | `SuccessPage.ts` | `StatusBadge` + gated `COMING_SOON` ethical evidence notice (`DEC-005`) |
| 10 | `/golden-seat` | `GoldenSeatPage.ts` | `.card-gold` hierarchy, `Apply` (`?type=golden-seat`) & `Nominate` (`?type=nomination`) CTAs |
| 11 | `/vault` | `VaultPage.ts` | `.vault-filter-btn` category filtering (`All Resources`, `Study`, `Exam`, `Physics Tips`, `Math`) |
| 12 | `/collaboration` | `CollaborationPage.ts` | Default EN, `বাংলা` toggle (`bn`), Adyanta QR (`adyanta-social-qr.png`), external contact CTAs |
| 13 | `/connect` | `ConnectPage.ts` | 7-stage Support Cycle, 6-step Feedback Loop, 9 Practical Measures, consultation CTAs |
| 14 | `/locations` | `LocationsPage.ts` | Uttara & Patuatuli cards, alternate-day schedules, campus apply links (`?loc=...`) |
| 15 | `/admission` | `AdmissionPage.ts` | Query pre-fill (`?prog=`, `?loc=`, `?type=`), `#charCount` live counter, client validation errors (without live GAS POST) |
| 16 | `/privacy` | `PrivacyPage.ts` | Legal readability, `effectiveDate: '[Insert Date]'` placeholder (`DEC-005`) |
| 17 | `/terms` | `TermsPage.ts` | Legal readability, `effectiveDate: '[Insert Date]'` placeholder (`DEC-005`) |

---

## 2. Viewport & Responsive Testing Matrix

| Viewport Profile | Dimensions | Purpose |
| :--- | :--- | :--- |
| **Desktop Wide** | `1440 × 900` | `uxui-audit` standard desktop baseline; grid rhythm, typography measure, visual hierarchy |
| **Desktop Compact** | `1280 × 800` | Revalidate `ISS-004` (`Locations` nav link overlapping `EN \| বাংলা` toggle) |
| **Tablet (Portrait)** | `768 × 1024` | `uxui-audit` tablet breakpoint; card grid wrapping, header/nav collapse behavior |
| **Mobile (Standard)** | `390 × 844` | `uxui-audit` mobile baseline; revalidate `ISS-001` (`#mobileNavToggle`), touch targets (≥ 44px), horizontal overflow |
| **Mobile (Compact)** | `360 × 800` | Low-end/compact Android viewport; stress-test narrow text wrapping, cards, and form fields |

- **Priority**: All 17 routes will be audited on Desktop (`1440×900` / `1280×800`) and Mobile (`390×844` and `360×800`), with Tablet (`768×1024`) spot-checked across all layout archetypes (Landing, Long-form/Pedagogy, Grid/Catalog, Form, Legal).

---

## 3. UX/UI Audit Dimensions (`uxui-audit`)

Every audited surface will be evaluated across all **13 dimensions** in `C:\Users\USER\.agents\skills\uxui-audit\dimensions.md`:

1. **Usability (Nielsen 10)** — system status, real-world match, control & freedom, consistency, error prevention, recognition over recall, flexibility, minimalism, error recovery, help.
2. **Accessibility (WCAG 2.2 POUR)** — visual contrast, non-color signifiers, icon labels, target sizes (≥ 24px CSS / ≥ 44px touch), semantic headings, focus/keyboard behavior.
3. **Visual Design** — hierarchy (2-second CTA test), spacing/rhythm, typography scale, color semantics (`tokens.css` V2.0), density/overflow, brand consistency (`DEC-004`), iconography, motion.
4. **Content & Language (Bilingual EN/BN)** — EN/BN consistency on `/` and `/collaboration`, `<html lang="bn">` mismatch on EN-only routes (`ISS-009`), internal jargon/placeholder leaks (`[Insert Date]`, `COMING_SOON`), microcopy clarity. *(Content evaluated as-is; no rewriting.)*
5. **State & Data Coverage** — empty/gated states (`COMING_SOON`, `PLANNED`), loading/spinner states, validation error states, long-text wrapping.
6. **Responsive & Cross-Viewport** — horizontal overflow, nav collapse, mobile touch ergonomics, above-the-fold CTA visibility.
7. **Information Architecture** — 11-item header nav density, menu grouping, active nav state, information scent, orphan/deep routes.
8. **Interaction Design** — clickable affordances, hover/focus signifiers, form UX (`AdmissionForm`), vault filters, flow card selection.
9. **User Journey / Flow** — multi-screen coherence (e.g., `/programs` → `/programs/ssc` → `/admission?prog=ssc`), back-navigation, dead ends.
10. **Cognitive Load & Onboarding** — text density, Gestalt chunking, progressive disclosure, scanability.
11. **Trust & Credibility** — institutional credibility without fabricated stats/testimonials, `COMING_SOON` framing, footer legal/contact completeness.
12. **Error Prevention & Recovery** — form validation feedback, character counter clarity (`ISS-010`), false-success bug (`ISS-002`).
13. **Performance Perception** — above-the-fold priority, `scroll-reveal` visibility, asset weight (`ISS-007` `20.74 MB` unused PNG in `dist/`), font loading.

---

## 4. Browser Testing Strategy

- **Local Server**: Run read-only local Vite preview/dev server (`npm run preview` or `npm run dev`) on `http://localhost:<port>`.
- **Primary Capture & Interaction Tool**: Antigravity's built-in **`browser` subagent** (navigates live routes, resizes viewports, tests interactive clicks/filters/form validation, and captures screenshots verified via `BROWSER_HOST_FACTS` and inspected with Gemini multimodal `read_file`).
- **Explicit UI State Testing**:
  - Mobile navigation open / closed (`#mobileNavToggle`, `#mobileDrawerClose`, backdrop click, `Escape`).
  - Admission form validation errors (empty/invalid field triggers, `#charCount` live feedback, without submitting live forms).
  - Loading, success, and failure states (inspected via safe local UI/code analysis and non-network states; **do not** submit live admission forms or trigger external service requests).
  - Language switching (`EN | বাংলা` toggle on `/`, `/collaboration`, and EN-only routes).
  - Vault category filters (`.vault-filter-btn` across `All Resources`, `Study`, `Exam`, `Physics Tips`, `Math`).
  - Interactive cards and flow-step selections (`.flow-step-card` selection on `/`).
- **Evidence Storage**: All captured screenshots and generated audit evidence will be stored in a dedicated directory under `PROJECT_AUDIT/` (specifically `PROJECT_AUDIT/uxui-audit-evidence/`), never inside `src/`, `public/`, or `dist/`.
- **Tooling & Boundary Note**: `playwright`, Chromium (`ms-playwright`), and `chrome-devtools` MCP are **not** installed, and no dependencies or application files will be installed or modified. Per `uxui-audit/capture.md`, the `browser` subagent + multimodal screenshot inspection replaces `capture.mjs`.

---

## 5. Accessibility Testing Strategy

- **Visual & Structural Audit**: Walk `uxui-audit` Dimension 2 (WCAG 2.2 POUR) + `web-design-guidelines` across captured screenshots.
- **Code-Level Accessibility Audit**: Inspect `src/styles/reset.css`, `src/styles/tokens.css`, `src/styles/components.css`, `src/components/`, and `src/pages/` for semantic landmarks, heading hierarchy (`h1`–`h3`), `aria-*` attributes, `:focus-visible`, `prefers-reduced-motion`, and form error bindings (`a11y-debugging` checklist).
- **Keyboard-Only Interaction Testing**:
  - `Tab` and `Shift+Tab` traversal order across header, main content, forms, and footer.
  - Visible focus indicators (`:focus-visible` contrast and clipping).
  - `Enter` and `Space` activation on links, buttons, language toggle, vault filters, and form controls.
  - `Escape` behaviour (closing `#mobileDrawer` and returning focus).
  - Focus management in SPA navigation (`Router.render()` route transitions) and interactive components.
- **Explicitly Deferred (Needs External CLI)**: Programmatic WCAG contrast ratios across all gradient/card combinations and automated Lighthouse / `axe-core` / `pa11y` scores (these CLIs are not installed).

---

## 6. Evidence Collection & Severity Methodology

- **Severity Rubric (`uxui-audit` Nielsen 0–4)**:
  - `4 🔴` **Catastrophic** — broken/blank screen, unreachable primary navigation, false-success data loss, illegible core content. *(Requires S4 refutation pass + `Verified:` line.)*
  - `3 🟡` **Major** — high-priority usability/responsive/trust/i18n failure, clipped header overlap, primary action hard to find.
  - `2 🟢` **Minor** — low-priority inconsistency, non-ideal label/microcopy, mild spacing drift.
  - `1 🟢` **Cosmetic** — minor visual polish nit.
  - `0 —` **Clean** — no problem found.
- **Evidence & Finding Schema**: Every reported finding must contain:
  1. **Unique issue ID** (e.g., `UXA-001` or existing `ISS-001` cross-ref)
  2. **Route and viewport**
  3. **Reproduction steps**
  4. **Screenshot or other supporting evidence** (stored in `PROJECT_AUDIT/uxui-audit-evidence/`)
  5. **Severity (0–4)**
  6. **Verification status** — explicitly distinguishing **Browser-Verified**, **Source-Code Observation**, and **Unverified Hypothesis**
  7. **Relevant source reference**, if applicable
  8. **Recommended direction for investigation**, without implementing a fix
- **Report Discipline**: Strengths (`✅`) and unverified/live-deferred items will be documented per `uxui-audit/report-template.md`. No live admission forms will be submitted and no external service requests will be triggered.
- **Design Reference**: `mobbin` MCP will be used *only* if helpful to benchmark specific UI patterns (e.g., navigation density or multi-step/form clarity) without altering SCIFINITY's brand identity.

---

## 7. Existing Known Issues to Revalidate (`PROJECT_AUDIT/06`)

| ID | Known Issue | Revalidation Method in Phase 2 |
| :--- | :--- | :--- |
| `ISS-001` | Broken `#mobileNavToggle` at `390px` | Live browser click test at `390×844` + screenshot |
| `ISS-002` | False success UI when `submitAdmissionApplication()` returns `false` | Code verification (`router/index.ts:390-406`); do **not** submit live GAS POST |
| `ISS-003` | Google Apps Script HTTP `403` in Node QA | Documented as external; no live POST during audit |
| `ISS-004` | Header `"Locations"` overlapping `"EN \| বাংলা"` at `1280px` | Live browser screenshot at `1280×800` and `1440×900` |
| `ISS-005` | Historical batch timings vs `DEC-001` approved schedule | Cross-check rendered copy on `/`, `/programs/*`, `/locations`, `/admission` |
| `ISS-006` | Domain conflict (`scifinity.vercel.app` vs `scifinity.edu.bd`) & `sitemap.xml` gaps | Code/SEO check (`DEC-002` pending) |
| `ISS-007` | Unused `20.74 MB` `scifinity-logo.png` in `dist/` | Build/asset check (`DEC-003` deferred) |
| `ISS-008` | `40×40` header logo legibility & `founder-signature.png` box on `/founder` | Live browser screenshots on `/` and `/founder` |
| `ISS-009` | 15/17 pages English-only when `<html lang="bn">` is active | Live toggle check on `/`, `/collaboration`, and sample EN-only route (`DEC-005`) |
| `ISS-010` | `#charCount` shows `0 / 250 min` & turns green at `25` vs `validation.ts` `>= 15` | Live input test on `/admission` + code check |
| `ISS-011` | Lighthouse / CWV (`LCP`, `CLS`, `INP`) unverified | Remains unverified without Lighthouse / Chrome DevTools MCP |

---

## 8. Limitations & Unresolved Questions

1. **Missing Automated Browser/A11y CLIs**: `playwright`, Chromium, `lighthouse`, `@axe-core/cli`, `pa11y`, and `chrome-devtools` MCP are not installed. Programmatic contrast ratios, full ARIA tree dumps, and Core Web Vitals (`LCP`, `CLS`, `INP`) cannot be measured automatically in this phase.
2. **External Services & Live Form**: Google Apps Script endpoint (`ISS-003`), Vercel production deployment (`DEC-002`), and Firebase Console state remain external and will not be modified or live-tested with production submissions.
3. **Owner-Pending Decisions**:
   - `DEC-001`: Schedule values approved, implementation pending.
   - `DEC-002`: Canonical domain (`scifinity.vercel.app` vs `scifinity.edu.bd`) pending verification.
   - `DEC-005`: Legal `effectiveDate` (`[Insert Date]`), `/success` `COMING_SOON`, and full Bangla launch remain gated.

---

**Ready for Phase 2 Execution** upon your approval of this plan.
