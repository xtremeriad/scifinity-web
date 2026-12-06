# SCIFINITY — Phase 6.0 Owner Decision Brief

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Purpose:** Concise summary of owner decisions required before production deployment. No decision is assumed or resolved here.

---

| Decision ID | Current Status | Decision Needed from Owner | Why It Matters | Blocked Work |
| :--- | :--- | :--- | :--- | :--- |
| **`DEC-001`** | **Values Settled; Implementation Pending** | Authorize updating `BATCHES` (`site-config.ts:56-59`) and `qa-test.ts` assertions to match the already-settled timings (`7:00–8:30 AM`, `8:45–10:15 AM`, `3:30–5:00 PM`, `5:15–6:45 PM`). | Currently `site-config.ts:72,83` (`LOCATIONS`) shows the new timings while `site-config.ts:56-59` (`BATCHES`) shows old timings. | **Package 6.1** (schedule consistency before launch) |
| **`DEC-002`** | **Pending External Verification** | Confirm canonical production domain (`https://scifinity.vercel.app` vs `https://scifinity.edu.bd/`) and hosting platform (Vercel vs Firebase Hosting). | Determines SPA rewrite file (`vercel.json` vs `firebase.json`), `robots.txt`, and `sitemap.xml` URLs. Without SPA rewrites, deep-link refreshes return `404` in production. | **Package 6.2** (hosting config, SEO/sitemap, favicon) & **Package 6.4** |
| **`DEC-005`** *(Legal)* | **Placeholder Active** | Provide official `effectiveDate` strings for Privacy Policy (`/privacy`) and Terms of Admission (`/terms`) to replace `[Insert Date]`. | Publishing `[Insert Date]` undermines legal clarity and visitor trust. *(Note: `COMING_SOON` on `/success` and `LATER` Bangla launch can remain gated post-launch if desired.)* | **Package 6.1** |
| **`ISS-003`** | **Unverified Live** | Authorize a controlled 1-submission live test of the Google Apps Script admission endpoint (`placeholders.ts:224`) from staging preview (with cleanup of the test row). | Mocked tests cannot verify Google Apps Script permissions, CORS headers in production, Sheet logging, or email delivery to `team.scifinity@gmail.com`. | **Package 6.3** (staging & live form verification) |
| **`DEC-007`** | **Unauthorized** | Authorize Git staging, commit, and push of the verified codebase (`main`), and authorize staging/production deployment. | Required to establish a clean release commit/tag for deployment and rollback. | **Package 6.4** (release & launch) |
| **`DEC-003`** | **Deferred / Not a Blocker** | Optional: Confirm whether `public/assets/scifinity-logo.png` (`20.74 MB`) should remain in `dist/assets/` or be excluded at build time via Package D's `vite.config.ts` filter. | Zero runtime impact (already unreferenced), only affects CI/deployment upload size. | **Package 6.5** *(optional)* |
| **`DEC-006`** | **Deferred** | Confirm Firebase/CMS/admin branches remain excluded from public launch. | Keeps public static SPA simple, secure, and free of unresolved admin/security gaps. | Post-launch *(deferred)* |
