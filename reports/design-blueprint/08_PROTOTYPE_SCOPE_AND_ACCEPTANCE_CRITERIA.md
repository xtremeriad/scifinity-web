# 08 — Visual Prototype Scope & Acceptance Criteria
**Phase 3 Prototype Package (Planning Only — Do Not Build Yet)**

Before rolling out changes across all 16 canonical routes, the first visual prototype package must validate the **Premium Interactive Editorial Experience** across **4 representative experiences**:

---

## 1. Prototype Experience #1 — Desktop Homepage (`/`, `1440×900`)
### What It Must Demonstrate
1. **Above-the-Fold Editorial Authority:** Upgraded `HeroVisual.ts` with interactive 4-pillar hover/click switching + hairline institutional ledger strip replacing the 5 uniform proof boxes.
2. **Card-Fatigue Reduction:** Total desktop height reduced from `10,170 px` to **`≤ 6,500 px`**, card count reduced from `42` to **`≤ 18`**, and centered sections reduced from `9/15` to **`≤ 4`**.
3. **De-Boxed Editorial Statements:** `Core Question`, `Verified Evidence`, `Collaboration`, and `Connect` rendered as varied editorial layouts/pull-quotes rather than identical shadowed white cards.
4. **Refined `#0D1B36` Contrast:** Harmonized Founder Spotlight & styled Footer QR card frame.

---

## 2. Prototype Experience #2 — Interactive System Page (`/system`, `1440×900`)
### What It Must Demonstrate
1. **Live 9-Step Explorer (`LearningSystemFlow.ts`):** Clicking or keyboard-navigating any stage (`01–09`) animates the progress connector and updates the live Stage Inspector panel below (`aria-selected`, smooth `320ms` cross-fade).
2. **True 15-Node Semicircular Classroom (`SemicircularClassroom.ts`):** All `15` student workstations accurately rendered along the semicircle with interactive mentor-student sightline cones on hover/tap.
3. **Interactive 10-Minute Bridge & Debugging Flow:** Scrubbable horizon switcher (`Past → Present → Future`) and crisp 5-stage error-isolation diagram without generic stacked card repetition.

---

## 3. Prototype Experience #3 — Academic Program Page (`/programs/hsc` or `/programs`, `1440×900`)
### What It Must Demonstrate
1. **Editorial Track Differentiation:** Clean comparison/spec matrix (`SSC`, `HSC`, `Admission`, `Final Sprint`) and stage-specific STEM vector header motif.
2. **Structured Subject & Cadence Layout:** Hairline specification columns replacing generic bordered tiles, preserving `#D69E2E` Gold exclusivity on `Final Sprint`.
3. **Clear Conversion Path:** Uncluttered progression from curriculum depth → weekly debugging rhythm → `/admission`.

---

## 4. Prototype Experience #4 — Mobile Homepage (`/`, `390×844` & `360×800`)
### What It Must Demonstrate
1. **Zero Horizontal Overflow:** Strict `0px` horizontal scroll across both `390×844` and `360×800`.
2. **Mobile-Native Interactive Steppers:** Horizontally snap-scrolling 9-step pill rail (`scroll-snap-type: x mandatory`) above the Stage Inspector, cutting vertical card stack length dramatically.
3. **Clean Touch Ergonomics & Bengali Parity:** `≥ 44×44 px` tap targets, responsive mobile drawer, and complete Bengali (`বাংলা`) typography (`line-height: 1.78`) verification.

---

## 5. Prototype Sign-Off Acceptance Gate

| Gate | Pass Criterion |
| :--- | :--- |
| **Visual Craft** | Zero repetitive `3px` top-border card grids; varied asymmetric rhythm; no `/connect`-style quote overlaps. |
| **Interactive Proof** | Every signature diagram responds meaningfully to pointer + keyboard (`Tab`/`Arrow`/`Enter`). |
| **Responsive & Accessibility** | `0px` overflow across `1440px`, `1366px`, `768px`, `390px`, `360px`; `prefers-reduced-motion` disables motion cleanly. |
| **Performance & Hygiene** | `0` console/page errors; initial JS `≤ 35 KB` gzipped; `CLS = 0`. |
