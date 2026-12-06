# SCIFINITY — Stage 5E-4-2: Performance Audit Report

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **AUDIT ONLY — ZERO CODE OR ASSET MODIFICATIONS**  
**Tools Executed:** `lighthouse v13.7.0` + Chrome CDP (`Google Chrome v158.0.8127.108`) against local `vite preview` (`http://localhost:4173`)  
**Evidence Directory:** `PROJECT_AUDIT/phase-5e-4-evidence/lighthouse-summary.json`, `lighthouse-home-desktop.json`, `lighthouse-home-mobile.json`, `network-asset-audit.json`

---

## 1. Test Conditions & Lab Limitations

- **Environment:** Windows `NT 10.0.26300.0` (`X64`), Node `v26.13.1`, Vite `5.4.21` preview server (`http://localhost:4173`), Google Chrome `v158.0.8127.108` (`--headless=new`).
- **Throttling:** Lighthouse default simulated throttling (`throttlingMethod: 'simulate'`), `3` runs per route × configuration (`48` total runs).
- **Lab vs. Field Limitation:** All Lighthouse numbers below are **local laboratory measurements only**. **Field Core Web Vitals (CrUX / RUM) and field INP are unavailable.** `TBT = 0ms` is reported from local load traces and must **not** be equated with field INP.

---

## 2. Lighthouse Results (`8` Representative Routes × `3` Runs Each — Median Reported)

### A. Mobile Configuration

| Route | Perf (3 runs) | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) | FCP (ms) | Speed Index (ms) |
|---|---|---|---|---|---|---|---|---|---|
| `/` | **100** (`99,100,100`) | 96 | 96 | 100 | `1534` | `0.0175` | `0` | `1534` | `1534` |
| `/programs` | **100** (`100,100,100`) | 96 | 96 | 100 | `1526` | `0.0038` | `0` | `1526` | `1526` |
| `/programs/admission` | **100** (`100,100,100`) | 96 | 96 | 100 | `1526` | `0.0203` | `0` | `1526` | `1526` |
| `/programs/final-sprint` | **100** (`100,100,100`) | 100 | 96 | 100 | `1525` | `0.0023` | `0` | `1525` | `1525` |
| `/admission` | **99** (`99,99,99`) | 100 | 96 | 100 | `1682` | `0.0054` | `0` | `1682` | `1682` |
| `/founder` | **94** (`94,94,94`) | 96 | 96 | 100 | **`3005`** | `0.0043` | `0` | `1530` | `1530` |
| `/vault` | **99** (`99,99,99`) | 100 | 96 | 100 | `1528` | `0.0431` | `0` | `1528` | `1528` |
| `/legal` | **100** (`100,100,100`) | 100 | 96 | 100 | `1467` | `0.0008` | `0` | `1467` | `1467` |

### B. Desktop Configuration

| Route | Perf (3 runs) | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) | FCP (ms) | Speed Index (ms) |
|---|---|---|---|---|---|---|---|---|---|
| `/` | **88** (`88,88,88`) | 96 | 96 | 100 | `1536` | `0.0003` | `0` | `1536` | `1536` |
| `/programs` | **88** (`88,88,88`) | 96 | 96 | 100 | `1526` | `0.0075` | `0` | `1526` | `1526` |
| `/programs/admission` | **88** (`88,88,88`) | 96 | 96 | 100 | `1527` | `0.0119` | `0` | `1527` | `1527` |
| `/programs/final-sprint` | **88** (`88,88,88`) | 100 | 96 | 100 | `1528` | `0.0052` | `0` | `1528` | `1528` |
| `/admission` | **85** (`85,85,85`) | 100 | 96 | 100 | `1701` | `0.0266` | `0` | `1701` | `1701` |
| `/founder` | **77** (`77,77,75`) | 96 | 96 | 100 | **`3004`** | `0.0031` | `0` | `1529` | `1529` |
| `/vault` | **88** (`88,88,88`) | 100 | 96 | 100 | `1527` | `0.0083` | `0` | `1527` | `1527` |
| `/legal` | **89** (`89,89,88`) | 100 | 96 | 100 | `1522` | `0.0020` | `0` | `1522` | `1522` |

---

## 3. Network, Bundle & Asset Audit (`network-asset-audit.json`)

- **Initial Requests & Transfer Sizes (Cold Cache):**
  - `/`: `10` requests (`Document` `999` B, `Stylesheet` `8,494` B, `Script` `61,101` B, `Font` `132,323` B, `Image` `278,112` B).
  - `/founder`: `11` requests (`Image` `382,512` B due to `founder-web.jpg` + `founder-signature-transparent-candidate-v2.png`).
  - `/admission`: `9` requests (`Image` `186,896` B).
- **Build Artifacts (`dist/`):** `index-D5u4DunD.js` (`285,655` B raw / `~60.7` KB gzip), `index-3S_-BzH8.css` (`29,251` B raw / `~6.7` KB gzip).

### Performance Findings Register

| Finding ID | Severity | Affected Routes | Evidence & Root Cause | Recommended Correction *(Not Implemented)* |
|---|---|---|---|---|
| **`PERF-5E4-001`** | **Medium** | `/founder` (Desktop `77`, Mobile `94`, LCP `3004–3005ms`), `/` (`1536ms`) | `founder-web.jpg` is `1200×1500` px (`90,948` B) rendered at `280×350` (`/`) or `294×367.5` (`/founder`) without `fetchpriority="high"` or responsive `srcset`; SPA waits on JS bundle before injecting hero `<img>`. | Provide appropriately sized `~600×750` WebP/JPG portrait or `fetchpriority="high"` on `/founder` hero image (with owner approval). |
| **`PERF-5E4-002`** | **Low** | All routes (especially below-the-fold footer/QR) | `scifinity-logo-dark-web.webp` (`1200×1200` → `120×120`) and `scifinity-social-qr.png` (`1024×1024` → `136×136`) are served without `loading="lazy"` (`loading: null` on all `<img>` tags). | Add `loading="lazy"` on below-the-fold footer images (`Footer.ts`). |
| **`PERF-5E4-003`** | **Low** | All routes | Lighthouse reports `unused-javascript` opportunity (`37,478` B on `/`, `42,643` B on `/founder`) because all `19` page modules are bundled into a single entry chunk (`285.7` KB raw). | Route-level dynamic `import()` code-splitting in `src/router/index.ts`. |
| **`PERF-5E4-004`** | **Info (Owner-Gated)** | Build artifact `dist/assets/` | Unused `scifinity-logo.png` (`20,738,057` B, protected by `DEC-003`) and superseded `founder-signature.png` / `founder-signature-transparent-candidate.png` are copied into `dist/assets/` by Vite. | Retain `scifinity-logo.png` untouched until owner resolves `DEC-003`; archive unused candidates only with owner approval. |
| **`PERF-5E4-005`** | **Info** | Local preview | `vite preview` returns no long-lived `Cache-Control` header (`null`); production hosting headers (Vercel/Firebase) were not audited here. | Verify `Cache-Control: public, max-age=31536000, immutable` for `/assets/*` on production host. |
