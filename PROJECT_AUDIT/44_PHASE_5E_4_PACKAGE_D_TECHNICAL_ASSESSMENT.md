# Stage 5E-4 Package D — Read-Only Technical Assessment: Asset Delivery

**Date:** 2026-12-06  
**Stage:** 5E-4 Package D (Read-Only Technical Assessment)  
**Implementation Authorization:** **NOT GRANTED** (Assessment Only)  
**Workspace:** `D:\SCIFINITY Website - Local Folder`

---

## 1. Asset Inventory & SHA256 Hashes

All three target files currently exist in `public/assets/` and are copied byte-for-byte into `dist/assets/` by Vite's default `publicDir` copy step:

| Asset Filename | `public/assets/` & `dist/assets/` Size | Format & Dimensions | SHA256 Hash | Status |
| :--- | :---: | :---: | :--- | :--- |
| `scifinity-logo.png` | `20,738,057` B (`~19.78 MiB`) | `PNG`, `4800×4800` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **Protected Master Logo (`DEC-003`)** |
| `founder-signature.png` | `223,182` B (`~217.95 KiB`) | `PNG`, `1200×320` | `6BC83D5CAD871A9FA68DD4694F8E5F2AB8F10172777E42D39944694AF7F6EB60` | Superseded by `-v2.png` |
| `founder-signature-transparent-candidate.png` | `138,490` B (`~135.24 KiB`) | `PNG`, `1200×320` | `A0EB1DE6B587E234D7B1803BA81B78FA528428B8EDCA3B9A79679037362169EE` | Superseded V1 candidate |

**Related Active Assets in `public/assets/` & `dist/assets/` (Must Remain Included):**
- `scifinity-logo-web.webp` (`80,916` B, SHA256 `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310`)
- `scifinity-logo-dark-web.webp` (`106,132` B, SHA256 `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE`)
- `founder-signature-transparent-candidate-v2.png` (`104,131` B, `1200×320` PNG, SHA256 `9E584737D0EE069A8199AB8E516A1A88A7F0ACC4227CF21D6B198C69A1A24A36`)
- `founder-web.jpg` (`90,948` B)
- `scifinity-social-qr.png` (`80,227` B)
- `adyanta-social-qr.png` (`314,595` B)

**Combined Footprint of the 3 Target Assets:** **`21,099,729` bytes (`~20.12 MiB`)** out of `public/assets/` (`21,876,650` bytes total — **`96.45%`** of `public/assets/`).

---

## 2. Runtime Dependency & Reference Findings

