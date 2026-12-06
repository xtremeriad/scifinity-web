# SCIFINITY — Phase 6.2 Owner Decision Brief

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Purpose:** Clarify resolved vs. remaining decisions for Domain, SEO, and Vercel Hosting readiness.

---

## 1. Decisions Already Resolved
- **Current Production Domain (`DEC-002` Phase 6.2 Baseline):** Confirmed as **`https://scifinity.vercel.app`**.
- **Out-of-Scope Items:** `scifinity.edu.bd` migration, custom-domain DNS configuration, and domain registration are explicitly deferred outside current scope.
- **Authoritative Batch Schedules (`DEC-001`):** Synchronized across `site-config.ts`, `placeholders.ts`, `en/locations.ts`, and `qa-test.ts` (`119/119` PASS).

---

## 2. Technical Issues Ready for Authorization (No Further Content Approval Needed)
1. **Create `vercel.json` (`SEO-62-001` — CRITICAL):** Add Vercel SPA rewrite so all nested routes (`/founder`, `/admission`, `/programs/*`, etc.) serve `index.html` on direct load/refresh instead of returning `404`.
2. **Update `public/robots.txt` & `public/sitemap.xml` (`SEO-62-002`, `SEO-62-003` — HIGH):** Switch domain from `scifinity.edu.bd` to `https://scifinity.vercel.app` and add the `6` missing canonical routes (`/collaboration`, `/connect`, `/programs/final-sprint`, `/privacy`, `/terms`, `/legal` — `19` total).
3. **Add Favicon & Social/Canonical Baseline Tags (`SEO-62-004`, `SEO-62-005` — HIGH/MEDIUM):** Add `<link rel="icon">`, `og:image`, `og:url`, `twitter:card`, and base `<link rel="canonical">` to `index.html`, plus `og:url` update in `src/utils/seo.ts`.

---

## 3. Remaining Owner Decisions & External Authorizations
1. **`og:image` Asset Choice (`SEO-62-004`):** Confirm whether `og:image` in `index.html` should point to the existing `/assets/scifinity-logo-web.webp` (or `/assets/founder-web.jpg` / another existing `public/assets/` image), noting many social scrapers prefer `.jpg` or `.png` over `.webp` if a dedicated OG image is ever created later.
2. **Legal Effective Dates (`DEC-005`):** Provide effective dates for `/privacy` and `/terms` (currently `[Insert Date]`) — **Package 6.1B**.
3. **Git Commit / Vercel Deployment (`DEC-007`) & Live GAS Test (`ISS-003`):** Authorize Git commit/push and Vercel staging deployment to test nested-route `200`s, `Cache-Control` headers, and the live Google Apps Script endpoint.

---

## 4. Recommended Next Implementation Phase
Authorize **Package 6.2 (Vercel SPA Rewrite, Sitemap/Robots Alignment to `https://scifinity.vercel.app`, and `index.html` / `seo.ts` Metadata)** — alongside **`DEC-005` legal dates** if ready — before staging deployment (**Package 6.3**).
