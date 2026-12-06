# SCIFINITY — Phase 6.4 Stage 2B: Complete Release Manifest

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **STRICT READ-ONLY INSPECTION — ZERO GIT OR DEPLOYMENT OPERATIONS EXECUTED**

---

## 1. Executive Summary

- **Proposed Branch:** `release/preview-v2` branched from local `main` at `86a0d62eb6d90c6a87bca17d8f2b45ed7e5ef08f` (excluding `origin/main` commit `4a93129a19465bf0a385238479380b29c66bc49c`).
- **Exact Reconciled Release Commit Counts:** **`42` files** (`33` modified + `9` added + `0` deleted).
- **Working-Tree Deletions Excluded:** `public/assets/founder.jpg` and `public/assets/founder.png` (`D` in local working tree) are **not** staged/committed, preserving their `86a0d62` blobs in `release/preview-v2`.
- **Deferred Work & Protected Master Logo:** Zero Firebase/CMS/Admin/`4a93129` changes are included; `public/assets/scifinity-logo.png` (`20,738,057` B) is untouched.

---

## 2. Git Baseline & Current State

- **Current Branch:** `main` (`* main 86a0d62 [origin/main: behind 1] Redesign SCIFINITY website`)
- **Current `HEAD` Full Hash:** `86a0d62eb6d90c6a87bca17d8f2b45ed7e5ef08f` (matches `86a0d62`)
- **Local `origin/main` Hash:** `4a93129a19465bf0a385238479380b29c66bc49c` (remains divergence point)
- **Staged Changes:** None (`0` files staged)
- **Unstaged Tracked Changes:** `35` (`33` modified `M`, `2` deleted `D`)
- **Untracked Files:** Present (`PROJECT_AUDIT/`, `reports/`, `PROJECT_HANDOVER.md`, `vercel.json`, `2` pages, `7` `public/assets/*.{png,jpg,webp}`)

---

## 3. Complete Modified-File List (`33` Files)

