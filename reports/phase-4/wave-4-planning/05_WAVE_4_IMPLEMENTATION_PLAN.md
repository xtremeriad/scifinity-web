# 05 — Wave 4 Implementation Plan

**Date:** 2026-12-07  
**Mode:** READ-ONLY Planning (Implementation NOT started)  
**Scope:** `/vault` and `/collaboration`

---

## 1. Expected Files to Create / Modify (Upon Owner Authorization)

| File | Action | Purpose |
| :--- | :--- | :--- |
| `src/styles/wave4.css` | Create | Scoped Wave 4 editorial styles (`.proto-vault*`, `.proto-collaboration*`, `.proto-w4-*`) |
| `src/styles/main.css` | Modify (`+1/-0`) | Import `./wave4.css` |
| `src/pages/VaultPage.ts` | Modify | Editorial repository layout, accessible filter bar, `#vaultEmptyState`, honest `PLANNED` charter |
| `src/pages/CollaborationPage.ts` | Modify | Condensed editorial dossier for SCIFINITY + Adyanta + Student Creative Roles preserving all EN/BN copy & QA strings |
| `src/router/index.ts` | Conditional Modify (`W4-D1`) | Add `aria-pressed`, live result count update, and `#vaultEmptyState` toggle inside `applyVaultFilter()` (lines `433–468`) |

---

## 2. Sequenced Implementation Tasks

### Task 1 — Wave 4 Stylesheet (`src/styles/wave4.css` + `src/styles/main.css`)
- Author scoped styles for `.proto-vault` and `.proto-collaboration`, `:focus-visible`, `[lang="bn"]` optical line-height (`1.78`), and `@media (prefers-reduced-motion: reduce)`.

### Task 2 — `/vault` (`src/pages/VaultPage.ts` + optional `router/index.ts` `applyVaultFilter`)
- Refactor hero, filter bar, `#vaultGrid` resource entries (preserving `.card` selector on items for `router/index.ts` compatibility), `#vaultEmptyState` for `Board Questions & Solutions (Planned)`, `PLANNED` charter (`StatusBadge.ts`), and dark CTA.
- Replace misleading `Free Access →` link-styled footer text with honest guide metadata (`Open Guide · ${res.readTime}`).

### Task 3 — `/collaboration` (`src/pages/CollaborationPage.ts`)
- Refactor all 4 bands (Hero + Academic Partnerships, Adyanta Overview + `4`-product hairline catalog + QR + Independent Notice, Student Creative Collaboration roles/benefits/guardian charter/5-step workflow, and Final Dark CTA) into clean editorial ledgers and splits while preserving **100%** of `isBn` strings and `qa-test.ts` assertions.

---

## 3. Verification Requirements (Post-Implementation)

1. `npx tsc --noEmit` (`0` errors)
2. `npm run build` (clean production bundle)
3. `npx tsx src/qa-test.ts` (`135/135` assertions passing)
4. Browser verification of `/vault` and `/collaboration` at `1440×900` and `390×844`:
   - `HTTP 200`, `0` console/page errors, `0 px` horizontal overflow
   - Interactive `.vault-filter-btn` filtering (`All Resources` → `6`, `Study Tips` → `1`, `Board Questions & Solutions (Planned)` → `0` + visible `#vaultEmptyState`, `?cat=` query pre-selection)
   - `/collaboration` EN & BN rendering, `adyanta-social-qr.png` loaded (`HTTP 200`), all external WhatsApp/mailto links intact
   - Visible `:focus-visible` outlines via Tab navigation & WCAG AA contrast
   - Runtime `prefers-reduced-motion: reduce` (note: mark `NOT VERIFIED` if `page.emulateMedia()` remains blocked in sandbox)
5. Regression checks at `1440×900` across Phase 3 (`/`, `/system`, `/programs/hsc`) and Waves 1–3 (`/admission`, `/programs*`, `/connect`, `/locations`, `/founder`, `/why-scifinity`, `/golden-seat`, `/success`).
6. Protected asset `SHA-256` checksums (`5/5`).
7. Full-page sequential screenshots at `1440×900` and `390×844` for both routes.
