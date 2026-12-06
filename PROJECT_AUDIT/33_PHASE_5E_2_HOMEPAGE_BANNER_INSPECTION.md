# SCIFINITY — Stage 5E-2 Preliminary Inspection: Homepage Initiative & Course Banners

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Authorization:** **READ-ONLY INSPECTION ONLY** (no source, CSS, content, or asset changes made)

---

## 1. Exact Source of `[TRANSLATION_REQUIRED]`

- **Location:** `src/pages/HomePage.ts:23-30` (hardcoded inline template string; **not** rendered via `StatusBadge.ts`).
- **Scope:** Displayed for **one** banner only — the top-of-page Bangla translation notice banner when `store.language === 'bn'` on `HomePage.ts` (and on the `3` SPA fallback routes that currently render `HomePage`).
- **Exact Current Markup (`HomePage.ts:23-29`):**
  ```html
  <div class="container mt-4" lang="bn">
    <div class="p-3" style="background: #FFFBEB; border: 1px solid #FDE68A; border-radius: var(--radius-sm); font-size: 13px; color: #92400E; display: flex; align-items: center; justify-content: space-between; box-shadow: var(--shadow-lvl1);">
      <span><strong>বাংলা সংস্করণ:</strong> ${bn.global.translationNotice}</span>
      <span class="status-tag review">[TRANSLATION_REQUIRED]</span>
    </div>
  </div>
  ```
- **Data Source (`src/content/bn/index.ts:17`):** `bn.global.translationNotice` = `'অনুমোদিত চূড়ান্ত বাংলা সংস্করণ প্রতিষ্ঠাতা কর্তৃক পর্যালোচনায় রয়েছে'` *(Note: `bn/index.ts:19` also defines `reviewTag: '[পর্যালোচনাধীন]'`, which is currently unused).*

---

## 2. Complete Inventory of Homepage Banners & Course/Initiative Blocks

| # | Section / Block | Official English Name | Source & Lines | Current Status & Source | EN vs. BN Rendering |
|---|---|---|---|---|---|
| **1** | **Bangla Translation Notice Banner** | N/A (BN-only notice) | `HomePage.ts:23-30`, `bn/index.ts:17` | Hardcoded `<span class="status-tag review">[TRANSLATION_REQUIRED]</span>` (not in `HOME_CONTENT`) | **EN:** Hidden. **BN:** Shows `"বাংলা সংস্করণ: অনুমোদিত চূড়ান্ত বাংলা সংস্করণ প্রতিষ্ঠাতা কর্তৃক পর্যালোচনায় রয়েছে"` + `[TRANSLATION_REQUIRED]`. |
| **2** | **Academic Offerings (4 Course Cards)** | `SSC Program`, `HSC Program`, `Admission Test Program`, `FINAL SPRINT Batch` | `HomePage.ts:187-215`, `en/home.ts:73-118` | `status: 'CONFIRMED'` (`en/home.ts:117`); no status badge rendered | **EN & BN:** Course names, summaries, subjects, and card CTAs render in EN; section CTA (`bn.global.exploreProgramsCta`) switches to `'প্রোগ্রামসমূহ দেখুন'`. |
| **3** | **Evidence & Student Stories Banner** | `'Success Is More Than a Number'` (`VERIFIED EVIDENCE`) | `HomePage.ts:279-299`, `en/home.ts:163-169` | Hardcoded `<span class="status-tag planned">COMING SOON</span>` (`HomePage.ts:286`); `en/home.ts:168` sets `status: 'COMING_SOON'` | **EN & BN:** Identical EN text (`SCIFINITY_OWNER_DATA.evidence.statusNotice`) and `COMING SOON` tag. |
| **4** | **The Golden Seat Banner** | `'The Golden Seat — An Opportunity to Learn'` | `HomePage.ts:302-321`, `en/home.ts:170-176` | `status: 'CONFIRMED'` (`en/home.ts:175`); no status badge | **EN & BN:** Title/description in EN; CTA switches in BN to `bn.global.exploreGoldenSeatCta` (`'গোল্ডেন সিট জানুন'`). |
| **5** | **The Vault Planned Expansion Banner** | `THE VAULT` / `plannedFeature` | `HomePage.ts:348-353`, `en/home.ts:182` | Hardcoded `<span class="status-tag planned">[PLANNED]</span>` (`HomePage.ts:350`) | **EN & BN:** Identical EN text (`'Comprehensive board question solutions with high-quality step-by-step explanations (Currently in Development).'`) and `[PLANNED]` tag. |
| **6** | **Collaboration Intro Banner** | `'Learn Beyond the Classroom'` (`COLLABORATION`) | `HomePage.ts:358-382`, `en/home.ts:119-126` | `status: 'CONFIRMED'` (`en/home.ts:125`) | **EN & BN:** Identical EN copy & CTA. |
| **7** | **SCIFINITY Connect Intro Banner** | `'Something on Your Mind?'` (`SCIFINITY CONNECT`) | `HomePage.ts:384-412`, `en/home.ts:154-162` | `status: 'CONFIRMED'` (`en/home.ts:161`) | **EN & BN:** Identical EN copy & CTA. |
| **8** | **Locations Summary Cards** | `Uttara Center`, `Patuatuli Center` | `HomePage.ts:430-443`, `en/home.ts:186-196` | Hardcoded `<span class="status-tag confirmed">Confirmed Hub</span>` (`HomePage.ts:435`) | **EN & BN:** Card copy in EN; section CTA switches in BN to `bn.global.viewLocationsCta` (`'লোকেশনসমূহ দেখুন'`). |
| **9** | **Final CTA Banner** | `'If you are looking for a place where understanding matters, begin here.'` | `HomePage.ts:448-465`, `en/home.ts:197-202` | No status badge | **EN & BN:** Headline/description in EN; primary/secondary CTAs switch in BN to `bn.global.applyCta` / `bn.global.exploreSystemCta`. |