| # | Relative Path | Change Summary | Inclusion Reason | Scope / Decision | Impact Area |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `index.html` | Added static `favicon.png`, `canonical`, `og:*`, `twitter:*` tags | Phase 6.2B static metadata | Approved (`6.2B`) | Metadata / SEO |
| 2 | `public/robots.txt` | Updated `Sitemap:` URL to `https://scifinity.vercel.app/sitemap.xml` | Phase 6.2A domain alignment | Approved (`6.2A`) | SEO / Crawl |
| 3 | `public/sitemap.xml` | Updated domain to `scifinity.vercel.app`; 16 non-legal canonical routes | Phase 6.2A sitemap sync | Approved (`6.2A`) | SEO / Crawl |
| 4 | `vite.config.ts` | Build-only `filteredPublicCopyPlugin` excluding 2 superseded signatures | Phase 5E-4 Pkg D | Approved (`5E-4D`) | Build Config |
| 5 | `src/qa-test.ts` | Expanded QA suite to `135` assertions (schedules, Vercel, sitemap, metadata, footer) | Phases 5–6.4 QA coverage | Approved (`6.1A–6.4`) | Testing |
| 6 | `src/router/index.ts` | Focus/announcer, `/programs/admission-test` redirect, 18 lazy routes, race/error guards | Phases 5B, 5E-1/3/4C | Approved | Functionality |
| 7 | `src/state/store.ts` | Keeps `<html lang="en">` on language switch; scoped `lang="bn"` | Phase 5D-1 (`A11Y-004`) | Approved | Functionality / A11y |
| 8 | `src/utils/validation.ts` | Runtime 7-field admission form validation & length limits | Phase 5B / QA | Approved | Functionality |
| 9 | `src/components/functional/AdmissionForm.ts` | `<fieldset>`/`<legend>`, `#charCount` `aria-describedby`, `bindAdmissionFormEvents()` | Phases 5D-1, 5E-1, 5E-4C | Approved | Functionality / A11y |
| 10 | `src/components/global/Footer.ts` | Dark logo (`120×120`), lazy loading, removed `/privacy` & `/terms` links | Phases 5C-2, 5E-4B, 6.4-2A | Approved | UI / Legal Contain |
| 11 | `src/components/global/Header.ts` | C4 wordmark (`85.4×18` px), `lang="bn"` + `aria-pressed` on toggle | Phases 5C-2, 5E-1 | Approved | UI / A11y |
| 12 | `src/components/global/MobileNav.ts` | C4 wordmark, ARIA drawer attributes, `lang="bn"` on Bangla button | Phases 5B, 5C-2, 5E-5 | Approved | UI / A11y |
| 13 | `src/components/signature/LearningSystemFlow.ts` | Design/a11y polish from Phase 5 | Phase 5 | Approved | UI / Styling |
| 14 | `src/components/signature/SemicircularClassroom.ts` | SVG height / responsive polish | Phase 5B | Approved | UI / Styling |
| 15 | `src/components/signature/StudentDevelopmentPath.ts` | Design/a11y polish from Phase 5 | Phase 5 | Approved | UI / Styling |
| 16 | `src/components/signature/TenMinuteBridge.ts` | Design/a11y polish from Phase 5 | Phase 5 | Approved | UI / Styling |
| 17 | `src/content/en/locations.ts` | Synchronized Uttara & Patuatuli `batches` to `DEC-001` schedule | Phase 6.1A-2 | Approved (`DEC-001`) | Content |
| 18 | `src/content/placeholders.ts` | V2 signature path, `DEC-001` schedules, GAS endpoint | Phases 5C-2, 6.1A-2 | Approved | Content / Config |
| 19 | `src/content/site-config.ts` | Synchronized `BATCHES` & `LOCATIONS` to `DEC-001` schedule | Phase 6.1A | Approved (`DEC-001`) | Content / Config |
| 20 | `src/pages/AdmissionPage.ts` | Heading hierarchy / polish | Phase 5D-1 | Approved | Content / A11y |
| 21 | `src/pages/CollaborationPage.ts` | BN `<h1>` `"সহযোগিতা ও অংশীদারত্ব"`, Pathway 2 `#6C3FD1`, lazy Adyanta QR | Phases 5E-2, 5E-4A/B | Approved | Content / A11y |
| 22 | `src/pages/FounderPage.ts` | V2 signature, `fetchpriority="high"` + `320×400` portrait | Phases 5C-2, 5E-4B | Approved | UI / Perf |
| 23 | `src/pages/HomePage.ts` | Heading hierarchy, removed BN `[TRANSLATION_REQUIRED]` banner, lazy Sec 07 portrait | Phases 5D-1, 5E-2, 5E-4B | Approved | Content / Perf |
| 24 | `src/pages/HscProgramPage.ts` | Heading hierarchy / polish | Phase 5D-1 | Approved | UI / A11y |
| 25 | `src/pages/SscProgramPage.ts` | Heading hierarchy / polish | Phase 5D-1 | Approved | UI / A11y |
| 26 | `src/pages/SuccessPage.ts` | Heading hierarchy / polish | Phase 5D-1 | Approved | UI / A11y |
| 27 | `src/pages/SystemPage.ts` | Heading hierarchy / polish | Phase 5D-1 | Approved | UI / A11y |
| 28 | `src/pages/VaultPage.ts` | Heading hierarchy / `?cat=` filter support | Phases 5B, 5D-1 | Approved | UI / Functionality |
| 29 | `src/pages/WhyScifinityPage.ts` | V2 signature path + heading polish | Phases 5C-2, 5D-1 | Approved | UI / Brand |
| 30 | `src/styles/components.css` | C4 header, drawer, `:focus-visible`, `.badge-teal` `#065B64` | Phases 5B, 5C-1/2, 5E-4A | Approved | Styling / A11y |
| 31 | `src/styles/layout.css` | Responsive layout & mobile overflow fixes | Phase 5B / 5C | Approved | Styling |
| 32 | `src/styles/reset.css` | Base reset & reduced-motion support | Phase 5C-1 | Approved | Styling |
| 33 | `src/styles/typography.css` | Typography & responsive scale polish | Phase 5C | Approved | Styling |

---

## 4. Complete Added-File List (`9` Files)

