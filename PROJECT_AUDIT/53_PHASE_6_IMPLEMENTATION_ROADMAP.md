# SCIFINITY — Phase 6.0 Implementation Roadmap

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **PROPOSAL ONLY — NO PACKAGE AUTHORIZED YET**

Each package below is small, single-purpose, and independently verifiable. Sequencing is dependency-driven (no arbitrary dates).

---

## Package 6.1 — Owner-Settled Content & Legal Synchronization *(P0 Content / Decisions)*
- **Category:** Content & Owner Decisions
- **Objective:** Eliminate internal schedule conflict (`DEC-001`) and replace `[Insert Date]` legal placeholders (`DEC-005`).
- **Scope & Likely Files:** `src/content/site-config.ts` (`L56-59` `BATCHES`), `src/content/placeholders.ts` (`L237, L244` `effectiveDate`), `src/qa-test.ts` (update batch timing assertions to match `DEC-001`). *(Optional: `DEC-005` facility placeholders if owner supplies copy.)*
- **Dependencies & Owner Decisions:** Requires explicit owner authorization for **`DEC-001`** (apply settled timings to `BATCHES` + `qa-test.ts`) and **`DEC-005`** (exact effective dates for `/privacy` & `/terms`).
- **Risk Level:** Low
- **Verification & Acceptance:** `npm run build` PASS; `qa-test.ts` `116/116` PASS; `/locations`, `/programs`, `/admission`, `/privacy`, `/terms` show consistent schedules and real dates (`0` `[Insert Date]` matches).
- **Deliverable:** `56_PHASE_6_1_CONTENT_SYNC_REPORT.md`

---

## Package 6.2 — Hosting Rewrite, SEO, Sitemap & Favicon Readiness *(P0 Technical + P1 Metadata)*
- **Category:** Technical Remediation & Deployment Preparation
- **Objective:** Prevent production `404`s on deep-link refreshes, align `robots.txt` / `sitemap.xml` with confirmed domain (`DEC-002`), and add favicon / social preview metadata.
- **Scope & Likely Files:** New hosting config (`vercel.json` or `firebase.json` SPA rewrite `/* -> /index.html`), `public/robots.txt`, `public/sitemap.xml` (all `19` canonical routes), `index.html` (`<link rel="icon">`, `og:image`, `twitter:card`).
- **Dependencies & Owner Decisions:** Requires **`DEC-002`** (canonical domain & hosting platform confirmation).
- **Risk Level:** Low
- **Verification & Acceptance:** `npm run build` PASS; `sitemap.xml` validates with all `19` canonical routes; `vite preview` logs `0` `/favicon.ico` 404s; hosting rewrite rule verified locally/on staging.
- **Deliverable:** `57_PHASE_6_2_HOSTING_SEO_REPORT.md`

---

## Package 6.3 — Staging Deployment & Live GAS Endpoint Verification *(P0 External Integration)*
- **Category:** External Integration Verification & Deployment Preparation
- **Objective:** Deploy to a non-public staging/preview URL and verify the live Google Apps Script admission submission flow end-to-end (`ISS-003`).
- **Scope & Likely Files:** Staging deploy only (no source edits unless a live CORS/payload bug is uncovered).
- **Dependencies & Owner Decisions:** Depends on Packages `6.1` & `6.2`; requires **`ISS-003`** owner test window authorization and **`DEC-007`** (if staging deploys from Git).
- **Risk Level:** Medium (external Google Apps Script dependency)
- **Verification & Acceptance:**
  1. Direct URL loads/refreshes on `/`, `/founder`, `/admission`, `/programs/final-sprint`, `/legal`, `/programs/admission-test` return HTTP `200` on staging.
  2. Submit `1` clearly flagged `[TEST — DELETE]` application on `/admission`, confirm `200` / `{ success: true }`, verify row in Google Sheet + email at `team.scifinity@gmail.com`, then delete test row.
  3. Run 15-min manual Windows Narrator + Safari/Edge smoke check (`P1`).
- **Deliverable:** `58_PHASE_6_3_STAGING_AND_INTEGRATION_REPORT.md`

---

## Package 6.4 — Release Commit, Tag & Production Launch *(P0 Launch)*
- **Category:** Production Launch
- **Objective:** Commit verified workspace cleanly (`DEC-007`), tag release, deploy to canonical production domain, and verify production smoke tests.
- **Scope & Likely Files:** Git repository state (`DEC-007`); production host & DNS (`DEC-002`).
- **Dependencies & Owner Decisions:** Depends on Packages `6.1`–`6.3`; requires explicit **`DEC-007`** (Git commit/push) and production deploy authorization.
- **Risk Level:** Medium (production cutover)
- **Verification & Acceptance:** All `19` canonical routes + `/programs/admission-test` redirect live on canonical domain; `Cache-Control` headers verified on `/assets/*`; SSL/HTTPS active; `0` console errors.
- **Deliverable:** `59_PHASE_6_4_PRODUCTION_LAUNCH_REPORT.md`

---

## Package 6.5 — Post-Launch Monitoring & Deferred Enhancements *(P2 Post-Launch)*
- **Category:** Post-Launch Monitoring
- **Objective:** Monitor real-world Core Web Vitals, form reliability, and address deferred items (`DEC-003` `20.74 MB` logo exclusion if desired, privacy-safe analytics, full Bangla translation launch `DEC-005`, `DEC-006` CMS/Firebase if ever pursued).
- **Dependencies & Owner Decisions:** Post-launch only; each enhancement requires separate owner authorization.

---

### Recommended First Implementation Package
**Package 6.1 (Owner-Settled Content & Legal Synchronization)** is recommended first because `DEC-001` schedule values are already settled (`07_OWNER_DECISION_REGISTER.md`), resolving the live `BATCHES` vs `LOCATIONS` discrepancy in `site-config.ts` and replacing `[Insert Date]` in `placeholders.ts` has the lowest technical risk and unblocks clean staging verification. *(If `DEC-002` hosting/domain is decided simultaneously, Package 6.2 can follow immediately.)*
