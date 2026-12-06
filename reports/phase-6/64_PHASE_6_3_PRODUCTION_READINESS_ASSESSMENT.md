# SCIFINITY — Phase 6.3 Production-Readiness Assessment

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Target Production Domain:** `https://scifinity.vercel.app` *(future `scifinity.edu.bd` migration out of scope)*  
**Mode:** **STRICT READ-ONLY ASSESSMENT — ZERO SOURCE, CONFIG, ASSET, OR GIT CHANGES**

---

## A. Executive Decision

**Decision: `READY WITH CONDITIONS`**

The SCIFINITY website is **technically sound in local build and preview verification**, with a clean TypeScript + Vite build (`54` modules, `2.12s`), `134/134` passing automated QA assertions, route-level code-splitting (`74.26 kB` raw / `20.04 kB` gzip entry JS), `0` `axe-core` violations (`40/40` prior + `MobileNav` `lang="bn"` follow-up), `vercel.json` SPA rewrite, aligned `robots.txt` and `16`-route `sitemap.xml` for `https://scifinity.vercel.app`, and `favicon.png` / `og-image.png` static metadata.

However, the project is **not unconditionally ready for public launch** because:
1. The live Google Apps Script admission endpoint (`ISS-003`) has **never been verified** from a browser on the deployed origin (`NOT VERIFIED`).
2. All Phase 1–6.2B changes sit **uncommitted** in the local Git working tree (`DEC-007`), with no Vercel deployment yet executed or verified live.
3. Legal pages (`/privacy`, `/terms`) still contain `effectiveDate: '[Insert Date]'` (`DEC-005`) and remain excluded from `sitemap.xml`.

---

## B. Scope & Limitations

- **Inspected Directly:** `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, `vercel.json`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/main.ts`, `src/router/index.ts`, `src/state/store.ts`, `src/utils/seo.ts`, `src/utils/validation.ts`, `src/services/admissionService.ts`, `src/components/functional/AdmissionForm.ts`, `src/content/placeholders.ts`, `src/content/site-config.ts`, `src/qa-test.ts`, `dist/` build output, and Phase 5E / 6.1 / 6.2 audit reports.
- **Executed Locally (Non-Mutating):** `npm run build`, `node --experimental-strip-types src/qa-test.ts` (`134/134`), and read-only source security scan.
- **Could Not Be Verified (`NOT VERIFIED`):**
  - Live Google Apps Script `POST` response, Sheet logging, and email notification (`ISS-003`).
  - Live Vercel deployment, `vercel.json` rewrite execution, HTTPS/TLS, and `Cache-Control` headers on `https://scifinity.vercel.app`.
  - Non-JS social crawler previews on `https://scifinity.vercel.app`.
  - Live screen-reader speech output (NVDA/JAWS/Narrator) and non-Chromium browsers (Safari/Firefox).
  - Real-world field Core Web Vitals (CrUX / RUM).

---

## C. Findings by Category

### 1. Build and Deployment
- **`PR-63-BD-01` | Informational | Status: Verified**
  - *Evidence:* `package.json:7` (`"build": "tsc && vite build"`), `vite.config.ts:47-55` (`outDir: 'dist'`, `emptyOutDir: true`), `npm run build` (`54` modules, `2.12s`, exit `0`).
  - *Impact:* TypeScript strict checks (`tsconfig.json:13`) run on every build; `dist/` matches Vercel's Vite output directory; no dev-only dependency leaks into runtime bundle.
  - *Recommended Action:* None (`PASS`). Owner approval: No.
- **`PR-63-BD-02` | Low | Status: Verified**
  - *Evidence:* `vite.config.ts:53` (`sourcemap: true`) emits `.js.map` files into `dist/assets/`.
  - *Impact:* Client-side TypeScript source is readable in production DevTools (no secrets exist in `src/`, so low risk).
  - *Recommended Action:* Optionally set `sourcemap: false` (or `'hidden'`) for production if source obfuscation is desired. Owner approval: Optional.
