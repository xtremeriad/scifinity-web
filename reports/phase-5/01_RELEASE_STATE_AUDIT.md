# 01 — Release-State Audit (Phase 5.1)

**Date:** 2026-12-07  
**Mode:** READ-ONLY Inspection  

---

## 1. Git State (Verified)

| Property | Verified State |
| :--- | :--- |
| **Current Branch** | `release/preview-v2` |
| **Upstream Tracking** | `origin/release/preview-v2` (in sync at HEAD `02fc440`) |
| **Current HEAD Commit** | `02fc4407ebaafb0e60a8aca311ed67659810bd68` (`02fc440 chore(release): prepare SCIFINITY preview candidate`) |
| **Staged Files** | **None (`0` files staged)** |
| **Modified Tracked Files** | `26` files (`src/components/global/*`, `src/components/signature/*`, `src/pages/*`, `src/router/index.ts`, `src/styles/main.css`) |
| **Deleted Tracked Files** | **None (`0`)** |
| **Untracked Files** | `src/styles/editorial.css`, `src/styles/wave2.css`, `src/styles/wave3.css`, `src/styles/wave4.css`, `public/assets/founder-signature-transparent-candidate.png`, `PROJECT_HANDOVER.md`, `PROJECT_AUDIT/**`, `reports/**` |
| **Ancestor Check** | `git merge-base --is-ancestor 02fc4407ebaafb0e60a8aca311ed67659810bd68 HEAD` → **exit `0`** (`02fc440` IS current `HEAD`) |

### Local & Remote Branches (Verified)
- `main`: `86a0d62` (`[origin/main: behind 1] Redesign SCIFINITY website`)
- `* release/preview-v2`: `02fc440` (`[origin/release/preview-v2] chore(release): prepare SCIFINITY preview candidate`)
- `remotes/origin/HEAD` → `origin/main`
- `remotes/origin/main`: `4a93129 feat: establish Firebase CMS and AI governance foundation`
- `remotes/origin/ai/website-audit`: `f6609bd feat: add CMS validation boundary`
- `remotes/origin/release/preview-v2`: `02fc440 chore(release): prepare SCIFINITY preview candidate`

### Recent Commits on `release/preview-v2` (`HEAD`) (Verified)
- `02fc440` `chore(release): prepare SCIFINITY preview candidate`
- `86a0d62` `Redesign SCIFINITY website`
- `4481d42` `Content-complete pre-design checkpoint`
- `49d8827` `Connect admission form to live API`
- `06cc545` `fix(vercel): untrack node_modules and dist, configure .gitignore for production deployment`
- `ed6342b` `Initial commit`

---

## 2. Branch Divergence Comparison (`02fc440` vs. `origin/main`) (Verified)

- **`origin/main` (`4a93129`):** Contains deferred Firebase CMS & Admin work (`firebase.json`, `firestore.rules`, `firestore.indexes.json`, `AdminBannersPage.ts`, `AdminDashboardPage.ts`, `AdminLoginPage.ts`, `src/services/firebase/*`, `homepageBannerService.ts`, `.scifinity/*`, `AGENTS.md`) and **deleted** `vercel.json`, `FinalSprintPage.ts`, `LegalPage.ts`, `favicon.png`, `og-image.png`, `founder-web.jpg`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`.
- **`release/preview-v2` (`02fc440` + uncommitted Phase 3/4 working tree):** Contains the complete, owner-accepted static Vanilla TypeScript + Vite editorial website across all `16` non-legal routes (`vercel.json`, `favicon.png`, `og-image.png`, all Phase 3 & Wave 1–4 pages/CSS intact).
- **Implication (**Requires owner decision**):** Merging `release/preview-v2` directly into `origin/main` without branch strategy would conflict across `40+` files and risk re-introducing or colliding with the deferred Firebase CMS branch.

---

## 3. Release Architecture Findings (Verified)

- **`package.json`:** `typescript: ^5.4.5`, `vite: ^5.2.11`; `build`: `tsc && vite build`. Zero unapproved dependencies.
- **`tsconfig.json`:** `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noEmit: true`.
- **`vite.config.ts`:**
  - `build.sourcemap: true` (emits `22` `.js.map` files into `dist/assets/`).
  - `filteredPublicCopyPlugin()` excludes only `assets/founder-signature.png` and `assets/founder-signature-transparent-candidate.png`. As a result, **`dist/assets/` currently includes `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`)** (`~143 MB` of unreferenced raw master files).
- **`vercel.json`:** Standard SPA rewrite `/(.*) -> /index.html`.
- **`public/robots.txt` & `public/sitemap.xml`:** Point to `https://scifinity.vercel.app/sitemap.xml` and all `16` approved non-legal canonical routes on `https://scifinity.vercel.app`.
- **Live Production (`https://scifinity.vercel.app`):** **Not verified** in Phase 5.1 (no live production fetch/deployment performed).
