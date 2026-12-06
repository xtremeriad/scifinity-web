# SCIFINITY — Stage 5E-4-3 Remediation Proposal

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Status:** **PROPOSAL ONLY — IMPLEMENTATION NOT AUTHORIZED**  
**Authoritative Evidence:**
- `PROJECT_AUDIT/38_PHASE_5E_4_ACCESSIBILITY_AUDIT_REPORT.md`
- `PROJECT_AUDIT/39_PHASE_5E_4_PERFORMANCE_AUDIT_REPORT.md`
- `PROJECT_AUDIT/phase-5e-4-evidence/axe-40-routes.json`, `lighthouse-summary.json`, `lighthouse-home-desktop.json`, `network-asset-audit.json`

---

## 1. Executive Recommendation

1. **Immediate Priority — Package A (Accessibility Contrast):** Resolves **100%** of the `78` automated `axe-core` violations (`A11Y-5E4-001` and `A11Y-5E4-002`) using existing Design System V2.0 tokens (`--color-teal-dark: #065B64` and `--color-purple: #6C3FD1`) with zero visual redesign and minimal risk.
2. **Secondary — Package B (Image Loading):** Low-risk attribute-only updates (`fetchpriority="high"` on `/founder` hero portrait, `loading="lazy"` on below-the-fold footer/QR images) without altering any image assets.
3. **Optional — Package C (Route Code-Splitting) & Package D (Build-Time Asset Exclusion):** Moderate architectural/build scope; evaluate only after Packages A and B are verified.

---

## 2. Detailed Findings & Evidence

### A. Contrast Findings (`axe-core v4.14.1` — WCAG 2 AA `1.4.3`, `4.5:1` threshold)
- **`A11Y-5E4-001` (`.badge-teal` — `72` occurrences across `10` routes × EN/BN):**
  - *Exact Tokens (`src/styles/components.css:255-259`, `tokens.css:37-42`):* Foreground `var(--color-teal)` (`#087E8B`) on background `var(--color-teal-subtle)` (`#EBF7F9`); badge text is small (`12px`, `600`/`700` weight).
  - *Measured Contrast Ratio:* **`4.40 : 1`** (fails `4.50 : 1` by `0.10`).
  - *Proposed Accessible Alternative:* Change `.badge-teal` text `color` to **`var(--color-teal-dark)` (`#065B64`, already defined in `tokens.css:38`)** → **`7.14 : 1`** contrast on `#EBF7F9` (passes WCAG AA & AAA). Affects only `.badge-teal` text colour; hover/focus/disabled/bilingual states unaffected (badges are non-interactive).
- **`A11Y-5E4-002` (`/collaboration` Pathway 2 Card — `6` occurrences: `3` EN + `3` BN):**
  - *Exact Markup (`src/pages/CollaborationPage.ts:189-205`):* Inline `color: #6366F1` (non-system hex) on `#FFFFFF` card surface for `PATHWAY 02` `.text-label` (`11px`), `h3.text-h4` (`20px`), and `a.text-small` (`Send Proposal →`).
  - *Measured Contrast Ratio:* **`4.47 : 1`** (fails `4.50 : 1` by `0.03`).
  - *Proposed Accessible Alternative:* Replace `#6366F1` with existing Design System V2.0 **`var(--color-purple)` (`#6C3FD1`, `tokens.css:28`)** → **`6.42 : 1`** contrast on `#FFFFFF` (passes WCAG AA; aligns card with official V2.0 Purple accent). Bilingual EN/BN text and hover/focus states remain intact.

### B. Image Loading Findings (`PERF-5E4-001`, `PERF-5E4-002`)
- **Founder LCP (`PERF-5E4-001`):** `FounderPage.ts:29-33` renders `/assets/founder-web.jpg` (`1200×1500`, `90,948` B) at `294×367.5` px (`/founder`) and `HomePage.ts:229` renders it at `280×350` px (`/`), both with `loading=null` and no `fetchpriority`. Lab LCP on `/founder` is `3004ms` (Desktop) / `3005ms` (Mobile). Adding `fetchpriority="high"` + `width="294" height="367"` on `FounderPage.ts` hints earlier fetch once JS renders; a smaller `~600×750` responsive variant is deferred (asset-gated).
- **Below-the-Fold Lazy Loading (`PERF-5E4-002`):** `Footer.ts` (`scifinity-logo-dark-web.webp` `1200×1200` → `120×120`, `scifinity-social-qr.png` `1024×1024` → `136×136`) and `CollaborationPage.ts` (`adyanta-social-qr.png`, `314,595` B) all lack `loading="lazy"`. Adding `loading="lazy" decoding="async"` on below-the-fold footer/QR images is safe and causes zero layout shift when `width`/`height` are present.

### C. JavaScript Bundle Findings (`PERF-5E4-003`)
- **Lighthouse `unused-javascript` Evidence:** On `/` Desktop, `37,478` B (`63.0%` of `59,456` B transferred `index-D5u4DunD.js`) is unexecuted during initial load (`Est Savings: 80ms` on `/`, `300ms` / `42,643` B on `/founder`). Top modules: `CollaborationPage.ts` (`6,161` B), `ConnectPage.ts` (`3,875` B), `TermsPage.ts` (`2,044` B), `WhyScifinityPage.ts` (`2,025` B), `FounderPage.ts` (`2,021` B).
- **Assessment:** None of this code is dead code — all modules are conditionally required on their respective routes. Route-level dynamic `import()` in `src/router/index.ts` is feasible in Vite and preserves `pushState`/`popstate`, language switching, and `#routeAnnouncer`, **but** requires async `render()` + stale-navigation guards.

