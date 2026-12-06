# 10 — Functional Feature Matrix & QA Coverage

## 1. Interactive Feature Matrix

| Feature / Element | Route / Component | Expected Behavior | Implementation Location | Dependencies | Verification Method | Status | Known Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SPA Route Navigation** | All 17 routes (`[data-route]`) | Intercepts clicks, updates History API, updates SEO, renders page, scrolls top | `src/router/index.ts` (`handleLinkClick`, `handleRoute`) | History API, `ROUTE_MAP` | Browser (`/`, `/founder`, `/vault`) + QA | **Working** | Replaces `#app` `innerHTML` without focus management |
| **Desktop Nav Layout** | Global (`Header.ts`) | 11 nav links + language toggle + Apply Now fit cleanly | `Header.ts`, `components.css` | CSS Flexbox, `@media (max-width: 1220px)` | Browser (`1280×800`) | **Defect** | `"Locations"` overlaps `"EN \| বাংলা"` by ~16px at `1280px` |
| **Language Toggle (`EN`/`বাংলা`)** | Global (`Header.ts`, `MobileNav.ts`) | Switches `store.language`, sets `<html lang>`, re-renders | `store.ts`, `router/index.ts` | `store` pub/sub, `bn/index.ts` | Browser (`1280×800`, `390×844`) | **Partial** | Only `HomePage`, `CollaborationPage`, and global shell translate; 15 pages stay English |
| **Mobile Drawer Toggle** | Global (`Header.ts`, `MobileNav.ts`) | Clicking `#mobileNavToggle` opens `#mobileDrawer` (`.open`) | `router/index.ts` (`209–239`), `store.ts` | `store.toggleMobileNav()` | Browser (`390×844`) | **Broken** | `store.notify()` re-renders `#app` before `.open` is toggled on stale DOM ref; `aria-expanded` stays `"false"` |
| **System Flow Step Highlight** | `/` (`LearningSystemFlow.ts`) | Clicking `.flow-step-card` highlights active step | `router/index.ts` (`242–248`) | DOM query `.flow-step-card` | Code inspection | **Unverified in browser** | Not clicked in browser session |
| **Scroll Reveal Animation** | Multi-page (`.reveal-init`) | Adds `.reveal-visible` when intersecting viewport | `router/index.ts` (`251–264`) | `IntersectionObserver` | Browser visual scroll | **Working** | Elements above fold depend on observer firing |
| **Vault Category Filter** | `/vault` (`VaultPage.ts`) | Clicking `.vault-filter-btn` filters `#vaultGrid .card` by `data-category` | `router/index.ts` (`267–291`) | DOM attributes | Browser (`Physics Tips` click) | **Working** | Filtered 6 cards → 2 Physics Tips cards cleanly |
| **Admission Query Pre-fill** | `/admission` (`?prog=`, `?loc=`, `?type=`) | Pre-selects program/location and customizes textarea placeholder | `router/index.ts` (`295–322`) | `URLSearchParams` | Code inspection | **Unverified in browser** | Not tested with query strings in browser |
| **Reason Char Counter** | `/admission` (`AdmissionForm.ts`) | Updates `#charCount` on input | `router/index.ts` (`324–333`) | DOM `#reasonForApplying` | Code inspection | **Mismatch** | Displays `/ 250 min` and turns green at `>= 25`, while `validation.ts` enforces `>= 15` |
| **Admission Form Validation** | `/admission` (`AdmissionForm.ts`) | Validates 7 fields + optional email + targetSubjects; shows inline errors | `src/utils/validation.ts`, `router/index.ts` | `validateAdmissionForm` | QA Suite (Section 4) | **Working** | Offline unit test only |
| **Honeypot Anti-Spam** | `/admission` (`AdmissionForm.ts`) | Non-empty `_website_hp` silently rejects submission | `admissionService.ts` (`28–36`) | FormData `_website_hp` | QA Suite (Section 4) | **Working** | — |
| **Admission Form Submission** | `/admission` (`AdmissionForm.ts`) | POSTs JSON (`text/plain;charset=utf-8`) to Google Apps Script | `admissionService.ts` (`82–113`) | External GAS Web App | QA Suite (Node `fetch`) | **Unresolved (HTTP 403) + UI Bug** | Node QA returned **HTTP 403**; `router/index.ts` (`397–406`) shows **false success UI** even when `result.success === false` |

---

## 2. Mapping of Existing 116 QA Assertions (`src/qa-test.ts`)

| QA Section | Assertions | What Is Tested | Major Untested Areas |
| :--- | :---: | :--- | :--- |
| 1. Canonical Routes & Navigation | 13 | 15 canonical routes in `site-config.ts` & nav order | `/privacy` & `/terms` routes; runtime DOM rendering; mobile drawer |
| 2. Institutional Content & Founder | 28 | Copy/facts in `en/*.ts` & `site-config.ts` | Bangla (`bn`) page rendering; visual layout & CSS |
| 3. Location, Contact & Schedule | 25 | Addresses, contacts, historical batch times, Golden Seat rules | Owner-approved new batch timings; live campus map/link behavior |
| 4. Form Validation & Honeypot | 12 | Empty/valid form validation, honeypot, GAS URL check, live POST call | Optional `email` & `targetSubjects` validation edge cases; `router/index.ts` UI error/success handling (GAS `403` unresolved) |
| 5. Adyanta Collaboration | 16 | Adyanta contacts, categories, student roles, process | Interactive `tel:` / `wa.me` / `mailto:` links |
| 6. SCIFINITY Connect | 18 | Headings, 7-stage cycle, 6-step loop, no `"Teacher"`, no Maps | Interactive consultation booking links |
| **Total** | **116** | **116 / 116 passed (exit code `0`)** | **Browser DOM interactions, CSS layout, mobile drawer, GAS delivery** |
