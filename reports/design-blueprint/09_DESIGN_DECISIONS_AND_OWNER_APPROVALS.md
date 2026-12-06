# 09 — Design Decisions & Owner Approvals Required
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**  
*No implementation or asset work should begin until the owner reviews and approves the decisions below.*

---

## Decision 1 — Bengali (`BN`) Content Parity Scope
- **Audit Finding:** `home-bn__1440x900.png` shows navigation, hero, and select headings in Bengali while most card bodies, 9-step descriptions, Ten-Minute Bridge body, Founder quote, and Golden Seat copy remain in English.
- **Options:**
  - **Option A (Recommended):** Supply/approve complete Bengali translations for all sections on `/` and canonical routes before Phase 3 launch so `EN / বাংলা` is 100% consistent.
  - **Option B:** Keep the toggle visible only on fully translated pages, or temporarily label incomplete sections.
- **Consequence:** Choosing Option A guarantees full linguistic trust for Bengali-first guardians; leaving partial mixed-language sections undermines the premium editorial standard.

---

## Decision 2 — Homepage (`/`) Content Consolidation (`10,170 px` → `~6,000 px`)
- **Audit Finding:** Sections *What We Believe (4 cards)*, *9-Step Learning System (9 cards)*, and *How Students Develop (8 cards)* cover overlapping pedagogical themes across three separate multi-card grids, inflating `/` to `10,170 px` (`42` cards).
- **Options:**
  - **Option A (Recommended):** Consolidate *How Students Develop* on `/` into a concise link/summary inside the Philosophy/System flow (keeping the full 8-phase ladder interactive on `/system`), and render `Core Question`, `Verified Evidence`, `Collaboration`, and `Connect` as open editorial blocks rather than white boxes.
  - **Option B:** Retain all 15 sections on `/` verbatim, changing only visual styling (less height reduction, ~`7,800–8,200 px`).
- **Consequence:** Option A achieves the strongest editorial pacing and mobile ergonomics without deleting any message from the site overall.

---

## Decision 3 — Editorial Photography Shoot vs. Vector-Only Upgrade
- **Audit Finding:** Only `1` photograph (`founder-web.jpg` on a passport-blue studio backdrop) exists across `19` routes; zero classroom or study photos exist.
- **Options:**
  - **Option A (Recommended):** Conduct a lightweight 4-shot natural-light photography session (Founder portrait, Semicircular classroom, Handwritten physics/math notebook, Uttara/Patuatuli center interiors) paired with bespoke technical SVGs.
  - **Option B:** Retain `founder-web.jpg` (retouched/reframed into `#0D1B36`) and rely purely on custom architectural SVG illustrations across all pages.
- **Consequence:** Authentic photography delivers the largest single jump in real-world parent trust; Option B is faster to ship but remains purely diagrammatic.

---

## Decision 4 — Archival Heavy Masters Inside `public/assets/`
- **Audit Finding:** `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`) currently live inside `public/assets/`, causing Vite builds to copy `~143 MB` of unused masters into `dist/`.
- **Options:**
  - **Option A (Recommended):** During Phase 3 implementation, move the 3 master archival files out of `public/assets/` into a protected non-deployed `/archive/master-assets/` folder (or external backup) while keeping all web-optimized `.webp`/`.jpg`/`.png` assets untouched.
  - **Option B:** Leave them inside `public/assets/` (retaining `~143 MB` build bloat).
- **Consequence:** Option A drastically speeds up deployments and keeps CDN storage clean without losing any original master file.

---

## Decision 5 — Optional Technical Monospace Accent (`JetBrains Mono`)
- **Audit Finding:** `Manrope` + `Noto Sans Bengali` carry 100% of display, body, and numeric index UI cleanly.
- **Options:**
  - **Option A:** Add `JetBrains Mono` strictly for small stage indices (`01/09`), batch codes, and metadata kickers (with `Manrope` & `Noto Sans Bengali` unchanged).
  - **Option B (Zero-Font-Addition):** Keep strictly `Manrope` + `Noto Sans Bengali`, relying on `tabular-nums` + uppercase tracking for technical distinction.
- **Consequence:** Option B adds zero extra font weight/network requests; Option A adds a subtle `~15 KB` WOFF2 subset for sharper STEM editorial texture.

---

## Decision 6 — Header Navigation Grouping (`1366×768` Fit)
- **Audit Finding:** `10`+ flat top-level links create tight horizontal spacing at `1366×768`.
- **Options:**
  - **Option A (Recommended):** Group secondary routes cleanly under 2 accessible desktop dropdowns (*Programs* & *Institution*) so top-level bar stays uncluttered (`6–7` items + `EN/বাংলা` + `Apply Now`).
  - **Option B:** Keep all `10` links flat with tighter horizontal padding.
- **Consequence:** Option A improves visual breathing room and scannability on standard `1366×768` laptops.
