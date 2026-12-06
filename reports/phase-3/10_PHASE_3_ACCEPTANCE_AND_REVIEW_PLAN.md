# 10 — Phase 3 Prototype Acceptance & Review Plan
**Status:** Preparation Complete — Waiting for Explicit Owner Go-Ahead Before Implementation

---

## 1. Pre-Implementation Gate
Implementation of the **4 approved prototype review targets** (covering **3 unique prototype route paths**) begins **only after** explicit owner authorization covering:
- Confirmation of the complete Phase 3 preparation package (`reports/phase-3/`).
- Separate sign-off (or explicit deferral for prototype-only testing) on `07_NAVIGATION_GROUPING_PROPOSAL.md`.

---

## 2. Prototype Quantitative & Qualitative Acceptance Gates

| Prototype Review Target | Target Metrics & Functional Proofs | Verification Method |
| :--- | :--- | :--- |
| **1. Desktop Homepage (`/`, `1440×900`)** | Height `≤ 6,500 px`; cards `≤ 18`; centered sections `≤ 4`; interactive `HeroVisual`, 9-Step preview & 10-Min Bridge; open editorial pull-quotes; refined QR footer frame. | Automated `Playwright` DOM/height telemetry + full-page screenshot review. |
| **2. System (`/system`, `1440×900`)** | Keyboard + pointer interactive 9-Stage Explorer (`role="tablist"`/`"tabpanel"`); accurate **`15`**-dot `SemicircularClassroom` with hover/tap sightlines; 5-stage `DebuggingFlow`; 2-phase `StudentDevelopmentPath`. | Interactive state-transition checks + keyboard focus traversal + screenshot capture. |
| **3. HSC Program (`/programs/hsc`, `1440×900`)** | Preserves `HSC_PROGRAM_CONTENT` & `BATCHES` verbatim; stage SVG motif; 3-subject editorial layout + notebook photo slot; clean conversion links to `/admission?prog=hsc`. | Content integrity diff check + `1440×900` visual inspection. |
| **4. Mobile Homepage (`/`, `390×844` & `360×800`)** | Strictly **`0px` horizontal overflow**; horizontal snap-scrolling 9-step rail; `≥ 48px` nav tap targets (`≥ 44×44 px` controls); mobile drawer works cleanly; `prefers-reduced-motion` disables motion cleanly. | Multi-viewport `Playwright` overflow audit + interactive drawer screenshot. |

---

## 3. Comprehensive Verification & Protection Criteria

### A. Responsive Coverage
- Verify all **4 prototype review targets** (across the **3 unique prototype route paths** and affected global shell breakpoints) at:
  - **Desktop:** `1440×900` and `1366×768`
  - **Tablet:** `768×1024`
  - **Mobile:** `390×844` and `360×800`
- Confirm **`0px` horizontal overflow** (`documentElement.scrollWidth <= window.innerWidth`) at every tested breakpoint.

### B. Interaction Testing
Explicitly verify via automated & manual checks:
- Desktop dropdown hover, click, and keyboard activation (`Enter` / `Space`).
- `Escape` (closes & restores focus), `ArrowUp` / `ArrowDown` (navigates items), and `Tab` (exits/closes cleanly).
- Mobile drawer open, close (`✕` & `Escape`), accordion toggle (if approved), and auto-close on route selection without sticky CTA overlap.
- Interactive signature diagrams (`HeroVisual`, `LearningSystemFlow`, `TenMinuteBridge`, `15`-node `SemicircularClassroom`) and their DOM/ARIA state transitions.
- `EN / বাংলা` language switching preserving approved content without layout breakage.
- Visible `:focus-visible` outlines and clean focus restoration on dialog/menu close.
- `@media (prefers-reduced-motion: reduce)` neutralizing animations/transitions while preserving functional state changes.

### C. Content Integrity
Diff rendered prototype DOM text against original approved source files (`src/content/en/*.ts`, `src/content/bn/index.ts`, `src/content/site-config.ts`):
- Exact wording and punctuation preserved.
- Only approved existing Bengali strings rendered; zero auto-translated or invented Bangla.
- Exact `BATCHES` names (`Dawn`, `Zenith`, `Prime`, `Vesper`), capacities (`Max 15 Students`), locations (`Uttara`, `Patuatuli`), and timings (`7:00 AM–8:30 AM` through `5:15 PM–6:45 PM`).
- Program details and admission links (`/admission?prog=hsc`, `/admission`) intact.
- Zero fabricated testimonials, fake metrics, or invented claims.

### D. Asset Integrity (Pre/Post SHA-256 Checksum Baseline)
No protected asset may be modified, replaced, moved, or deleted during prototype implementation.

The post-implementation report **must** recalculate the complete SHA-256 hash of each protected asset after implementation, display the full 64-character hex digest (never truncated), compare it against its documented baseline, and fill out this exact verification table:

| Protected asset | Baseline SHA-256 | Post-implementation SHA-256 | Result |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `[CALCULATE_FULL_SHA256]` | `PASS / FAIL / NOT VERIFIED` |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `[CALCULATE_FULL_SHA256]` | `PASS / FAIL / NOT VERIFIED` |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `[CALCULATE_FULL_SHA256]` | `PASS / FAIL / NOT VERIFIED` |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `[CALCULATE_FULL_SHA256]` | `PASS / FAIL / NOT VERIFIED` |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `[CALCULATE_FULL_SHA256]` | `PASS / FAIL / NOT VERIFIED` |

**Verification Rules:**
- Mark `PASS` **only** when the complete post-implementation SHA-256 matches the baseline exactly.
- If an asset is missing or cannot be verified, mark it `NOT VERIFIED` or `FAIL`—**never** `PASS`.

### E. Prototype Isolation & Route Accounting
- **4 prototype review targets:** (1) Desktop homepage `/`, (2) System `/system`, (3) HSC Program `/programs/hsc`, and (4) Mobile homepage `/` (`390×844` & `360×800`).
- **3 unique prototype route paths:** `/`, `/system`, `/programs/hsc` (desktop and mobile homepage are two separate review targets on the same `/` route).
- **13 remaining non-legal public routes:** Based on the `16` non-legal public destinations (`11` top-level `NAVIGATION_ITEMS` + `4` program sub-routes + `1` global `/admission` CTA), excluding the `3` unique prototype route paths (`16 - 3 = 13`). These `13` routes must remain unaffected and regression-free.
- **3 deferred legal routes:** `/legal`, `/privacy`, `/terms` (remain deferred and unaffected).
- No full-site rollout occurs without separate review.
- No Vercel production/preview deployment, promotion, Git commit, or push occurs without separate explicit owner approval.
