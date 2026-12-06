# Phase 3.1 — Prototype 1: Final Owner-Review Verification Report
**Target:** `/` (Prototype 1 Only)  
**Continuation Scope:** Completed the 7 outstanding owner-review verification tasks cleanly without repeating Prototype 1 or starting Prototypes 2–4.

---

## 1. Viewport Dimensions, Height & Overflow Verification (`http://localhost:4173/`)

| Viewport | Capture Scope | Total Height (`px`) | Rendered Width (`px`) | Horizontal Overflow | Cards / Centered |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`1440×900`** | Full-page & scrolled bottom→top | **`6,442.98`** (`≤ 6,500`) | `1424.80` | **`0 px`** | `10` cards / `1` centered |
| **`1366×768`** | Scrolled bottom→top | **`6,442.98`** (`≤ 6,500`) | `1351.20` | **`0 px`** | `10` cards / `1` centered |
| **`390×844`** | Top viewport + stitched full-page | `13,020.85` | `375.20` | **`0 px`** | — |
| **`360×800`** | Top viewport above-the-fold | `13,374.71` | `344.80` | **`0 px`** | — |

---

## 2. Mobile Footer Inspection & Minimal CSS Fix

- **Root Cause Confirmed (`src/styles/components.css`, lines 936–942):** Under `@media (max-width: 767px)`, `.site-footer .footer-link` applies `display: inline-flex; align-items: center;`, causing `<strong ...>Uttara Center</strong>` and `<span ...>Sector 9, Dhaka-1230</span>` inside `Footer.ts` to lay out horizontally side-by-side rather than stacking vertically.
- **Minimal Scoped Fix (`src/styles/editorial.css`):** Added an 8-line responsive rule scoped strictly to `.proto-footer` (`flex-direction: column; align-items: flex-start; gap: 2px;` under `@media (max-width: 767px)`), leaving all other `18` routes untouched.
- **Visual Confirmation (`home-proto-footer__390x844.png`):** Verified that `Uttara Center` / `Sector 9, Dhaka-1230` and `Patuatuli Center` / `Patuatuli Lane, Kotwali, Dhaka-1100` stack vertically with clean separation.

---

## 3. Submitted Screenshot Evidence (`reports/phase-3/implementation/screenshots/`)

| Check | Screenshot File | Viewport & Contents |
| :--- | :--- | :--- |
| **390px Top-of-Page** | `home-proto-top__390x844.png` | `390×844` above-the-fold hero & header |
| **360px Top-of-Page** | `home-proto-top__360x800.png` | `360×800` above-the-fold hero & header |
| **390px Full-Page** | `home-proto__390x844.png` | Full `390×13021` stitched from `home-proto-top-half__390px.png` (`0..8192`) + `home-proto-bottom-half__390px.png` (`4829..13021`) |
| **390px Mobile Footer** | `home-proto-footer__390x844.png` | `390×844` footer Locations stacked cleanly |
| **390px Mobile Drawer** | `home-proto-drawer__390x844.png` | `390×844` open `.proto-drawer` with highlighted `The Golden Seat` |

---

## 4. Exhaustive 18-Route Prototype Isolation Results (`1440×900`)

Every existing non-homepage route (`18` routes = `15` canonical + `3` deferred legal) was loaded live on `http://localhost:4173` and verified untouched:

| Route | HTTP | `.proto-header` | `.proto-drawer` | `.proto-footer` | `.proto-home` | Console/Page Errors | Result |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/why-scifinity` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/system` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/programs` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/programs/ssc` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/programs/hsc` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/programs/admission` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/programs/final-sprint` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/founder` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/success` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/golden-seat` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/vault` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/collaboration` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/connect` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/locations` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/admission` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/legal` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/privacy` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |
| `/terms` | 200 | 0 | 0 | 0 | 0 | 0 | **PASS** |

---

## 5. Interactions, Build, QA & Reduced-Motion Status

- **HeroVisual (`[data-pillar-chip="debug"]`):** Caption updated to `"Engineering Debug Loop: Treats calculation or conceptual slips as diagnostic signals to isolate root causes."` — **PASS**
- **9-Stage Loop (`[data-loop-step="05"]` → `ArrowRight` → `End`):** Title updated cleanly `"Debug"` → `"Retry"` → `"Mastery Check"` — **PASS**
- **10-Minute Bridge (`[data-bridge-idx="2"]`):** `aria-pressed="true"` — **PASS**
- **Programs Dropdown:** Single-click set `aria-expanded="true"`, `ArrowDown` focused `/programs`, `Escape` set `aria-expanded="false"` and restored focus to `.proto-nav-trigger` — **PASS**
- **Bangla Toggle (`[data-lang="bn"]`):** `.proto-display-title` switched to `"যেখানে শিক্ষা বোধগম্যতায় রূপ নেয়।"` and `FINAL SPRINT Batch` remained `"FINAL SPRINT Batch"` in the Programs menu; restored cleanly to EN — **PASS**
- **Production Build (`npm run build`):** Passed cleanly in `580ms` (`index-DyzXGsTm.js` `22.57 KB` gzip; `index-CwIg30ZX.css` `8.47 KB` gzip) — **PASS**
- **Automated QA (`npx tsx src/qa-test.ts`):** **`135 PASSED, 0 FAILED`** — **PASS**
- **Runtime `prefers-reduced-motion: reduce` Emulation Check:** **`NOT VERIFIED`** on this latest build because `webview_browser` disables `page.emulateMedia()` and `page.evaluate()` (`getComputedStyle` opacity check); static `@media (prefers-reduced-motion: reduce)` CSS rules remain verified in `src/styles/editorial.css`.

---

## 6. Protected-Asset SHA-256 Verification (Post-Fix)

| Protected asset | Baseline SHA-256 | Post-implementation SHA-256 | Result |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **PASS** |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **PASS** |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | **PASS** |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | **PASS** |

---

## 7. Remaining Limitations
1. Runtime `prefers-reduced-motion: reduce` computed-style verification on this final CSS build is marked **NOT VERIFIED** due to `webview_browser` API limits (`page.emulateMedia()` / `page.evaluate()` unavailable).
2. Unmodified mobile footers on other non-homepage routes still inherit `components.css` line 939 (`display: inline-flex;`) intentionally to preserve strict Prototype 1 route isolation.
