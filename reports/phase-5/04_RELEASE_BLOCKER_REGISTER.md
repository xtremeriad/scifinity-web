# 04 — Release Blocker Register (Phase 5.1)

**Date:** 2026-12-07  
**Mode:** READ-ONLY Inspection  

---

## Release Blockers & Decisions Register

| ID | Severity | Finding | Evidence Status | Owner Decision / Next Action Required |
| :-: | :---: | :--- | :--- | :--- |
| **RB-01** | **HIGH** | **All Phase 3 & Phase 4 Work Is Uncommitted** — `26` modified files and `4` new stylesheets (`editorial.css`, `wave2.css`–`wave4.css`) exist only in the local working tree on `release/preview-v2` (`02fc440`). | **Verified** | **Requires owner decision:** Authorize staging & committing the Phase 3–4 release cleanly on a release branch before any preview/production deploy. |
| **RB-02** | **HIGH** | **Branch Divergence with `origin/main` (`4a93129`)** — `origin/main` contains deferred Firebase CMS/Admin commits and deletes `vercel.json` + several public assets/pages. | **Verified** | **Requires owner decision:** Confirm deploying from `release/preview-v2` (or a new `release/v2` branch off `02fc440`) rather than merging with `origin/main`. |
| **RB-03** | **MEDIUM** | **Archival Master Files Copied to `dist/assets/` (`~143.3 MB`)** — `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`) are copied into `dist/assets/` by `vite.config.ts`. | **Verified** | **Requires owner decision:** Authorize excluding raw archival masters in `vite.config.ts` (`EXCLUDED_PUBLIC_ASSETS`) while keeping source files in `public/assets/` untouched, or accept `dist/` size on Vercel. |
| **RB-04** | **LOW–MED** | **Production Source Maps Enabled (`build.sourcemap: true`)** — `22` `.js.map` files emitted in `dist/assets/`. | **Verified** | **Requires owner decision:** Keep `sourcemap: true` for debugging or set `sourcemap: false` for production release. |
| **RB-05** | **MEDIUM** | **Runtime `prefers-reduced-motion: reduce` Emulation Unverified** — CSS rules exist in `editorial.css` and `wave2`–`wave4.css`, but runtime emulation was blocked in `webview_browser`. | **Not verified** | Run a standalone headless Playwright check before production promotion if strict accessibility sign-off is required. |
| **RB-06** | **MEDIUM** | **Live Admission Form `POST` & Live Production (`scifinity.vercel.app`) Unverified** — Deliberately omitted during Phase 4 to avoid mutating production data. | **Not verified** | Perform 1 controlled end-to-end test submission on a preview deployment or confirm prior `49d8827` production behavior. |
| **RB-07** | **LOW** | **Untracked Legacy Folders & Candidate Signature (`PROJECT_AUDIT/`, `reports/`, `founder-signature-transparent-candidate.png`)** — Need explicit `.gitignore` or commit-scope rules before committing. | **Verified** | **Requires owner decision:** Decide whether `PROJECT_AUDIT/`, `PROJECT_HANDOVER.md`, and `reports/` (including `~25+ MB` of review PNGs/ZIPs) should be committed, ignored, or excluded from release commits. |
