# 03 — Wave 4 Design Direction: `/collaboration`

**Date:** 2026-12-07  
**Route:** `/collaboration` (`<main id="main-content" class="proto-collaboration">`)  
**Visual Identity:** Institutional Navy (`--color-navy`) for SCIFINITY Partnerships + Warm Editorial Paper/Emerald Accent for Adyanta Publishing & Student Creative Collaboration — maintaining clear institutional separation.

---

## 1. Core Architectural Goal

Condense the `28`-card, `6,033 px` desktop / `11,141 px` mobile vertical stack into a **structured, scannable editorial dossier** (~35–40% shorter) while preserving **100% of `isBn` bilingual switching** and **100% of `qa-test.ts` assertions** in the rendered DOM.

---

## 2. Section-by-Section Editorial Structure

1. **Editorial Hero (`.proto-w4-hero--collab`):**
   - Clean 2-column or left-aligned hero (`COLLABORATION & PARTNERSHIPS` / `Learn Beyond the Classroom` or existing EN/BN hero copy) with quick anchor links (`Academic Partnerships`, `Adyanta Publishing`, `Student Creative Roles`) so visitors can jump directly to their pathway.
2. **Band 1 — SCIFINITY Academic & Institutional Collaboration:**
   - Replace 3 boxed cards (`Academic Outreach`, `Guardian Partnership`, `Educational Exchange`) with a **3-column hairline editorial ledger** (`01`–`03`).
3. **Band 2 — Adyanta Educational Publishing (`#adyanta`):**
   - **2-Column Split Overview:**
     - Left: `About Adyanta` narrative, bilingual taglines (`কৌতূহল থেকে জ্ঞানের পথে।` / `From Curiosity to Knowledge.`), learning values strip (`জ্ঞান • কৌতূহল • আনন্দ • বিকাশ`), and official contact ledger (`01512-392682`, `team.adyanta@gmail.com`, `Banglabazar, Dhaka`).
     - Right: Framed `adyanta-social-qr.png` (`140×140 px`, matching `.proto-qr-frame` polish) + crisp **Independent Ecosystem Notice** (`border-left: 3px solid var(--color-navy)`).
   - **4-Column Hairline Product Catalog (`adyantaProducts`):** `Flash Cards`, `Writing Books`, `Story & Rhymes Books`, `Islamic Books` presented as a clean 4-column editorial strip instead of 4 shadowed cards.
4. **Band 3 — Student Creative Collaboration with Adyanta (`#student-collaboration`):**
   - **Interactive Role & Benefits Tabs / Accordion (or Dual-Column Ledger):**
     - Keep **all** content in the DOM (preserving `qa-test.ts` assertions on `WRITER`, `PROOFREADER`, `PRESENTER`, `PROMOTER`, `Other Creative Roles`, `Paid Student Collaboration`, `Benefits of Participating`, `MESSAGE FOR GUARDIANS`, and `5`-step process).
     - Group **Primary Creative Roles** (`WRITER`, `PROOFREADER`, `PRESENTER`, `PROMOTER` + `Other Creative Roles`) into a clean `2×2` hairline matrix + highlighted `Paid Student Collaboration` callout.
     - Present **Benefits of Participating** (`01`–`04`) as a 4-column hairline strip.
     - Refine **Message for Guardians** (`LET YOUR CHILD LEARN BEYOND THE CLASSROOM.`) into a dignified emerald-accented editorial charter (`border-left: 4px solid #15803D`, accessible `#14532D` text on `#F0FDF4`).
     - Present **How the Collaboration Works** (`01 APPLY` → `05 GET PAID`) as a clean 5-column horizontal progression bar (stacking cleanly on mobile).
     - Clean Eligibility & Application CTA (`WhatsApp: 01512-392682`, `Email: team.adyanta@gmail.com`).
5. **Band 4 — Final Dark CTA (`section-dark`):**
   - Preserves `Initiate an Institutional or Academic Discussion` + SCIFINITY WhatsApp/Email links.

---

## 3. Typography, Accessibility & Asset Notes

- Preserve `[lang="bn"]` optical line-height (`1.78`) and zero letter-spacing across all `isBn` blocks.
- Preserve `target="_blank" rel="noopener noreferrer"` on external WhatsApp links.
- Frame `adyanta-social-qr.png` cleanly (`width="140" height="140"`) without modifying the PNG file unless owner approves optimization (`W4-D3`).
