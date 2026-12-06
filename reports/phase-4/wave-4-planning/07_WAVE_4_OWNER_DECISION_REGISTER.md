# 07 — Wave 4 Owner Decision Register

**Date:** 2026-12-07  
**Status:** **OPEN — Awaiting Owner Decisions Before Wave 4 Implementation**

---

## Unresolved Decisions Requiring Owner Approval

| ID | Topic | Context & Evidence | Options | Recommendation |
| :-: | :--- | :--- | :--- | :--- |
| **W4-D1** | **Enhancing `applyVaultFilter()` in `src/router/index.ts` for `aria-pressed`, Live Count & Empty State** | Currently `src/router/index.ts:433–468` toggles `.btn-primary`/`.btn-secondary` and `#vaultGrid .card` `display`, leaving `Board Questions & Solutions (Planned)` completely blank (`0` cards, no message) and lacking `aria-pressed` / `aria-live`. | **Option A (Recommended):** Approve a targeted enhancement to `applyVaultFilter()` in `src/router/index.ts` to toggle `aria-pressed`, update a `#vaultResultCount` `aria-live="polite"` label, and show `#vaultEmptyState` + a 1-click reset button when `0` cards match.<br>**Option B:** Leave `src/router/index.ts` untouched (`.vault-filter-btn` works visually, but no `aria-pressed` or dynamic empty-state toggle). | **Option A** (fixes the verified blank empty-state bug and screen-reader accessibility gap cleanly). |
| **W4-D2** | **`/vault` Card Footer Label (`Free Access →` Affordance)** | Currently each card displays `Free Access →` in primary blue, which looks like a clickable link even though no separate article detail pages exist. | **Option A (Recommended):** Replace the arrow affordance with an honest non-link label (e.g., `Open Guide · 6 min read` or `Free Resource`).<br>**Option B:** Keep `Free Access →` verbatim. | **Option A** (prevents false-click frustration while keeping `VAULT_CONTENT` untouched). |
| **W4-D3** | **`public/assets/adyanta-social-qr.png` Optimization (`314.6 KB`)** | `adyanta-social-qr.png` is `314,595` bytes (`4×` heavier than `scifinity-social-qr.png`), displayed at `140×140 px` on `/collaboration`. | **Option A (Recommended):** Keep `public/assets/adyanta-social-qr.png` untouched during Wave 4 and frame it cleanly (`140×140 px`), respecting strict zero-asset-change boundaries.<br>**Option B:** Explicitly authorize compressing `adyanta-social-qr.png` (`<60 KB`). | **Option A** (zero asset risk; can be compressed in a dedicated asset pass if desired). |
| **W4-D4** | **Wave 4 Implementation Authorization** | Wave 3 is formally closed. `/vault` and `/collaboration` are the final two remaining routes. | **Approve** Wave 4 implementation under `05_WAVE_4_IMPLEMENTATION_PLAN.md` with selections for `W4-D1`–`W4-D3`. | **Approve Option A** for `W4-D1`–`W4-D3` and authorize Wave 4. |
