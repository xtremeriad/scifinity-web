# 15 — Prioritized UX/UI Investigation & Redesign Recommendations

**Audit Date:** `2026-12-05`  
**Policy:** Advisory only. No fixes implemented; SCIFINITY's established V2.0 brand identity (`DEC-004`) and content-freeze rules (`DEC-005`) are preserved.

---

## 1. Functional & Responsive Defects (Fix First — Ordered by Severity)

| Priority | Issue ID | Defect Summary | Recommended Investigation Direction |
| :---: | :--- | :--- | :--- |
| **P0** | `UXA-001` (`ISS-001`) | Mobile navigation drawer completely broken on click, `Enter`, `Space`, and `Escape`. | Refactor `store.toggleMobileNav()` / `Router.render()` so `.open`, `aria-expanded`, and `aria-hidden` derive from state on render rather than mutating a stale DOM node; add `aria-controls="mobileDrawer"`. |
| **P1** | `UXA-002` | Mobile `437px`–`563px` horizontal overflow across routes (`/programs`, `/connect`, `/admission`, footer). | Add `min-width: 0` on grid/flex children, allow wrapping on long badges/footer links (`white-space: normal` on mobile), and constrain `.card` widths below `640px`. |
| **P1** | `UXA-003` (`ISS-004`) | `1280×800` header `"Locations"` overlaps `"EN \| বাংলা"` by `15.73px`. | Raise mobile-nav collapse breakpoint or streamline top-level header IA (e.g., 5–6 primary links) so `1221–1360px` never collides. |
| **P1** | `UXA-005` (`ISS-002`, `ISS-010`) | Admission form masks `success: false` API failures and mismatches `#charCount` (`250 min` / `25` green vs `15` validation). | Add explicit `if (!result.success)` error UI with retry/contact fallback; unify minimum length across `AdmissionForm.ts`, `router/index.ts`, and `validation.ts`. |
| **P1** | `UXA-007` | Mobile touch targets `< 44px` (header pills, filter buttons, `13×13` checkboxes, footer links). | Increase interactive padding/hit areas on mobile (`>= 44px` for primary controls/toggles, `>= 24px` minimum for inline/checkbox targets). |
| **P2** | `UXA-008` | `/system` console error `<svg height="auto">`. | Move `height: auto` to CSS `style` in `SemicircularClassroom.ts:23`. |
| **P2** | `UXA-010` | Missing focus management on SPA navigation. | Focus `<main>`/`<h1>` and add an `aria-live="polite"` route announcer in `Router.render()`. |
| **P2** | `UXA-013` | Hidden empty `<img>` element (`src=""`) in DOM across routes. | Locate and remove or conditionally omit the empty `<img>` tag. |

---

## 2. Design & UX Opportunities (Brand-Preserving Evolution per `DEC-004`)

1. **Header IA Streamlining (`UXA-012`):** Reduce 11 top-level nav links to 5–6 core student/guardian journeys (e.g., `Why SCIFINITY`, `System`, `Programs`, `Founder`, `Locations`, `Vault`), moving secondary links (`Success`, `Golden Seat`, `Collaboration`, `Connect`) into a clean dropdown or footer/hub structure. This simultaneously solves `UXA-003` (`1280px` overlap) and reduces cognitive load.
2. **Applicant-Friendly `/admission` Card (`UXA-004`):** Replace the developer-facing `"API LIVE"` badge and `"Submission Endpoint: Connected to live production endpoint..."` box with reassuring applicant copy (e.g., response timeline and direct WhatsApp fallback), without touching form fields or validation rules.
3. **Header Wordmark & Transparent Signature (`UXA-009` / `ISS-008`):** Use a crisp horizontal logo/wordmark for the `40px` header slot so the tagline isn't illegible, and export `founder-signature` with a clean alpha channel.
4. **Actionable `/vault` Footer Deep Links (`UXA-011`):** Wire `?cat=study`, `?cat=physics`, `?cat=math` query support on `/vault` (mirroring `/admission?prog=`) so footer resource links land on pre-filtered content, and localize `adyantaNotice` in `Footer.ts`.

---

## 3. Owner Decisions & External Gates (Do Not Modify Without Approval)

| Gate | Related Issues | Required Owner / External Action |
| :--- | :--- | :--- |
| **`DEC-001`** | `ISS-005`, `UXA-012` | Authorize updating `site-config.ts` (`BATCHES`), `admission.ts`, and `qa-test.ts` to the approved schedule (`Dawn 7:00–8:30`, `Zenith 8:45–10:15`, `Prime 3:30–5:00`, `Vesper 5:15–6:45`), and remove `"[CURRENT CLASS SCHEDULE REQUIRED]"` placeholders. |
| **`DEC-002`** | `ISS-006` | Verify Vercel production deployment and confirm canonical domain (`scifinity.vercel.app` vs `scifinity.edu.bd`). |
| **`DEC-003`** | `ISS-007` | Authorize deletion of unused `20.74 MB` `public/assets/scifinity-logo.png` before production build/deploy. |
| **`DEC-005`** | `UXA-004`, `UXA-006`, `ISS-009` | Provide legal `effectiveDate` for `/privacy` & `/terms` (`[INSERT DATE]`), decide whether to hide/gate `EN \| বাংলা` until all 17 routes are translated, and confirm `COMING_SOON` / `PLANNED` badge presentation. |
| **External GAS** | `ISS-003` | Inspect Google Apps Script Web App deployment permissions (`403` in Node QA) and test live form submission in browser once authorized. |
| **Tooling** | `ISS-011` | Run Lighthouse and `axe-core` / `pa11y` in Chrome DevTools or CI to verify exact contrast ratios and Core Web Vitals (`LCP`, `CLS`, `INP`). |

---

## 4. Recommended Investigation & Fix Sequence

1. **Stage 1 (Critical Unblockers):** Fix `UXA-001` (mobile drawer) → `UXA-002` (mobile `437px`–`563px` overflow) → `UXA-003` (`1280px` header overlap / IA) → `UXA-005` (admission failure handling & char counter).
2. **Stage 2 (A11y & Polish):** Fix `UXA-007` (touch targets), `UXA-008` (SVG `height="auto"`), `UXA-010` (SPA focus), `UXA-009` (logo/signature assets), `UXA-011` (footer links/notice).
3. **Stage 3 (Owner-Gated Content & External):** Apply `DEC-001`–`DEC-005` resolutions, clean developer jargon (`UXA-004`), verify GAS `ISS-003`, and run Lighthouse/axe (`ISS-011`).
