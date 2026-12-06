# 02 — Change Inventory Since `02fc440` (Phase 5.1)

**Date:** 2026-12-07  
**Baseline Commit:** `02fc4407ebaafb0e60a8aca311ed67659810bd68` (`release/preview-v2`)  

---

## 1. Classification of All Working-Tree Changes (Verified)

### A. Phase 3 Redesign & Phase 3.2 Global Shell
- **Modified:** `src/pages/HomePage.ts`, `src/pages/SystemPage.ts`, `src/pages/HscProgramPage.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts`, `src/components/global/Footer.ts`, `src/components/signature/HeroVisual.ts`, `src/components/signature/LearningSystemFlow.ts`, `src/components/signature/SemicircularClassroom.ts`, `src/components/signature/DebuggingFlow.ts`, `src/components/signature/TenMinuteBridge.ts`, `src/styles/main.css`, `src/router/index.ts`.
- **Added:** `src/styles/editorial.css`.

### B. Phase 4 Wave 1 (Conversion & Academic Tracks)
- **Modified:** `src/pages/AdmissionPage.ts`, `src/pages/ProgramsPage.ts`, `src/pages/SscProgramPage.ts`, `src/pages/AdmissionProgramPage.ts`, `src/pages/FinalSprintPage.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts` (`Resources` label alignment).

### C. Phase 4 Wave 2 (Connect & Locations)
- **Modified:** `src/pages/ConnectPage.ts`, `src/pages/LocationsPage.ts`, `src/styles/main.css`.
- **Added:** `src/styles/wave2.css`.

### D. Phase 4 Wave 3 (Founder, Why SCIFINITY, Golden Seat, Success)
- **Modified:** `src/pages/FounderPage.ts`, `src/pages/WhyScifinityPage.ts`, `src/pages/GoldenSeatPage.ts`, `src/pages/SuccessPage.ts`, `src/styles/main.css`.
- **Added:** `src/styles/wave3.css`.

### E. Phase 4 Wave 4 (Vault & Collaboration)
- **Modified:** `src/pages/VaultPage.ts`, `src/pages/CollaborationPage.ts`, `src/router/index.ts` (`applyVaultFilter`), `src/styles/main.css`.
- **Added:** `src/styles/wave4.css`.

### F. Documentation, Audits & Visual Review Artifacts (Untracked)
- `PROJECT_AUDIT/**` (historical audit/Phase 5–6 docs)
- `PROJECT_HANDOVER.md`
- `reports/**` (design blueprints, Phase 3, Phase 4 Waves 1–4 plans/reports/screenshots/ZIPs, Phase 5, Phase 6)

### G. Untracked Asset Outside `src/` & `reports/`
- `public/assets/founder-signature-transparent-candidate.png` (`138,490` bytes) — **Reported by previous project records / Verified in `vite.config.ts`:** explicitly excluded from `dist/` by `filteredPublicCopyPlugin()`; active codebase uses `founder-signature-transparent-candidate-v2.png`. **Requires owner decision** on whether to ignore/clean up before commit.

### H. Deferred Firebase / CMS / Admin Work
- **Verified:** **Zero** Firebase/CMS/Admin files exist in the current `release/preview-v2` working tree. Those changes live exclusively on remote branch `origin/main` (`4a93129`) and `origin/ai/website-audit` (`f6609bd`).
