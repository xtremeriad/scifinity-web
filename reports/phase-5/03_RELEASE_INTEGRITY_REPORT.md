# 03 — Release Integrity Report (Phase 5.1)

**Date:** 2026-12-07  
**Mode:** READ-ONLY Inspection  

---

## 1. Protected Asset Checksums (Verified)

| Asset | Expected SHA-256 (Phase 3/4 Records) | Observed SHA-256 | Status |
| :--- | :--- | :--- | :---: |
| `public/assets/founder.jpg` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **Verified PASS** |
| `public/assets/founder.png` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | `717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978` | **Verified PASS** |
| `public/assets/scifinity-logo.png` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` | **Verified PASS** |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` | **Verified PASS** |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` | **Verified PASS** |

- `public/assets/adyanta-social-qr.png`: Verified intact (`314,595` bytes).

---

## 2. Content, Legal Routes & Configuration Integrity (Verified)

- **`src/content/**`:** `git diff --name-status -- src/content/` returned **empty** — zero approved English or Bengali content files modified.
- **Deferred Legal Routes (`LegalPage.ts`, `PrivacyPage.ts`, `TermsPage.ts`):** `git diff --name-status` returned **empty**; `sitemap.xml` excludes `/legal`, `/privacy`, `/terms`; `Footer.ts` does not expose legal links (**Reported by previous project records & `qa-test.ts`**).
- **Config & Dependencies (`package.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`, `index.html`, `robots.txt`, `sitemap.xml`):** `git diff --name-status` returned **empty** — zero unintended dependency or configuration modifications.

---

## 3. Production Bundle (`dist/`) Composition Findings (Verified)

- **Clean exclusions:** `PROJECT_AUDIT/`, `reports/`, screenshots, ZIP archives, and `founder-signature.png` / `founder-signature-transparent-candidate.png` are **not** included in `dist/`.
- **Archival master bloat in `dist/assets/` (Verified):** `filteredPublicCopyPlugin()` in `vite.config.ts` copies `public/assets/founder.jpg` (`61,267,414` bytes), `public/assets/founder.png` (`61,267,414` bytes), and `public/assets/scifinity-logo.png` (`20,738,057` bytes) into `dist/assets/`, adding **`~143.3 MB`** of unreferenced raw master files to the production build output.
- **Source maps in `dist/assets/` (Verified):** `build.sourcemap: true` emits `22` `.js.map` files into `dist/assets/`.
