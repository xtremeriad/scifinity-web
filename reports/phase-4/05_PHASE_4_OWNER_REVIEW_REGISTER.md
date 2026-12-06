# 05 — Phase 4 Owner Review & Decision Register
**Status:** Read-Only Assessment Complete — Awaiting Owner Sign-Off Before Any Phase 4 Implementation

---

## Decisions Requiring Owner Approval

| ID | Decision Topic | Context / Evidence | Options | Consequence |
| :-: | :--- | :--- | :--- | :--- |
| **P4-D1** | **Phase 4 Execution Pace** | Remaining scope covers `13` routes across `4` priority waves (`Wave 1` Conversion → `Wave 4` Resources/Partnerships). | **Option A (Recommended):** Approve wave-by-wave rollout starting with **Wave 1** (`/admission`, `/programs`, `/programs/ssc`, `/programs/admission`, `/programs/final-sprint`).<br>**Option B:** Approve all 13 pages in one batch. | Wave-by-wave protects `AdmissionForm.ts` and `qa-test.ts` stability with staged owner screenshots. |
| **P4-D2** | **`Header.ts`/`MobileNav.ts` `Resources` BN Alignment** | Per Phase 3.2 closure decision, the navigation dropdown label must be **`Resources`** in both EN & BN (currently `রিসোর্স` in `Header.ts`/`MobileNav.ts`). | **Approve** updating `'রিসোর্স'` → `'Resources'` inside `Header.ts` & `MobileNav.ts` at the start of Wave 1 (leaving `Footer.ts` column title untouched unless specified). | Aligns live code 100% with the Phase 3.2 owner decision. |
| **P4-D3** | **Genuine 4-Shot Photography Supply** | `/founder` (`4:5`), `/locations` (`4:3` × 2), `/why-scifinity` (`3:2`), `/`, `/system`, `/programs/hsc` currently use `[DEV PLACEHOLDER]` frames or passport-style `founder-web.jpg`. | **Option A:** Supply genuine WebP photographs prior to Wave 2/3.<br>**Option B:** Proceed with `[DEV PLACEHOLDER]` frames on Wave 1–3 and swap photos later. | Wave 1 (`/admission`, `/programs/*`) can proceed immediately without blocking on photography. |
| **P4-D4** | **Standalone Reduced-Motion Verification** | Runtime `prefers-reduced-motion: reduce` emulation (`page.emulateMedia()`) remains `NOT VERIFIED` in `webview_browser`. | **Approve** running a standalone Chromium Playwright verification script against the local preview build before any production release. | Closes the sole remaining accessibility verification gap. |
| **P4-D5** | **Banner/QR Optimization (`adyanta-social-qr.png`)** | `public/assets/adyanta-social-qr.png` is `314.6 KB` (`4×` heavier than `scifinity-social-qr.png`). | **Approve** optimizing `adyanta-social-qr.png` (`<60 KB` WebP/PNG) during Wave 4, or keep as-is. | Improves mobile payload on `/collaboration`. |