---

## 3. `StatusBadge.ts` & Status Handling Analysis

- **Supported Values (`src/components/global/StatusBadge.ts:8-22`):**
  - `'PLACEHOLDER'` → `[PLACEHOLDER]`
  - `'REVIEW_REQUIRED'` → `[REVIEW_REQUIRED]`
  - `'PLANNED'` → `[PLANNED]`
  - `'TRANSLATION_REQUIRED'` → `[TRANSLATION_REQUIRED]`
  - `'CONFIRMED'` / `default` → `''` *(empty string)*
- **Runtime Consumers of `renderStatusBadge()`:** Only `src/pages/SuccessPage.ts:79` (`c.verificationNotice.status`) and `src/pages/VaultPage.ts:70` (`c.plannedExpansion.status`).
- **`HomePage.ts` Behaviour:** `HomePage.ts` does **not** call `renderStatusBadge()`. All `4` status spans in `HomePage.ts` (`L27`, `L286`, `L350`, `L435`) are hardcoded HTML.
- **`COMING_SOON` Gap:** `ContentStatus` (`src/content/types.ts:11`) includes `'COMING_SOON'`, but `StatusBadge.ts` has no `case 'COMING_SOON'` (it would render `''` if called). `HomePage.ts:286` hardcodes `COMING SOON` directly.
- **Ongoing vs. Launched Distinction:** Active/launched offerings (`SSC Program`, `HSC Program`, `Admission Test Program`, `FINAL SPRINT Batch`, `The Golden Seat`, `The Vault`, `Collaboration`, `SCIFINITY Connect`, `Locations`) carry `status: 'CONFIRMED'` in `en/home.ts` and render without placeholder/planned tags (except `Confirmed Hub` on Locations). Upcoming items use hardcoded `COMING SOON` (`storiesNotice`) or `[PLANNED]` (`vaultSummary.plannedFeature`).

---

## 4. Recommended Minimal Changes *(Separated from Verified Facts)*

To satisfy the owner's editorial direction (remove internal `[TRANSLATION_REQUIRED]` marker from visitor-facing UI while preserving official EN names, natural bilingual text, and existing status logic):
1. **Minimal Change (`HomePage.ts:27` only):** Replace the hardcoded internal token `[TRANSLATION_REQUIRED]` in the BN-mode notice banner with either:
   - **Option 1 (Reuse existing approved BN dictionary string):** `${bn.global.reviewTag}` (`[পর্যালোচনাধীন]` from `src/content/bn/index.ts:19`), or
   - **Option 2 (Remove the internal tag pill entirely):** Keep only `<span><strong>বাংলা সংস্করণ:</strong> ${bn.global.translationNotice}</span>` without any bracketed internal status tag.
2. **Keep `StatusBadge.ts` and all other homepage banners/sections untouched** unless the owner explicitly asks to alter `[PLANNED]` (`HomePage.ts:350`) or `COMING SOON` (`HomePage.ts:286`) as well.

### Proposed Production Files (If Authorized)
- `src/pages/HomePage.ts` (`L27` only) — or `src/content/bn/index.ts` only if the owner supplies new Bangla text.

---

## 5. Unresolved Questions Requiring Owner Approval

1. **For `HomePage.ts:27` (`[TRANSLATION_REQUIRED]`):** Should `[TRANSLATION_REQUIRED]` be replaced with the existing `bn.global.reviewTag` (`[পর্যালোচনাধীন]`), removed completely from the banner, or replaced with different owner-specified Bangla text?
2. **For `HomePage.ts:350` (`[PLANNED]` on Vault Board Solutions) and `HomePage.ts:286` (`COMING SOON` on Student Stories):** Confirm these two markers should remain as-is during Stage 5E-2 (since only `[TRANSLATION_REQUIRED]` was flagged under `A11Y-006`).
3. **For `A11Y-005` (`/collaboration` Bangla `<h1>`: `"सहयोगিতা ও যৌথ উদ্যোগ"`):** Separately confirm the intended Bangla replacement for the Devanagari `स`/`ह` characters (`"সহযোগিতা ও যৌথ উদ্যোগ"`).
