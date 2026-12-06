# 01 — Phase 3 Owner Decision Register
**SCIFINITY — Phase 3: Approved Visual Prototype Preparation**  
**Status:** Phase 2 Owner Decisions RECORDED | Phase 3 Prototype Preparation IN PROGRESS | Implementation NOT YET AUTHORISED

---

## 1. Approved Owner Decisions (Locked for Phase 3)

| ID | Topic | Approved Decision | Scope & Constraints | Status |
| :-: | :--- | :--- | :--- | :--- |
| **D1** | **Bengali Content Parity** | **Defer full parity; prepare a translation inventory.** | Do **not** auto-translate English copy or invent Bangla strings. Use only approved existing strings from `src/content/bn/index.ts` and `src/content/site-config.ts` in prototypes. Preserve existing language toggle behaviour. | **Approved (Parity Deferred)** |
| **D2** | **Homepage Consolidation** | **Option A:** Consolidate overlapping homepage sections while preserving complete information elsewhere. | Streamline overlapping philosophy/development grids on `/` (`10,170 px` → `≤ 6,500 px` target) while keeping full pedagogical progressions interactive on `/system` and dedicated routes. Do **not** invent or delete approved messaging. | **Approved** |
| **D3** | **Photography & Visual Assets** | **Option A:** Genuine 4-shot natural-light photography session paired with bespoke technical SVG illustrations. | Required subjects: (1) Founder portrait, (2) Semicircular classroom, (3) Handwritten Physics/Math notebook, (4) Uttara/Patuatuli centre interiors. Until genuine photos are supplied, use clearly marked development placeholders—never stock photos or AI-fabricated faces/classrooms. | **Approved (Photos Pending Supply)** |
| **D4** | **Archival Heavy Assets** | **Option A (Conditional):** Relocation permitted **only after** independent backup, SHA-256 checksum verification, and production build verification. | Applies to `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`) inside `public/assets/`. During Phase 3 preparation, do **not** move, modify, or delete any file in `public/assets/`. | **Conditionally Approved (Gated)** |
| **D5** | **Typography** | **Option B:** Retain `Manrope` and `Noto Sans Bengali`. Do **not** add `JetBrains Mono`. | Maintain existing zero-extra-font footprint. Achieve technical precision via `font-variant-numeric: tabular-nums`, clean uppercase label tracking, `[lang="bn"]` `line-height: 1.78`, and `640–680 px` prose measure. | **Approved** |
| **D6** | **Navigation Grouping** | **Option A:** Prepare an exact desktop and mobile navigation grouping map for separate owner approval. | Preserve all 11 canonical `NAVIGATION_ITEMS` destinations and their relative importance. Group cleanly for desktop (`1366×768` breathing room) and mobile drawer clarity without implementing yet. | **Approved (Proposal Pending Final Sign-off)** |

---

## 2. Distinction: Approved Decisions vs. Deferred Dependencies

- **Ready for Phase 3 Prototype Implementation (upon owner go-ahead):**
  - Layout, typography (`Manrope` + `Noto Sans Bengali`), and colour architecture on the 4 prototype targets (`/`, `/system`, `/programs/hsc`, mobile `/`).
  - Interactive technical SVG concepts (`HeroVisual`, 9-Stage Explorer, 10-Minute Bridge, 15-node `SemicircularClassroom`, HSC academic SVG motifs) using existing approved English/Bangla copy.
  - Development placeholder framing where genuine photography slots will reside.
- **Explicitly Deferred Dependencies (Require Separate Owner Action/Sign-Off):**
  1. **Full Bengali Translation Parity** → Blocked on owner-approved Bengali dictionary in `src/content/bn/` (tracked in `08_BENGALI_TRANSLATION_INVENTORY.md`).
  2. **Final Production Photography Integration** → Blocked on delivery of the 4 genuine natural-light SCIFINITY shoots (tracked in `09_ASSET_AND_PHOTOGRAPHY_REQUIREMENTS.md`).
  3. **Header Navigation Refactor** → Blocked on separate owner approval of `07_NAVIGATION_GROUPING_PROPOSAL.md`.
  4. **Archival Master Relocation (`~143 MB`)** → Blocked on completed independent backup + SHA-256 checksum audit + clean build verification.