| # | Relative Path | Type | Purpose | Required for Preview? | New Asset / Content? | Owner Approved? |
| :---: | :--- | :---: | :--- | :---: | :--- | :---: |
| 1 | `vercel.json` | Config (JSON) | Vercel SPA rewrite `/(.*) -> /index.html` | Yes | Config only | Yes (`6.2A`) |
| 2 | `src/pages/FinalSprintPage.ts` | Page TS | Canonical `/programs/final-sprint` page | Yes | Approved `en/programs.ts` copy | Yes (`5E-3`) |
| 3 | `src/pages/LegalPage.ts` | Page TS | Canonical `/legal` landing page | Yes | Neutral links to `/privacy`, `/terms` | Yes (`5E-3`) |
| 4 | `public/assets/favicon.png` | Image (PNG) | `512×512` interim favicon | Yes | Supplied interim asset | Yes (`6.2B`) |
| 5 | `public/assets/og-image.png` | Image (PNG) | `1200×630` interim social preview | Yes | Supplied interim asset | Yes (`6.2B`) |
| 6 | `public/assets/founder-web.jpg` | Image (JPEG) | Web-optimized `1200×1500` founder portrait | Yes | Approved web variant | Yes (Phase 5) |
| 7 | `public/assets/founder-signature-transparent-candidate-v2.png` | Image (PNG) | Approved V2 transparent founder signature | Yes | Approved V2 asset | Yes (`5C-2`) |
| 8 | `public/assets/scifinity-logo-web.webp` | Image (WebP) | Web-optimized light brand logo | Yes | Approved web variant | Yes (Phase 5) |
| 9 | `public/assets/scifinity-logo-dark-web.webp` | Image (WebP) | Web-optimized dark footer logo | Yes | Approved web variant | Yes (`5C-2`) |

---

## 5. Deleted Tracked Files (`0` Proposed for Deletion / `2` Working-Tree Deletions Excluded)

- **Proposed for Deletion in Release Commit:** **`0` files.**
- **Working-Tree `D` Files Explicitly Excluded from Release Commit (`2` files):**
  - `public/assets/founder.jpg` — Deleted from working disk in an earlier phase (`HEAD` blob `c00d76d64227572d44bf85fbadc4367ce0100dde` still in `86a0d62`). Excluded from `git add` per Stage 2A owner instruction so its deletion is **not** committed.
  - `public/assets/founder.png` — Same as above (`HEAD` blob `c00d76d64227572d44bf85fbadc4367ce0100dde`). Excluded from `git add` so its deletion is **not** committed.

---

## 6. Excluded Untracked Files & Directories

- `public/assets/founder-signature-transparent-candidate.png` — Superseded V1 signature candidate (excluded from `dist/` by `vite.config.ts`).
- `PROJECT_AUDIT/` — Internal audit reports, screenshots, and JSON evidence (`00_`–`63_`).
- `reports/` — Phase 6 assessment and release reports (`reports/phase-6/64_`–`67_`).
- `PROJECT_HANDOVER.md` — Internal workspace handover documentation.

---

## 7. Relevant Gitignored Outputs

- `dist/` — Generated Vite production bundle (`npm run build`).
- `node_modules/` — Installed npm packages (`package-lock.json`).

---

## 8. Protected-File Verification & Hashes

- `public/assets/scifinity-logo.png`: **Present & Untouched** (`20,738,057` B, SHA-256 `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7`, `HEAD` blob `f1c0665a881f2dd5680df61c53565c2ebd6ace8c`).
- `public/assets/founder.jpg` & `public/assets/founder.png`: **Absent on working disk** (`Test-Path` = `False` due to prior-phase deletion), **preserved in `HEAD` (`86a0d62`)** (`git ls-tree` blob `c00d76d64227572d44bf85fbadc4367ce0100dde`, `61,267,414` B) and **excluded from the release commit**.
- Approved brand assets (`scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`, `founder-signature-transparent-candidate-v2.png`, `founder-web.jpg`) and approved content remain intact.

---

## 9. Deferred-Work Exclusion Findings

