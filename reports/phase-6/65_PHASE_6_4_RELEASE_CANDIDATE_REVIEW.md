# SCIFINITY — Phase 6.4 Release Candidate Review & Controlled Release Preparation

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **STAGE 1 READ-ONLY PREPARATION — ZERO GIT, CONFIG, OR DEPLOYMENT OPERATIONS EXECUTED**

---

## 1. Executive Summary

Stage 1 inspection confirms that the SCIFINITY codebase is clean, passes `npm run build` (`54` modules, `285ms`) and `qa-test.ts` (`134/134`), contains zero secrets or credentials, and excludes `/privacy`, `/terms`, and `/legal` from `public/sitemap.xml` (and `dist/sitemap.xml`). A controlled **44-file Git release candidate** (`33` modified + `2` deleted legacy portraits + `9` new runtime/config/asset files) is defined below, excluding audit reports and the superseded V1 signature candidate. **No commit, push, or Vercel deployment has been performed.**

---

## 2. Legal-Page Containment Findings (Package A)

- **Sitemap Exclusion:** `public/sitemap.xml` and `dist/sitemap.xml` contain `0` references to `/privacy`, `/terms`, `/legal`, or `scifinity.edu.bd`.
- **Header & MobileNav:** Neither `Header.ts` nor `MobileNav.ts` links to `/privacy`, `/terms`, or `/legal`.
- **Footer (`src/components/global/Footer.ts:132-133`):** Renders links to `/privacy` (`Privacy Policy`) and `/terms` (`Terms & Conditions`) in the bottom legal bar.
- **Page Implementations (`PrivacyPage.ts:20`, `TermsPage.ts:20`, `LegalPage.ts`):** Both `/privacy` and `/terms` display `<strong>Effective Date:</strong> <span class="status-tag review">[Insert Date]</span>` (visibly marked as pending review, **not** presented as approved dates). `LegalPage.ts` neutrally links to `/privacy` and `/terms`.
- **Containment Assessment:** Legal pages are properly excluded from `sitemap.xml` and clearly flagged `[Insert Date]` for the **Vercel preview** release. *(If the owner wishes to hide `Footer.ts:132-133` links before public launch while legal dates remain unresolved, a separate 2-line `Footer.ts` edit can be authorized later; no edits were made here.)*

---

## 3. Current Git State (Package B)

- **Branch & `HEAD`:** `main` at `86a0d62` (`Redesign SCIFINITY website`), `[origin/main: behind 1]`.
  - *Important:* `origin/main` (`4a93129`) contains deferred Firebase/CMS/admin branch work (`DEC-006`). **Do NOT pull or merge `origin/main` into this release candidate.**
- **Working Tree Summary:** `33` modified (`M`), `2` deleted (`D`: `founder.jpg` & `founder.png`), and `13` untracked (`??`) items (`10` files + `PROJECT_AUDIT/`, `reports/`, `PROJECT_HANDOVER.md`).
- **Secrets / Sensitive Data Check:** Zero API keys, credentials, or `.env` files in the candidate.

---

## 4. Proposed Release File Manifest (`44` Files)

### A. Modified Tracked Files (`33` files)
- Root & Public (`3`): `index.html`, `public/robots.txt`, `public/sitemap.xml`
- Build & QA (`2`): `vite.config.ts`, `src/qa-test.ts`
- Core Router, State & Utils (`3`): `src/router/index.ts`, `src/state/store.ts`, `src/utils/validation.ts`
- Components (`8`): `src/components/functional/AdmissionForm.ts`, `src/components/global/Footer.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts`, `src/components/signature/LearningSystemFlow.ts`, `src/components/signature/SemicircularClassroom.ts`, `src/components/signature/StudentDevelopmentPath.ts`, `src/components/signature/TenMinuteBridge.ts`
- Content (`3`): `src/content/en/locations.ts`, `src/content/placeholders.ts`, `src/content/site-config.ts`
- Pages (`10`): `src/pages/AdmissionPage.ts`, `src/pages/CollaborationPage.ts`, `src/pages/FounderPage.ts`, `src/pages/HomePage.ts`, `src/pages/HscProgramPage.ts`, `src/pages/SscProgramPage.ts`, `src/pages/SuccessPage.ts`, `src/pages/SystemPage.ts`, `src/pages/VaultPage.ts`, `src/pages/WhyScifinityPage.ts`
- Styles (`4`): `src/styles/components.css`, `src/styles/layout.css`, `src/styles/reset.css`, `src/styles/typography.css`

### B. Deleted Oversized Legacy Assets (`2` files)
- `public/assets/founder.jpg` (`61.27 MB` → replaced by `founder-web.jpg`)
- `public/assets/founder.png` (`61.27 MB` → replaced by `founder-web.jpg`)