- **`PR-63-BD-03` | Informational | Status: Verified**
  - *Evidence:* `vite.config.ts:4-8, 22-40` retains `scifinity-logo.png` (`20,738,057` B) in `dist/assets/` per `DEC-003`.
  - *Impact:* Increases deployment artifact size by `~19.78 MiB`; zero runtime page-load impact.
  - *Recommended Action:* Retain untouched unless `DEC-003` is revisited post-launch. Owner approval: Yes (`DEC-003`).

### 2. Routing
- **`PR-63-RT-01` | High | Status: Not verified (Live Vercel) / Verified (Local)**
  - *Evidence:* `vercel.json:1-8` (`"source": "/(.*)"` → `"destination": "/index.html"`), `src/router/index.ts:41-141` (`19` canonical routes, `/programs/admission-test` `replaceState` redirect, `/` unknown-path fallback), Phase 6.2A preview tests (`7/7` `200` direct load).
  - *Impact:* Local `vite preview` routing works, but actual Vercel edge rewrite behavior on nested routes is unverified until deployed to a Vercel preview URL.
  - *Recommended Action:* Verify direct load/refresh of `/founder`, `/admission`, `/programs/final-sprint`, `/legal`, and `/programs/admission-test` on Vercel preview. Owner approval: Yes (`DEC-007` deploy).

### 3. Domain and SEO
- **`PR-63-SEO-01` | Medium | Status: Verified**
  - *Evidence:* `index.html:9-27` (static homepage `<link rel="icon">`, `<link rel="canonical">`, `og:*`, `twitter:*`), `src/utils/seo.ts:6-38` (client-side updates only), Phase 6.2B report (`63_`).
  - *Impact:* Homepage shares have complete static OG/Twitter metadata; non-JS social crawlers on nested URLs (e.g., `/founder`) still see the homepage fallback `og:title`/`og:description`.
  - *Recommended Action:* Accept as documented SPA limitation for launch; consider edge/prerender meta injection only if per-route social cards become a priority post-launch. Owner approval: No.
- **`PR-63-SEO-02` | Informational | Status: Verified**
  - *Evidence:* `public/robots.txt:1-4`, `public/sitemap.xml`, `qa-test.ts:257-361` (`134/134` PASS).
  - *Impact:* `robots.txt` and `16`-route `sitemap.xml` consistently use `https://scifinity.vercel.app` and exclude redirects and unresolved legal routes.
  - *Recommended Action:* Re-add `/privacy`, `/terms`, `/legal` to `sitemap.xml` once `DEC-005` legal dates are approved. Owner approval: Yes (`DEC-005`).

### 4. Admission Integration
- **`PR-63-ADM-01` | Critical | Status: Not verified**
  - *Evidence:* `src/content/placeholders.ts:224` (hardcoded Google Apps Script endpoint URL), `src/services/admissionService.ts:38-113`, `qa-test.ts:219` (Node `fetch` receives `status 403` without browser/session context; browser submissions only tested via local mocks in `5E-1`, `5E-4C`, `5E-5`).
  - *Impact:* Live form submission, CORS acceptance from `https://scifinity.vercel.app`, Google Sheet row creation, and email notification to `team.scifinity@gmail.com` are unconfirmed.
  - *Recommended Action:* Execute 1 controlled live test submission from a Vercel preview deployment (`ISS-003`) and verify Sheet + email receipt before public launch. Owner approval: Yes (`ISS-003`).
- **`PR-63-ADM-02` | Medium | Status: Verified**
  - *Evidence:* `src/services/admissionService.ts:85-103` (`fetch` has no `AbortController` timeout and treats any HTTP `2xx` or opaque `status === 0` as `success: true` without inspecting response JSON).
  - *Impact:* If GAS returns HTTP `200` with an application-level error payload, the UI will show the success confirmation; if GAS hangs, the button stays disabled indefinitely.
  - *Recommended Action:* Acceptable for initial launch if live `ISS-003` test succeeds; consider adding a `15s` `AbortController` timeout post-launch. Owner approval: Optional.
