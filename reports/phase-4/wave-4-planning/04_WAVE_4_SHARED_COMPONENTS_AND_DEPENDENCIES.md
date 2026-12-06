# 04 — Wave 4 Shared Components & Dependencies

**Date:** 2026-12-07  
**Mode:** READ-ONLY Planning  

---

## 1. Source & Style Dependency Map

| File / Component | Dependent Route(s) | Current Role | Planned Wave 4 Action |
| :--- | :--- | :--- | :--- |
| `src/pages/VaultPage.ts` | `/vault` | Renders hero, 6 filter buttons, 6 resource cards, `PLANNED` notice, dark CTA | Refactor to `.proto-vault` editorial layout; add `#vaultEmptyState` & `aria-pressed` / live count attributes. |
| `src/pages/CollaborationPage.ts` | `/collaboration` | Renders 4-section SCIFINITY + Adyanta bilingual page (`552` lines) | Refactor to `.proto-collaboration` editorial layout preserving 100% of EN/BN copy and `qa-test.ts` strings. |
| `src/styles/wave4.css` *(New)* | `/vault`, `/collaboration` | Does not exist yet | Create scoped Wave 4 stylesheet (`.proto-vault*`, `.proto-collaboration*`, `.proto-w4-*`). |
| `src/styles/main.css` | Global | Imports `tokens`, `reset`, `typography`, `layout`, `components`, `editorial`, `wave2`, `wave3` | Add `@import './wave4.css';` as last import. |
| `src/router/index.ts` (lines `433–468`) | `/vault` | Binds `.vault-filter-btn` clicks and `?cat=` pre-selection; toggles `.btn-primary`/`.btn-secondary` and `#vaultGrid .card` `display` | **Decision `W4-D1`:** Minimal enhancement to also toggle `aria-pressed`, update live count, and toggle `#vaultEmptyState` when `visibleCount === 0`. |
| `src/components/global/StatusBadge.ts` | `/vault` (and `/success`) | Renders `[PLANNED]` for `c.plannedExpansion.status` | Read-only; keep `renderStatusBadge(c.plannedExpansion.status)` intact. |
| `src/content/en/vault.ts` & `src/content/placeholders.ts` | `/vault`, `/collaboration` | Authoritative resource & contact data | **Read-only.** Zero edits. |
| `public/assets/adyanta-social-qr.png` | `/collaboration` | `314,595` bytes (`314.6 KB`) QR image | **Decision `W4-D3`:** Keep as-is or optimize in an explicitly authorized asset step. |

---

## 2. Protected Boundaries (Strictly Untouched)

- `src/content/**` (no copy edits or translations)
- `src/styles/editorial.css`, `src/styles/wave2.css`, `src/styles/wave3.css`
- `src/components/functional/AdmissionForm.ts`, `src/services/admissionService.ts`
- All `5` protected master assets (`founder.jpg`, `founder.png`, `scifinity-logo.png`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`)
- All completed Phase 3 and Wave 1–3 pages + deferred legal routes (`/legal`, `/privacy`, `/terms`)
