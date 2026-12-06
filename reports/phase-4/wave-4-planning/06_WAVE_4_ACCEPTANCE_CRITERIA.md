# 06 — Wave 4 Acceptance Criteria

**Date:** 2026-12-07  
**Mode:** READ-ONLY Planning  

---

## 1. Global Criteria

- `npx tsc --noEmit`, `npm run build`, and `npx tsx src/qa-test.ts` (`135/135`) pass after final edits.
- `HTTP 200`, `0` console/page errors, and `0 px` horizontal overflow on `/vault` and `/collaboration` at `1440×900` and `390×844`.
- Zero edits to `src/content/**`, Phase 3 / Wave 1–3 CSS (`editorial.css`, `wave2.css`, `wave3.css`), `AdmissionForm.ts`, legal routes, or the `5` protected assets.
- Visible `:focus-visible` outlines, WCAG AA contrast, and `@media (prefers-reduced-motion: reduce)` CSS rules present (runtime browser emulation marked `NOT VERIFIED` if unsupported by sandbox).

---

## 2. `/vault` Acceptance Criteria

- All `6` `VAULT_CONTENT.resources` and `6` `VAULT_CONTENT.categories` preserved verbatim.
- Clicking any `.vault-filter-btn` updates visible cards, `aria-pressed` state (if `W4-D1` approved), and `aria-live` count.
- Clicking `Board Questions & Solutions (Planned)` displays a clear `#vaultEmptyState` message instead of an empty blank region.
- `?cat=` URL parameter pre-selects the matching category cleanly.
- `renderStatusBadge(c.plannedExpansion.status)` (`[PLANNED]`) remains visible in the Future Roadmap charter.
- No fake article links (`Free Access →` replaced with non-misleading metadata).

---

## 3. `/collaboration` Acceptance Criteria

- All `16+` `qa-test.ts` assertions for `renderCollaborationPage()` pass verbatim.
- Both English and Bengali (`isBn`) modes render cleanly with `[lang="bn"]` optical line-height (`1.78`).
- `adyanta-social-qr.png` renders cleanly (`HTTP 200`, zero distortion) alongside the Independent Ecosystem Notice (`Adyanta is an independent educational publishing business and is not a department of SCIFINITY.`).
- Vertical page height and card clutter substantially reduced from the `28`-card baseline (`6,033 px` desktop / `11,141 px` mobile) while preserving all roles, benefits, guardian message, and 5-step workflow.