- **`PR-63-ADM-03` | Informational | Status: Verified**
  - *Evidence:* `src/utils/validation.ts:1-311`, `src/components/functional/AdmissionForm.ts:25-28, 171-380`.
  - *Impact:* Client-side validation covers all required fields, enums, lengths, and honeypot (`_website_hp`) cleanly; no environment variable is required because endpoint is in `placeholders.ts:224` (though moving to `VITE_ADMISSION_ENDPOINT` is an option if multiple environments are needed later).
  - *Recommended Action:* None for launch. Owner approval: No.

### 5. Security and Privacy
- **`PR-63-SEC-01` | High | Status: Verified**
  - *Evidence:* `src/content/placeholders.ts:237, 244` (`privacyPolicy.effectiveDate: '[Insert Date]'`, `termsOfAdmission.effectiveDate: '[Insert Date]'`), `PrivacyPage.ts`, `TermsPage.ts`.
  - *Impact:* Legal pages remain accessible via footer/direct URLs while displaying `[Insert Date]`, creating trust/compliance ambiguity if launched publicly without dates.
  - *Recommended Action:* Replace `[Insert Date]` with owner-approved effective dates (`DEC-005`) before public launch. Owner approval: Yes (`DEC-005`).
- **`PR-63-SEC-02` | Informational | Status: Verified**
  - *Evidence:* Source security scan across `src/`: `0` hardcoded secrets/API keys, `0` `eval()`/`localStorage`/`sessionStorage`, all `target="_blank"` links include `rel="noopener noreferrer"`, `AdmissionForm.ts` writes dynamic values via `.textContent` (no user-input XSS), `router/index.ts` `innerHTML` uses trusted static templates only, and `.gitignore:12-14` ignores `.env` / `.env.*`.
  - *Impact:* Clean client-side security posture.
  - *Recommended Action:* None (`PASS`). Owner approval: No.

### 6. Performance
- **`PR-63-PRF-01` | Informational | Status: Partially verified (Lab Only)**
  - *Evidence:* `npm run build` (`index-D0KFF9Ty.js` `74.26 kB` raw / `20.04 kB` gzip; `18` lazy route chunks), `47_PHASE_5E_5_FINAL_REGRESSION_REPORT.md` (`unused-javascript: 0 B`, Mobile LCP `1471ms` on `/`, `1953ms` on `/founder`).
  - *Impact:* Strong local lab baseline; production CDN `Cache-Control` headers and real-user CrUX/RUM metrics remain unverified until deployed.
  - *Recommended Action:* Verify `Cache-Control` headers on `/assets/*` after Vercel preview deploy. Owner approval: No.

### 7. Accessibility and Responsiveness
- **`PR-63-A11Y-01` | Low | Status: Partially verified (Automated PASS / Screen Reader Not Tested)**
  - *Evidence:* `47_` (`95/95` responsive `0px` overflow, `40/40` `axe-core` `0` violations), `49_` (`MobileNav.ts:42` `lang="bn"` fixed, `0` `axe-core` violations in EN/BN). Live NVDA/Narrator speech output and Safari/Firefox remain `NOT TESTED`.
  - *Impact:* Programmatic WCAG 2.1 AA compliance is verified; manual assistive-tech smoke check recommended pre-launch.
  - *Recommended Action:* Run 15-minute Windows Narrator + Edge/Safari check on staging preview. Owner approval: No.

### 8. Operational Readiness
- **`PR-63-OPS-01` | High | Status: Verified (Uncommitted State)**
  - *Evidence:* `git status --short` shows all Phase 1–6.2B changes sit uncommitted/unpushed (`DEC-007`).
  - *Impact:* Vercel Git integration cannot deploy the verified codebase until a clean release commit/push is authorized, and no Git commit tag exists for instant rollback.
  - *Recommended Action:* Authorize Git commit/push (`DEC-007`) after pre-launch content/legal sync, then deploy to Vercel preview. Owner approval: Yes (`DEC-007`).

---

## D. Production Blocker Register

- **Genuine Deployment Blockers (Must resolve before public launch):**
  1. `PR-63-ADM-01` (`ISS-003`): Live Google Apps Script endpoint unverified from browser on deployed origin.
  2. `PR-63-OPS-01` (`DEC-007`): Local working tree uncommitted; Git release commit & Vercel deployment unauthorized.
  3. `PR-63-RT-01`: Live Vercel `vercel.json` SPA rewrite behavior unverified until preview deployment.
