# 09 — Asset, Photography & Archival Governance Plan
**Phase 3 Preparation Only:** Do **not** generate, move, rename, modify, or delete any file in `public/assets/` during this phase. Master logos and founder portraits remain strictly protected.

---

## 1. Approved 4-Shot Natural-Light Photography Brief (Pending Supply)

| # | Required Genuine Photograph | Target Placements | Aspect Ratio & Framing | Budget | Development Placeholder Rule (Until Supplied) |
| :-: | :--- | :--- | :---: | :---: | :--- |
| **1** | **Founder Portrait** | `/` Spotlight & `/founder` | `4:5` portrait (`~800×1000 px` WebP), warm natural light beside desk/whiteboard (replacing studio-blue `founder-web.jpg`) | `< 120 KB` | Clearly marked neutral `#1E293B` frame labeled `[DEV PLACEHOLDER: Genuine Founder Editorial Portrait — 4:5]`. |
| **2** | **Semicircular Classroom** | `/system` & `/locations` | `16:10` wide (`~1280×800 px` WebP), showing actual seating curve & mentor podium sightline | `< 140 KB` | Labeled editorial frame `[DEV PLACEHOLDER: Genuine Semicircular Classroom Photo — 16:10]`. |
| **3** | **Handwritten Physics / Math Notebook** | `/why-scifinity` & `/programs/hsc` | `3:2` landscape (`~960×640 px` WebP), overhead natural light showing genuine derivation work | `< 100 KB` | Labeled editorial frame `[DEV PLACEHOLDER: Genuine Physics/Math Notebook Photo — 3:2]`. |
| **4** | **Uttara & Patuatuli Centre Interiors** | `/locations` (and `/connect`) | `4:3` (`~800×600 px` WebP each), clean daylight classroom/reception views | `< 90 KB` each | Labeled editorial frame `[DEV PLACEHOLDER: Genuine Uttara / Patuatuli Center Photo — 4:3]`. |

*Strict Rule: Zero stock images or AI-generated portraits/classrooms may substitute for genuine SCIFINITY photography.*

---

## 2. Bespoke Technical SVG Concepts (Prototype Scope)
- Prototype-phase SVGs (`HeroVisual`, `LearningSystemFlow` progress arc, `15`-node `SemicircularClassroom`, `HSC` vector curves) may be drafted inline within components using strict `1.5px` stroke geometry (`#16366B`, `#087E8B`, `#6C3FD1`). Any exported standalone SVG production assets require separate owner review before release integration.

---

## 3. Conditional Archival Asset Relocation Procedure (Future Gated Execution)

Applies to `public/assets/founder.jpg` (`61.3 MB`), `public/assets/founder.png` (`61.3 MB`), and `public/assets/scifinity-logo.png` (`20.7 MB`):
1. **Step 1 — Pre-Relocation Checksum Baseline:** Compute and record `SHA-256` hashes of all 3 master files inside `public/assets/`.
2. **Step 2 — Independent Off-Workspace Backup:** Copy all 3 files to an owner-verified independent backup location (and/or dedicated non-public `/archive/master-assets/` directory) and verify `SHA-256` hash equality.
3. **Step 3 — Authorized Relocation & Reference Check:** Only after owner sign-off, remove the 3 heavy archival duplicates from `public/assets/` while keeping all active web assets (`founder-web.jpg`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`, `favicon.png`, `og-image.png`, QR codes, transparent signatures) untouched.
4. **Step 4 — Production Build Verification:** Run `npm run build` and verify zero broken asset references, intact rendered pages, and `~143 MB` reduction in `dist/assets/`.
