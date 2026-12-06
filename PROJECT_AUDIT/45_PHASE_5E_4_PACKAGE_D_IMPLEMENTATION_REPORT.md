# Stage 5E-4 Package D — Asset Delivery Implementation Report

**Stage:** 5E-4 Package D (Asset Delivery — Build-Time Filtered Public Asset Copy)  
**Date:** 2026-12-06  
**Status:** COMPLETE — Ready for Independent Review  
**Approved Approach:** Approach 2 (`command === 'build'` `publicDir: false` + `writeBundle` `fs.cpSync` filter in `vite.config.ts`)

---

## 1. Modified File, Backup & SHA256 Hashes

- **Modified File:** `vite.config.ts` (only file modified)
- **Pre-Edit Backup:** `C:\Users\USER\.gemini\antigravity\brain\c02e6619-7b7c-4212-88f9-c7474ae5d845\scratch\pre-5e4-pkgD-20261206-121916\vite.config.ts`
- **Before SHA256:** `B85731C3238C5AC51136E6BB666B386D58710242331BE73B401C47C2D4288182`
- **After SHA256:** `924A23FA061A6DB553C61EEB5D6002A794433DBA933B153C50BA77BF64AEDABB`

*(No other source, content, CSS, dependency, or `public/assets/` files were modified.)*

---

## 2. Exact Implementation Details

In `vite.config.ts`:
- Converted `defineConfig({ ... })` to `defineConfig(({ command }) => ({ ... }))`.
- Set `publicDir: command === 'build' ? false : 'public'` so Vite's normal dev-server public asset serving remains unchanged while automatic `public/` copying is disabled during production builds.
- Added an inline build-only plugin (`scifinity-filtered-public-copy`, `apply: 'build'`) using `configResolved` and `writeBundle` with `fs.cpSync(publicRoot, outDir, { recursive: true, force: true, filter })` excluding strictly:
  - `assets/founder-signature.png`
  - `assets/founder-signature-transparent-candidate.png`
- No deletion primitives (`unlink`, `rm`, etc.) are used; `emptyOutDir: true` and `sourcemap: true` are preserved; any `fs.cpSync` error throws and fails the build explicitly.

---

## 3. Production Asset Inventory Comparison (`public/assets/` vs. `dist/assets/`)

| Asset | `public/assets/` Bytes | `dist/assets/` Bytes | Included in `dist/`? | Byte-Identical SHA256? |
| :--- | :---: | :---: | :---: | :---: |
| `scifinity-logo.png` *(Protected Master Logo)* | `20,738,057` | `20,738,057` | **Yes (Retained)** | **Yes** (`BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7`) |
| `founder-signature.png` *(Superseded)* | `223,182` | — | **No (Excluded)** | — |
| `founder-signature-transparent-candidate.png` *(Superseded V1)* | `138,490` | — | **No (Excluded)** | — |
| `founder-signature-transparent-candidate-v2.png` *(Active)* | `104,131` | `104,131` | **Yes** | **Yes** (`9E584737D0EE069A8199AB8E516A1A88A7F0ACC4227CF21D6B198C69A1A24A36`) |
| `founder-web.jpg` *(Active)* | `90,948` | `90,948` | **Yes** | **Yes** (`D74511A234E8C1E1158294042CBA18F3D05BA1F5F52165E3BD5850A6D2EA83E3`) |
| `scifinity-logo-web.webp` *(Active)* | `80,916` | `80,916` | **Yes** | **Yes** (`03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310`) |
| `scifinity-logo-dark-web.webp` *(Active)* | `106,132` | `106,132` | **Yes** | **Yes** (`82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE`) |
| `scifinity-social-qr.png` *(Active)* | `80,227` | `80,227` | **Yes** | **Yes** (`33E162F53924F039F3628A596A5D694699E1A61B945B4350EEA4E760AB5031A3`) |
| `adyanta-social-qr.png` *(Active)* | `314,595` | `314,595` | **Yes** | **Yes** (`FCDD389C6E5414C0822037DC8CF9843DFA03D7CC4B22FF3D688736D51AA894FE`) |

- **Master Logo Retention Confirmation:** `public/assets/scifinity-logo.png` (`20,738,057` bytes) was **not** excluded or modified and remains present in `dist/assets/` byte-for-byte identical to the source.
- **Total Production Reduction:** `361,672` bytes (`223,182 + 138,490`) excluded from `dist/assets/`.

---

## 4. Build, Repeated-Build, QA, Dev & Preview Verification

- **Build 1 (`npm run build`):** PASS (`54` modules, `270ms`, exit `0`).
- **Build 2 (`npm run build`):** PASS (`54` modules, `324ms`, exit `0`).
- **Repeated-Build Inventory Identical (`REPEAT_BUILD_IDENTICAL`):** `True`.
- **QA Suite (`node --experimental-strip-types src/qa-test.ts`):** PASS (`116 PASSED, 0 FAILED`).
- **Dev Server (`npx vite --port 3000`):** Verified `/assets/founder-web.jpg`, `/assets/scifinity-logo-dark-web.webp`, `/assets/founder-signature.png`, and `/assets/scifinity-logo.png` all return HTTP `200` with image `content-type`.
- **Production Preview (`npx vite preview --port 4173`):**
  - `/assets/founder-signature.png` and `/assets/founder-signature-transparent-candidate.png` are absent from `dist/assets/` (HTTP responses fall through to SPA `text/html`, not `image/png`).
  - `HEAD /assets/scifinity-logo.png` returned `200` (`image/png`, `content-length: 20738057`).
  - Puppeteer across `/`, `/why-scifinity`, `/founder`, and `/collaboration` (after scrolling lazy images into view): `allOk: true` (`complete: true && naturalWidth > 0` for all images) and `0` failed `/assets/*` requests (`FAILED_ASSET_REQS: []`).

---

## 5. Limitations & Scope Confirmation

- No unrelated source files were modified, no dependencies were added, and no Git commits, pushes, or deployments were performed.
- Ready for independent review before any next phase.