- **Important Pre-Launch Conditions:**
  1. `PR-63-SEC-01` (`DEC-005`): Replace `[Insert Date]` in `placeholders.ts:237, 244` and re-add legal routes to `sitemap.xml` if published.
  2. `PR-63-A11Y-01`: 15-minute manual Windows Narrator + Safari/Edge smoke check.
- **Post-Launch Improvements:**
  1. `PR-63-ADM-02`: Add `AbortController` timeout on `admissionService.ts` `fetch`.
  2. `PR-63-BD-02` / `PR-63-BD-03`: Optional `sourcemap: false` in `vite.config.ts` and `DEC-003` (`scifinity-logo.png` exclusion).
  3. `PR-63-SEO-01`: Optional edge/prerender per-route OG tags + privacy-safe analytics/RUM.
- **Owner Decisions Required:** `ISS-003` (live GAS test window), `DEC-007` (Git commit/push & Vercel deploy), `DEC-005` (legal effective dates), `DEC-003` (optional post-launch logo exclusion).

---

## E. Deployment Checklist

| Check | Status | Notes |
| :--- | :---: | :--- |
| Local production build (`npm run build`) | **PASS** | `54` modules, `2.12s`, `134/134` QA |
| Route verification (local `vite preview`) | **PASS** | All `19` canonical routes + `/programs/admission-test` redirect |
| Static asset verification (`dist/assets/*`, `favicon.png`, `og-image.png`) | **PASS** | Byte-identical, `0` console 404s |
| Vercel configuration (`vercel.json`) | **PASS** | Valid JSON SPA rewrite; live edge behavior `NOT VERIFIED` |
| Environment variables | **NOT APPLICABLE** | No `.env` required; GAS URL in `placeholders.ts:224` |
| Domain configuration (`https://scifinity.vercel.app`) | **PASS (Repo)** | `robots.txt`, `sitemap.xml`, `index.html` aligned; live DNS/Vercel `NOT VERIFIED` |
| Admission endpoint (`ISS-003`) | **NOT VERIFIED** | Requires controlled live test on Vercel preview |
| SEO and sitemap (`16` non-legal routes) | **PASS** | Verified in `qa-test.ts` (`134/134`) |
| Privacy and legal readiness (`DEC-005`) | **OWNER DECISION** | `[Insert Date]` placeholders active |
| Post-deployment smoke tests | **NOT VERIFIED** | Pending Vercel preview/production deploy |
| Rollback readiness (`DEC-007`) | **OWNER DECISION** | Timestamped scratch backups exist; Git commit/tag pending `DEC-007` |

---

## F. Recommended Next Phase

**Recommended Next Package: Phase 6.4A — Legal Date Synchronization (Optional Pre-Deploy) or Phase 6.4B — Controlled Git Commit & Vercel Preview Verification**

- **If legal effective dates (`DEC-005`) are ready:**
  - *Files:* `src/content/placeholders.ts` (`L237, L244`), `public/sitemap.xml` (add `/privacy`, `/terms`, `/legal` if approved), `src/qa-test.ts`.
  - *Objective:* Replace `[Insert Date]` and include legal routes in `sitemap.xml`.
  - *Owner Approval:* `DEC-005`.
- **Otherwise (Deployment & Live Integration Verification — Recommended Immediate Operational Step):**
  - *Files:* None (Git commit/push + Vercel preview deploy + 1 controlled `[TEST — DELETE]` GAS form submission).
  - *Objective:* Verify `vercel.json` rewrites, `Cache-Control` headers, `favicon.png`/`og-image.png` on `https://*.vercel.app`, and live Google Apps Script submission (`ISS-003`) prior to public launch.
  - *Risks:* Low (preview URL only; test row deleted after verification).
  - *Owner Approvals:* **`DEC-007`** (Git commit/push & Vercel preview deploy) and **`ISS-003`** (live GAS test submission).
