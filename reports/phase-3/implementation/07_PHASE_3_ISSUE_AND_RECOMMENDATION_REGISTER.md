# Phase 3 — Issue & Recommendation Register
**Purpose:** Track every identified issue, unverified item, and pre-rollout recommendation before expanding from Prototypes 1–4 to the full website.

---

## 1. Issue & Observation Register (Prioritised)

| ID | Priority | Scope | Observed Issue / Risk | Recommended Correction (Pre-Rollout / Phase 4) |
| :-: | :---: | :--- | :--- | :--- |
| **ISS-01** | **High** | Global Shell (`Header.ts`, `MobileNav.ts`, `Footer.ts`) | Because grouped nav & `.proto-qr-frame` are gated on `currentRoute === '/'`, navigating from `/` to `/system` or `/programs/hsc` causes the header to revert to the flat 11-link bar and footer QR to revert to an unframed white square. | Obtain owner sign-off on `07_NAVIGATION_GROUPING_PROPOSAL.md` (`About`, `Programs`, `Resources`) + `FINAL SPRINT` BN label, then enable the unified grouped header/drawer and refined footer globally across all routes. |
| **ISS-02** | **High** | `components.css:939` (`<= 767px` Mobile Footer) | The minimal mobile footer fix (`.proto-footer .footer-link { flex-direction: column; }`) is scoped only to `/`. On `/system`, `/programs/hsc`, and the `13` other routes at `390×844`, `components.css:939` (`display: inline-flex`) still runs location names and addresses together horizontally. | Apply `flex-direction: column; align-items: flex-start; gap: 2px;` directly to `.site-footer .footer-link` in `@media (max-width: 767px)` during global rollout. |
| **ISS-03** | **High** | Accessibility / Verification | Runtime `prefers-reduced-motion: reduce` emulation (`page.emulateMedia()` + computed `opacity`) was **`NOT VERIFIED`** on the final builds due to `webview_browser` API limits. | Run a standard standalone Playwright Chromium check with `emulateMedia({ reducedMotion: 'reduce' })` across `/`, `/system`, and `/programs/hsc` prior to production release. |
| **ISS-04** | **High** | Photography Assets (`/`, `/system`, `/programs/hsc`) | All 3 new editorial photography slots currently display `[DEV PLACEHOLDER]` frames (`4:5` Founder portrait, `16:10` Classroom, `3:2` Handwritten Notebook). | Supply the genuine 4-shot natural-light SCIFINITY photographs (`<140 KB` WebP each with explicit dimensions) and wire them into the prepared editorial frames. |
| **ISS-05** | **Medium** | Bilingual Content (`EN / বাংলা`) | Per Owner Decision D1, `/system`, `/programs/hsc`, and inner sections of `/` remain English when toggled to `বাংলা`, and `FINAL SPRINT Batch` lacks an approved Bangla label. | Commission/approve owner-verified Bengali translations tracked in `08_BENGALI_TRANSLATION_INVENTORY.md` before claiming full bilingual parity. |
| **ISS-06** | **Medium** | `/programs/hsc` Section 4 CTA (`hsc-proto-batches__1440x900.png`) | The right-aligned `.btn.btn-primary.btn-sm` (`Apply for HSC Batch →`) in `.flex.items-end.justify-between` rendered taller/blockier than sibling `.btn-sm` buttons. | Constrain button `align-self: flex-end; white-space: nowrap; height: auto;` inside that flex header during Phase 4 polish. |
| **ISS-07** | **Medium** | `/system` Mobile Length (`12,030 px` at `390×844`) | Rendering all 5 signature experiences + lifecycle + all 14 mechanisms expanded creates a long mobile scroll (`12,030 px`). | Consider making Mechanisms `01–14` a compact accordion/filterable index on mobile `<768px` while keeping all 14 items accessible in the DOM. |
| **ISS-08** | **Low** | CSS Loading Efficiency (`src/styles/main.css`) | `editorial.css` (`~1.5 KB` gzipped overhead) is bundled globally alongside `components.css` even on deferred routes (`/legal`, `/privacy`, etc.). | Acceptable at `9.39 KB` total gzipped CSS; once all canonical routes migrate to the editorial system in Phase 4, deprecate unused legacy rules in `components.css` to keep CSS lean. |
| **ISS-09** | **Low** | `public/assets/` Master Files (`~143 MB`) | Archival `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`) remain untouched in `public/assets/`, copying into `dist/`. | Execute the gated relocation procedure (`SHA-256` + independent backup + build verification) in `09_ASSET_AND_PHOTOGRAPHY_REQUIREMENTS.md` only when separately authorised by the owner. |

---

## 2. Final Sign-Off Recommendation

**Recommendation:** **`ACCEPT WITH CORRECTIONS`**

Prototypes 1, 2, 3, and 4 cleanly prove the editorial visual system, interactive pedagogy, zero-overflow responsiveness, content preservation, and asset safety. Before full 16-route rollout:
1. Approve unified global navigation rollout (`ISS-01`) and shared mobile footer fix (`ISS-02`).
2. Run full Playwright Chromium `prefers-reduced-motion` emulation (`ISS-03`).
3. Fix the `/programs/hsc` Section 4 button alignment (`ISS-06`) and deliver genuine photography (`ISS-04`) as available.