Read-only scan across all modified and added release files confirmed **`0` occurrences** of Firebase config, `firestore.rules`, `AdminDashboardPage`/`AdminBannersPage`/`AdminLoginPage`, `homepageBannerService`, `.scifinity/` governance files, deferred dependency changes, or any code from `4a93129`. *(2 regex hits on `.scifinity` were false positives matching `team.scifinity@gmail.com` and `facebook.com/team.scifinity`.)*

---

## 10. Release Consistency Checks

- Domain: `https://scifinity.vercel.app` (`robots.txt`, `sitemap.xml`, `index.html`) — **PASS**.
- Sitemap: Exact `16` approved non-legal routes; `/privacy`, `/terms`, `/legal`, `/programs/admission-test` excluded — **PASS**.
- Footer: Privacy & Terms links removed (`Footer.ts`); legal routes & pages preserved in `src/router/index.ts` & `src/pages/` — **PASS**.
- Batch Schedules: Synchronized across `site-config.ts`, `placeholders.ts`, `en/locations.ts`, and `qa-test.ts` (`135/135`) — **PASS**.
- Master Logo (`scifinity-logo.png`): Unchanged — **PASS**.
- Founder Portrait Originals (`founder.jpg`, `founder.png`): Preserved in `86a0d62` commit tree by excluding `D` entries from staging (**Note:** absent on working disk until restored if desired later).

---

## 11. Exact Proposed Commit Message

```text
chore(release): prepare SCIFINITY preview candidate
```

---

## 12. Proposed Git Command Sequence (For Owner Review Only — NOT Executed)

```powershell
# 1. Create dedicated preview branch from current local main (86a0d62)
git checkout -b release/preview-v2

# 2. Explicitly stage ONLY the 42 approved release files (no git add . / -A)
git add -- `
  index.html vercel.json vite.config.ts `
  public/robots.txt public/sitemap.xml `
  public/assets/favicon.png public/assets/og-image.png `
  public/assets/founder-web.jpg `
  public/assets/founder-signature-transparent-candidate-v2.png `
  public/assets/scifinity-logo-web.webp public/assets/scifinity-logo-dark-web.webp `
  src/qa-test.ts src/router/index.ts src/state/store.ts src/utils/validation.ts `
  src/components/functional/AdmissionForm.ts `
  src/components/global/Footer.ts src/components/global/Header.ts src/components/global/MobileNav.ts `
  src/components/signature/LearningSystemFlow.ts src/components/signature/SemicircularClassroom.ts `
  src/components/signature/StudentDevelopmentPath.ts src/components/signature/TenMinuteBridge.ts `
  src/content/en/locations.ts src/content/placeholders.ts src/content/site-config.ts `
  src/pages/AdmissionPage.ts src/pages/CollaborationPage.ts src/pages/FinalSprintPage.ts `
  src/pages/FounderPage.ts src/pages/HomePage.ts src/pages/HscProgramPage.ts `
  src/pages/LegalPage.ts src/pages/SscProgramPage.ts src/pages/SuccessPage.ts `
  src/pages/SystemPage.ts src/pages/VaultPage.ts src/pages/WhyScifinityPage.ts `
  src/styles/components.css src/styles/layout.css src/styles/reset.css src/styles/typography.css

# 3. Review staged diff & status before committing
git status --short
git diff --cached --stat

# 4. Commit with approved message
git commit -m "chore(release): prepare SCIFINITY preview candidate"

# 5. Push dedicated preview branch to GitHub (never main)
git push -u origin release/preview-v2

# 6. Deploy Vercel preview from release/preview-v2 (or via Vercel Git integration)
```

---

## 13. Outstanding Risks & Owner Decisions

1. **Uncommitted Working Tree Post-Commit:** Excluding `founder.jpg`/`founder.png` (`D`), `PROJECT_AUDIT/`, `reports/`, `PROJECT_HANDOVER.md`, and `founder-signature-transparent-candidate.png` means they remain in the local working tree after committing `release/preview-v2` (normal for explicit staging).
2. **Vercel Build on `release/preview-v2`:** Once pushed, Vercel's preview build must be verified for nested-route rewrites (`vercel.json`), static assets, and controlled live GAS testing (`ISS-003`) if separately authorized.
