# 07 — Proposed Release-Scope Manifest (Phase 5.2 Planning Only)

**Date:** 2026-12-07  
**Status:** Planning Manifest Only (Zero files staged; no commit executed)  
**Target Branch:** `release/preview-v2` (from `02fc4407ebaafb0e60a8aca311ed67659810bd68`)

---

## 1. Application Changes Expected to Be Committed (27 Tracked Modified Files)

- **Build Configuration (Phase 5.2):**
  - `vite.config.ts` (`EXCLUDED_PUBLIC_ASSETS` additions + `build.sourcemap: false`)
- **Global & Signature Components (Phase 3 / 3.2 / Wave 1):**
  - `src/components/global/Footer.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts`
  - `src/components/signature/HeroVisual.ts`, `src/components/signature/LearningSystemFlow.ts`, `src/components/signature/SemicircularClassroom.ts`, `src/components/signature/DebuggingFlow.ts`, `src/components/signature/TenMinuteBridge.ts`
- **Page Controllers (Phase 3 + Phase 4 Waves 1–4):**
  - Phase 3: `src/pages/HomePage.ts`, `src/pages/SystemPage.ts`, `src/pages/HscProgramPage.ts`
  - Wave 1: `src/pages/AdmissionPage.ts`, `src/pages/ProgramsPage.ts`, `src/pages/SscProgramPage.ts`, `src/pages/AdmissionProgramPage.ts`, `src/pages/FinalSprintPage.ts`
  - Wave 2: `src/pages/ConnectPage.ts`, `src/pages/LocationsPage.ts`
  - Wave 3: `src/pages/FounderPage.ts`, `src/pages/WhyScifinityPage.ts`, `src/pages/GoldenSeatPage.ts`, `src/pages/SuccessPage.ts`
  - Wave 4: `src/pages/VaultPage.ts`, `src/pages/CollaborationPage.ts`
- **Router & Master Stylesheet:**
  - `src/router/index.ts`, `src/styles/main.css`

---

## 2. New Stylesheets Expected to Be Committed (4 Untracked Files)

- `src/styles/editorial.css`
- `src/styles/wave2.css`
- `src/styles/wave3.css`
- `src/styles/wave4.css`

---

## 3. Relevant Markdown Documentation to Retain

- `PROJECT_HANDOVER.md`
- `PROJECT_AUDIT/*.md`
- `reports/design-blueprint/*.md`
- `reports/phase-3/*.md`, `reports/phase-3/implementation/*.md`
- `reports/phase-4/*.md`, `reports/phase-4/implementation/*.md`, `reports/phase-4/wave-3-planning/*.md`, `reports/phase-4/wave-4-planning/*.md`
- `reports/phase-5/*.md`
- `reports/phase-6/*.md`

---

## 4. Screenshots, ZIPs & Generated Review Artifacts to Exclude from Release Commit

*(Preserved locally in the workspace; excluded from Git commit allowlist)*
- `reports/phase-3/**/screenshots/**` (all `.png` review captures)
- `reports/phase-4/screenshots/**`, `reports/phase-4/implementation/screenshots/**`, `reports/phase-4/wave-4-planning/screenshots/**` (all `.png` review captures)
- `reports/phase-4/implementation/SCIFINITY_Wave2_Full_Visual_Review.zip`
- `reports/phase-4/implementation/SCIFINITY_Wave3_Full_Visual_Review.zip`
- `reports/phase-4/implementation/SCIFINITY_Wave4_Full_Visual_Review.zip`

---

## 5. Untracked Candidate Signature Asset to Exclude

- `public/assets/founder-signature-transparent-candidate.png` (`138,490` bytes) — leave untouched locally; exclude from release commit (already excluded from `dist/` by `vite.config.ts`).

---

## 6. Protected Files & Assets That Must Remain Unchanged

- `src/content/**` (all English & Bengali content files, `placeholders.ts`, `site-config.ts`)
- `src/components/functional/AdmissionForm.ts`, `src/services/admissionService.ts`
- `src/pages/LegalPage.ts`, `src/pages/PrivacyPage.ts`, `src/pages/TermsPage.ts`
- Protected master & brand assets in `public/assets/`: `founder.jpg`, `founder.png`, `scifinity-logo.png`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`, `adyanta-social-qr.png`, `scifinity-social-qr.png`, `favicon.png`, `og-image.png`, `founder-web.jpg`, `founder-signature-transparent-candidate-v2.png`
- `package.json`, `package-lock.json`, `tsconfig.json`, `vercel.json`, `index.html`, `public/robots.txt`, `public/sitemap.xml`