### D. Asset Delivery Findings (`PERF-5E4-004`)
- **Vite Behavior:** `vite.config.ts` uses default `publicDir: 'public'`, copying all `public/assets/*` files verbatim into `dist/assets/`.
- **Unreferenced Files Copied to `dist/assets/` (`21.10 MB`):**
  1. `scifinity-logo.png` (`20,738,057` B — **Protected Master, `DEC-003`**)
  2. `founder-signature.png` (`223,182` B — superseded)
  3. `founder-signature-transparent-candidate.png` (`138,490` B — superseded V1 candidate)
- **Non-Destructive Exclusion:** Can be excluded from `dist/assets/` at build time via a Vite `closeBundle` filter in `vite.config.ts` (without deleting, moving, or modifying `public/assets/scifinity-logo.png`), or by owner-approved archival outside `public/`.

---

## 3. Four Independently Authorizable Packages & Exact File Scope

| Package | Scope & Smallest Viable Implementation | Exact Proposed Files | Dependencies |
|---|---|---|---|
| **Package A** *(Contrast)* | Update `.badge-teal` `color` to `var(--color-teal-dark)` (`#065B64`); update `CollaborationPage.ts:189-202` `#6366F1` to `var(--color-purple)` (`#6C3FD1`). | `src/styles/components.css`, `src/pages/CollaborationPage.ts` | Independent |
| **Package B** *(Image Loading)* | Add `fetchpriority="high"` + explicit `width`/`height` on `FounderPage.ts` portrait; add `loading="lazy" decoding="async"` on `Footer.ts` and `CollaborationPage.ts` QR/logo images. | `src/pages/FounderPage.ts`, `src/components/global/Footer.ts`, `src/pages/CollaborationPage.ts` | Independent (touches `CollaborationPage.ts` if combined with Pkg A) |
| **Package C** *(JS Splitting)* | Convert `ROUTE_MAP` in `src/router/index.ts` to async dynamic `import()` loaders with navigation-token race guard. | `src/router/index.ts` | Independent |
| **Package D** *(Asset Delivery)* | Exclude the `3` unreferenced `public/assets/` files from `dist/assets/` during build (`closeBundle` in `vite.config.ts`) while keeping `public/assets/` originals untouched. | `vite.config.ts` | Requires `DEC-003` confirmation |

---

## 4. Performance Estimates, Risks & Rollback Strategy

- **Estimated Benefits *(Inferred from Lighthouse diagnostics, not guaranteed until measured)*:**
  - Package A: `0` perf impact; raises Lighthouse Accessibility to **`100/100`** on all `8` representative routes and eliminates all `78` `axe-core` violations.
  - Package B: Minor initial image-decode/transfer deferral below the fold (`~100–300ms` potential LCP improvement on `/founder` when combined with eager priority).
  - Package C: `~35–42` KB smaller initial JS transfer; Lighthouse estimates `~80–300ms` simulated lab FCP/LCP savings.
  - Package D: Reduces `dist/assets/` build footprint by **`21.10 MB`** with zero runtime page-load change (since those 3 files are not fetched at runtime).
- **Risks:** Package B `loading="lazy"` could delay footer images if `width`/`height` are omitted (mitigated by keeping explicit dimensions); Package C async `render()` could race on rapid link clicks or `store.subscribe()` re-renders (mitigated by monotonic render ID check).
- **Rollback Strategy:** Pre-edit timestamped scratch backup + SHA256 manifest per package; restore only that package's modified files and re-run `npm run build`, `qa-test.ts`, and affected browser checks.

---

## 5. Regression & Acceptance Criteria

- `npm run build` PASS (exit `0`); `node --experimental-strip-types src/qa-test.ts` `116/116` PASS.
- `axe-core` `40/40` EN/BN checks: `0` violations across all `20` routes (after Package A).
- `85/85` responsive matrix (`1440×900`, `1280×800`, `768×1024`, `390×844`, `360×800`), `19/19` routes `HTTP 200`, `0` console errors, C4 header wordmark & Package A/C brand assets intact.
- Lighthouse lab re-test (`3` runs per config) after Packages B/C.

---

## 6. Recommended Implementation Order & Outstanding Items

- **Recommended Order:** **Package A** (highest impact, lowest risk) → **Package B** → **Package C** → **Package D** (with `DEC-003` confirmation).
- **Manual Testing Still Pending:** Human-operated **Windows Narrator** verification (`Narrator.exe`) per `38_PHASE_5E_4_ACCESSIBILITY_AUDIT_REPORT.md`.
- **Owner Decisions Required:**
  1. Separate written authorization for **Package A**, **Package B**, **Package C**, and **Package D**.
  2. Confirmation under `DEC-003` for excluding `scifinity-logo.png` (and superseded signature candidates) from `dist/assets/` at build time without touching `public/assets/`.
