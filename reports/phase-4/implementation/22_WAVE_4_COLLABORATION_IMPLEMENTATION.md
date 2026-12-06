# Wave 4 Route Implementation Report — `/collaboration`

**Date:** 2026-12-07  
**Route:** `/collaboration`  
**Owner Decision Applied:** `W4-D3 Option A` — preserve `public/assets/adyanta-social-qr.png` byte-for-byte (`314,595` bytes) and frame it cleanly at `140×140 px`.  
**Files Modified / Added:**
- `src/pages/CollaborationPage.ts`
- `src/styles/wave4.css` (`.proto-collaboration*`, `.proto-collab-*` scoped rules)
- `src/styles/main.css` (`@import './wave4.css';`)

---

## 1. Editorial Redesign Summary

`src/pages/CollaborationPage.ts` was refactored into `<main id="main-content" class="proto-collaboration">`, condensing `28` boxed cards (`6,033.21 px` desktop / `11,140.95 px` mobile) into a structured editorial dossier (`4,000.86 px` desktop `main` / `8,030.25 px` mobile `main`) while preserving 100% of EN/BN copy and `qa-test.ts` assertions:

1. **Editorial Hero + Section Anchors:** Clean hero (`Academic Collaboration`) with quick section pills (`Collaboration Pathways`, `Adyanta Publishing`, `Student Creative Collaboration`).
2. **Collaboration Pathways (`.proto-collab-grid-3`):** 3-column hairline ledger (`Guardian Partnership`, `Institutional Outreach`, `Peer Nomination & Access`).
3. **Adyanta Publishing Overview (`#adyanta`):** 2-column split pairing narrative, bilingual taglines (`কৌতূহল থেকে জ্ঞানের পথে।` / `From Curiosity to Knowledge.`), `Independent Ecosystem Notice`, and learning values (`জ্ঞান • কৌতূহল • আনন্দ • বিকাশ`) with framed `140×140 px` `adyanta-social-qr.png`, availability, location (`Banglabazar, Dhaka`), and contact links (`01512-392682`, `team.adyanta@gmail.com`), followed by the 4-column `Our Products` strip.
4. **Student Creative Collaboration (`#student-collaboration`):** `2×2` roles matrix (`WRITER`, `PROOFREADER`, `PRESENTER`, `PROMOTER`) + `Other Creative Roles`, Gold `Paid Student Collaboration` charter, 4-column `Benefits of Participating` strip, Emerald `MESSAGE FOR GUARDIANS` charter, 5-column `How the Collaboration Works` progression (`APPLY` → `GET PAID`), and WhatsApp/Email CTAs.
5. **Final Dark CTA:** Preserves `Initiate an Institutional or Academic Discussion` + SCIFINITY WhatsApp/Email links.

---

## 2. Verification & Screenshots

- `HTTP 200`, `0` console/page errors, `0 px` horizontal overflow (`1424.8px <= 1440px`, `375.2px <= 390px`).
- `adyanta-social-qr.png` loaded (`HTTP 200`, `140×140 px`, `314,595` bytes untouched).
- All 13 `<main>` links and all `qa-test.ts` Adyanta/Collaboration assertions verified.
- Screenshots (`reports/phase-4/implementation/screenshots/wave4-review/`): `collab-desktop-01.png`–`07.png`, `collab-mobile-01.png`–`16.png`.