### C. New Untracked Files Included (`9` files)
- `vercel.json` (Vercel SPA rewrite)
- `src/pages/FinalSprintPage.ts`, `src/pages/LegalPage.ts` (Stage 5E-3 canonical routes)
- `public/assets/favicon.png`, `public/assets/og-image.png`, `public/assets/founder-web.jpg`, `public/assets/founder-signature-transparent-candidate-v2.png`, `public/assets/scifinity-logo-web.webp`, `public/assets/scifinity-logo-dark-web.webp` (6 active assets)

---

## 5. Excluded Files & Reasons (`4` Untracked Items + Gitignored Outputs)

| Excluded Item | Reason for Exclusion |
| :--- | :--- |
| `public/assets/founder-signature-transparent-candidate.png` | Superseded V1 signature candidate (excluded from `dist/` by `vite.config.ts`). |
| `PROJECT_AUDIT/` | Internal audit reports and verification JSON evidence (non-runtime). |
| `reports/` | Phase 6 assessment and release review reports (non-runtime). |
| `PROJECT_HANDOVER.md` | Internal workspace handover documentation (non-runtime). |
| `dist/`, `node_modules/` | Generated build/dependency outputs already excluded by `.gitignore`. |

---

## 6. Pre-Release Build & QA Results (Package D)

- **`npm run build` (`tsc && vite build`):** **PASS** (`54` modules, `built in 285ms`, exit `0`).
  - `dist/assets/` contains `54` expected files (`1` CSS, `22` JS chunks, `22` `.js.map`, `9` public images including `favicon.png`, `og-image.png`, and `scifinity-logo.png`).
  - `dist/sitemap.xml` & `dist/robots.txt`: `0` occurrences of `scifinity.edu.bd`, `/privacy`, `/terms`, or `/legal`.
- **`node --experimental-strip-types src/qa-test.ts`:** **PASS** (**`134 PASSED, 0 FAILED`**).

---

## 7. Vercel Preview Deployment Requirements (Package C)

- **Framework Preset:** Vite (`package.json` `"build": "tsc && vite build"`, Output Directory: `dist`).
- **SPA Rewrite:** `vercel.json` (`"source": "/(.*)"` → `"destination": "/index.html"`).
- **Environment Variables:** None required (`admissionEndpoint` is configured in `src/content/placeholders.ts:224`).
- **Owner Actions Required for Preview:**
  1. Authorize staging & commit of the `44`-file release candidate (without merging `origin/main` `4a93129`!).
  2. Authorize deploying a **Vercel Preview** (e.g., via `npx vercel` preview or pushing a dedicated release/preview branch to GitHub if Vercel Git integration is connected to `main` — note pushing directly to `origin/main` would require resolving the `1`-commit divergence `4a93129` per `DEC-006`!).

---

## 8. Outstanding Risks & Owner Decisions

- **Divergent `origin/main` (`4a93129` — `DEC-006`):** Local `main` is behind `origin/main` by `1` commit containing deferred Firebase/CMS/admin code. Pushing `main` directly without a separate preview branch (e.g., `release/preview-v2`) or explicit `DEC-006` decision would be rejected by fast-forward or risk overwriting remote history.
- **Unverified Live GAS Endpoint (`ISS-003`):** Must be tested with 1 controlled submission on the Vercel preview URL before public launch.
- **Legal Dates (`DEC-005`):** `/privacy` and `/terms` retain `[Insert Date]`.

---

## 9. Proposed Commit Message

```text
chore(release): prepare SCIFINITY v2.0 release candidate for Vercel preview

- Apply Phase 1-5E UI, accessibility (WCAG 2.1 AA), and routing fixes
- Optimize image loading, route-level JS code-splitting, and dist asset filtering
- Synchronize approved batch schedules across site-config, placeholders, and locations
- Add vercel.json SPA rewrite, update robots.txt and 16-route sitemap.xml for scifinity.vercel.app
- Integrate static favicon.png, og-image.png, and canonical/OG/Twitter metadata in index.html
- Expand automated QA suite to 134 assertions
```

---

## 10. Exact Operations Upon Owner Approval (Stage 2)

1. Confirm target branch strategy (`release/preview-v2` branch vs `main` handling around `origin/main` `4a93129`).
2. `git add` only the `44` manifest files (excluding `PROJECT_AUDIT/`, `reports/`, `PROJECT_HANDOVER.md`, and `founder-signature-transparent-candidate.png`).
3. `git commit` with the approved commit message.
4. Push / deploy **Vercel Preview** (non-production) and run preview smoke tests (`200` on nested routes, static assets, and `ISS-003` if separately authorized).