Exhaustive search across `src/` (including Package C's updated `src/router/index.ts` and `src/components/functional/AdmissionForm.ts`), `index.html`, `vite.config.ts`, `package.json`, and `tsconfig.json`:

1. **`public/assets/scifinity-logo.png`:**
   - **0 references** in `src/`, `index.html`, CSS, `qa-test.ts`, or config.
   - Active logo references use `/assets/scifinity-logo-web.webp` and `/assets/scifinity-logo-dark-web.webp` (`src/content/placeholders.ts:251-252`, `Footer.ts:15`).
   - Protected by **`DEC-003`** (`PROJECT_AUDIT/07_OWNER_DECISION_REGISTER.md`) as the preserved original master logo.
2. **`public/assets/founder-signature.png`:**
   - **1 metadata string reference** found in `src/content/placeholders.ts:254`:
     `founderSignaturePath: '/assets/founder-signature.png'` (inside `SCIFINITY_OWNER_DATA.assets`).
   - **Runtime usage check:** Neither `FounderPage.ts:14` nor `WhyScifinityPage.ts:13` reads `SCIFINITY_OWNER_DATA.assets.founderSignaturePath`. Both read `SCIFINITY_OWNER_DATA.founder.signatureImagePath` (`src/content/placeholders.ts:197`), which points to `/assets/founder-signature-transparent-candidate-v2.png`. No other file in `src/` or `qa-test.ts` reads `.founderSignaturePath`.
   - **Implication:** Leaving `placeholders.ts:254` untouched avoids modifying content files, and excluding `founder-signature.png` from `dist/assets/` causes zero runtime 404s; however, any future code that reads `assets.founderSignaturePath` would break unless `placeholders.ts:254` is later updated or kept as historical metadata.
3. **`public/assets/founder-signature-transparent-candidate.png`:**
   - **0 references** in `src/`, `index.html`, CSS, `qa-test.ts`, or config. Superseded by `founder-signature-transparent-candidate-v2.png`.

---

## 3. Baseline Build Evidence

Baseline `npm run build` (`tsc && vite build` on Vite `v5.4.21`) ran without modifying any source or configuration files:
- Build succeeded cleanly (`54` modules transformed, `229ms`).
- `vite.config.ts` uses default `publicDir` (`'public'`) and `build: { outDir: 'dist', sourcemap: true, emptyOutDir: true }`.
- All 9 files in `public/assets/`—including `scifinity-logo.png` (`20,738,057` B), `founder-signature.png` (`223,182` B), and `founder-signature-transparent-candidate.png` (`138,490` B)—were copied verbatim into `dist/assets/` with identical byte sizes and SHA256 hashes.

---

## 4. Comparison of Three Implementation Approaches

| Criterion | Approach 1: `closeBundle` Post-Copy Deletion | Approach 2: `command === 'build'` `publicDir: false` + Filtered `writeBundle` Copy *(Recommended)* | Approach 3: Move Active Assets to `src/assets/` + `publicDir: false` |
| :--- | :--- | :--- | :--- |
| **Lifecycle Timing** | `closeBundle` (runs *after* Vite copies all of `public/` to `dist/`). | `config` (`publicDir: false` for build only) + `writeBundle` filtered `fs.cpSync` from `public/` to `dist/`. | Rollup `resolveId` / `load` / `generateBundle` during module bundling. |
| **Risk to Source Files** | Low if strictly guarded with `path.resolve(outDir)` + `startsWith` check, but uses `fs.unlinkSync`. | **Zero deletion calls anywhere** — only reads `public/` and copies non-excluded entries to `dist/`. | Requires moving/duplicating active assets and editing content/pages/tests. |
| **Dev vs. Preview / Prod** | `apply: 'build'` only; dev server unchanged; `dist/` excludes targets. | `command === 'build'` only; dev server serves all `public/` unchanged; `dist/` excludes targets. | Changes all runtime URLs to hashed `/assets/*-[hash].*` in both dev & prod. |
| **Vite 5.4.21 Compatible** | Yes (standard Rollup hook). | Yes (standard Vite 5 function config + Node `fs.cpSync` in Node 26.13.1). | Yes, but breaks existing `/assets/...` string URLs and `qa-test.ts:197`. |
| **New Dependencies** | None. | None. | None. |
| **Failure Modes & Rollback** | Unnecessary `20.74 MB` write-then-delete I/O on every build; typo in unlink path could delete wrong `dist/` file. Rollback: remove plugin from `vite.config.ts`. | Filter typo could omit/include a file in `dist/` (easily caught by post-build `dist/assets/` check). Rollback: revert `vite.config.ts` and rebuild. | High blast radius: broken `404` images, `qa-test.ts` failures, conflicts with Package B/C scope. |

---

## 5. Recommended Approach & Technical Justification

**Recommend Approach 2: Conditional `publicDir: command === 'build' ? false : 'public'` + Filtered `writeBundle` Copy in `vite.config.ts`.**

- **Why it is safest:**
  1. **No file-deletion primitive (`unlink`/`rm`) is used** in build code, eliminating accidental deletion risk.
  2. **Original files in `public/assets/` remain 100% untouched** (preserving `scifinity-logo.png` and superseded signatures in place).
  3. **Avoids wasted I/O:** The `20.74 MiB` master logo is never written to `dist/assets/` even transiently.
  4. **Zero impact on `src/`, `qa-test.ts`, Package A/B/C, or `vite` dev server.**

---

## 6. Risks, Failure Modes & Rollback Strategy

- **Risks & Mitigations:**
  1. *Accidental exclusion of an active asset* → Mitigate via an explicit `Set` of exact relative paths (`assets/founder-signature.png`, `assets/founder-signature-transparent-candidate.png`, and `assets/scifinity-logo.png` only if `DEC-003` approves) plus an automated post-build verification check confirming all 6 active assets exist in `dist/assets/` and all routes return `200` with `complete: true` images.
  2. *Future code referencing `SCIFINITY_OWNER_DATA.assets.founderSignaturePath`* → Documented in `44_`; currently unreferenced at runtime.
  3. *`dist/` stale artifacts if `emptyOutDir` were disabled* → `emptyOutDir: true` is already enabled in `vite.config.ts:8`.
- **Rollback Strategy:** Restore `vite.config.ts` from pre-edit backup and run `npm run build`.

---

## 7. Exact Proposed File Scope (For Future Implementation)

- **`vite.config.ts`** (only file needed):
  - Convert `defineConfig({ ... })` to `defineConfig(({ command }) => ({ ... }))`.
  - Set `publicDir: command === 'build' ? false : 'public'`.
  - Add an inline `apply: 'build'` plugin whose `writeBundle` hook copies `public/` into `outDir` via `fs.cpSync` with a filter excluding only the owner-approved filenames.
- No changes to `src/`, `public/assets/`, `package.json`, `tsconfig.json`, CSS, or `qa-test.ts`.

---

## 8. Required Owner Decisions (Especially `DEC-003`)

1. **`DEC-003` Confirmation (Required for `scifinity-logo.png`):** Confirm whether build-time exclusion of `public/assets/scifinity-logo.png` (`20,738,057` B) from `dist/assets/` is authorized **while keeping the original file untouched in `public/assets/`**.
2. **Superseded Signatures Confirmation:** Confirm build-time exclusion of `public/assets/founder-signature.png` (`223,182` B) and `public/assets/founder-signature-transparent-candidate.png` (`138,490` B) from `dist/assets/`.
3. **Implementation Authorization:** Approve editing `vite.config.ts` using **Approach 2**.

---

## 9. What Remains Unverified

- **External/Hosting Dependencies:** Any external link, social preview scraper, or manual bookmark outside this repository that might directly request `/assets/scifinity-logo.png` or `/assets/founder-signature.png` on the deployed origin cannot be verified from local source files alone.
- **Production Hosting Headers & CDN Behavior:** Production `Cache-Control` and deployment pipeline behavior (e.g., whether the host runs `npm run build` and deploys `dist/`) were not audited in this local read-only assessment.
