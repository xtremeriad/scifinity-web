# 03 — `/programs/ssc` Implementation Report (Wave 1, Route 3)
**Status:** Implemented & Verified Locally  
**Files Modified:** `src/pages/SscProgramPage.ts`, `src/router/index.ts` (`onMount: m.bindSscProgramEvents`).

---

## Summary of Changes
- Adopted the approved HSC Prototype 3 editorial layout while preserving `SSC_PROGRAM_CONTENT` and `BATCHES` verbatim.
- Built an SSC-specific **4-Subject Interactive SVG Blueprint** (`#protoSscMotif`: General Mathematics geometric proof, Higher Mathematics coordinate curve, Physics wave, Chemistry atomic hexagon) with synchronized `role="tab"` selector buttons and subject rows.
- Preserved `methodology` points and `studentFit` inside `.proto-diptych`, 4-cohort `BATCHES` schedule ledger, and `/admission?prog=ssc` CTAs.

## Verification
- **Responsive (`0 px` overflow, `0` errors):** `1440×900` (`3,115.82 px`), `768×1024` (`4,288.75 px`), `390×844` (`6,617.33 px`), `360×800` (`6,830.66 px`).
- **Interactions:** Click `[data-ssc-tab="2"]` updated `#protoSscMotifNote` to `Physics`; `ArrowRight` moved focus to `Chemistry` (`[data-ssc-tab="3"]`).
- **Conversion Link:** Clicking `a[href="/admission?prog=ssc"]` navigated to `/admission?prog=ssc` with `SSC` pre-selected.
- **Screenshots:** `w1-programs-ssc__1440x900.png`, `w1-programs-ssc__390x844.png`.
