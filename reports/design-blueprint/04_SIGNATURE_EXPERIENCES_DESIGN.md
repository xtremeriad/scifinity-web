# 04 — Signature Visual Experiences Design
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**  
*Covers all 10 signature brand experiences. Every experience begins with an objective assessment of the current codebase implementation before specifying the Phase 2 upgrade.*

---

## 1. Homepage Hero Experience
- **Existing Assessment (`HomePage.ts` + `HeroVisual.ts`):** Clean 2-column split and crisp `60px` headline, but `HeroVisual.ts` (`viewBox="0 0 440 360"`) is a static isometric cube with a passive `.animate-pulse-glow` orb and 4 non-interactive floating pills, followed by 5 identical white proof cards.
- **Composition:** Asymmetric `55%` left editorial hook (`64px` display headline, concise subcopy, dual CTA) + `45%` right interactive **Pedagogical Architecture Schematic**; beneath, replace the 5 boxed cards with a sleek **hairline-divided institutional ledger strip** (`1px` vertical dividers, `tabular-nums`).
- **Visual Elements:** Precision architectural SVG showing SCIFINITY's 4 interconnected pillars (*15-Student Semicircle*, *9-Step Mastery*, *10-Min Bridge*, *Debug Loop*) linked to a central comprehension node.
- **Interaction & Animation:** Hovering or clicking any of the 4 nodes highlights its vector path (`stroke-dashoffset` / `--color-teal`) and updates a 1-line architectural caption inside the schematic; ambient ring drifts smoothly (`8s` subtle float, disabled on mobile/reduced-motion).
- **Responsive Behaviour:** Stacks vertically on `<960px`; the 4 schematic nodes become tappable horizontal chips directly beneath the SVG.

---

## 2. Nine-Stage SCIFINITY Learning Loop
- **Existing Assessment (`LearningSystemFlow.ts`):** Renders a 5+4 grid of cards where clicking only toggles a `.selected` border (`32` lines total)—creating a "dead click" perception with zero detail expansion.
- **Composition:** Two-part **Interactive Loop Explorer**:
  1. Compact horizontal **9-Node Numbered Stepper** (`01 Why` → `09 Mastery Check`) connected by a continuous SVG arc/line.
  2. Wide **Live Stage Inspector** card directly below (`#FFFFFF`, subtle `--shadow-lvl1`), split into *What Happens*, *Mentor's Role*, and *Student Shift*.
- **Interaction & Animation:** Clicking or using `←`/`→` arrow keys selects any stage (`aria-pressed="true"`), sweeps the SVG progress line to that stage (`320ms --ease-state`), and cross-fades the inspector panel.
- **Responsive Behaviour:** On `<768px`, the 9-node stepper becomes a horizontally snap-scrolling pill bar (`scroll-snap-type: x mandatory`) pinned above the full-width Inspector panel, eliminating 9 stacked mobile cards.

---

## 3. The Ten-Minute Bridge
- **Existing Assessment (`TenMinuteBridge.ts`):** 3 static cards (`Past / Present / Future`) with Step 02 pre-highlighted; clean copy, no interactive bridge motion.
- **Composition:** Horizontal **Three-Horizon Timeline** with an animated SVG span connecting *Prior Foundation (Past)* → *Board Curriculum (Today)* → *Admission Horizon (Future)*.
- **Interaction & Animation:** Clicking any horizon illuminates its span along the bridge arc and reveals a concrete classroom example (e.g., how today's SSC/HSC equation connects back to fundamentals and forward to university intuition).
- **Responsive Behaviour:** Converts to a vertical left-spine timeline on mobile (`<768px`) with crisp `2px` connecting line.

---

## 4. Student Development Path
- **Existing Assessment (`StudentDevelopmentPath.ts`):** 8-card `grid-4` with left teal borders (`Phase 01–08`). Visually indistinguishable from the 4-pillar philosophy grid and 9-step loop on `/`.
- **Composition:** Replace 8 separate boxes with a **Progressive Two-Phase Editorial Ladder**: *Foundation & Awareness (01–04)* and *Autonomous Mastery (05–08)* arranged along a clean vertical/stepped rule with subtle milestone nodes.
- **Interaction & Animation:** Scroll-linked subtle progressive highlight as the reader moves down `/system` (statically rendered cleanly on `/`).
- **Responsive Behaviour:** Single clean vertical spine on mobile, cutting height by `~50%` compared to 8 stacked cards.

---

## 5. Classroom Visualisation (15-Student Semicircle)
- **Existing Assessment (`SemicircularClassroom.ts`):** Clean card + SVG (`400×200`), **but** draws only **`11`** student dots despite the copy explicitly stating **`Max 15 Students`** / **`15 Student Workstations`**.
- **Composition:** Architectural split showcase: left interactive SVG blueprint (`15` accurately spaced semicircular nodes around the central `MENTOR` podium); right clean specification column (*Direct Eye Contact*, *Zero Backbenchers*, *Immediate Error Interception*).
- **Interaction & Animation:** Hovering/tapping any of the 15 student seats illuminates a crisp teal sightline vector (`stroke-dasharray` draw) directly to the Mentor podium, contrasting visually with a toggleable *"Traditional Row Classroom (Blind Spots)"* overlay.
- **Responsive Behaviour:** Stacks SVG above specifications on `<900px`; touch-tapping seats works identically to hover.

---

## 6. Learning Philosophy (*Why SCIFINITY*)
- **Existing Assessment:** Renders `24` cards over `5,631 px` on `/why-scifinity` and a 4-card grid + centered statement card on `/`.
- **Composition:** **Sticky Left-Rail Editorial Essay + Contrast Matrix**:
  - Open borderless pull-quote (`"Why do so many students go through years of schooling without genuinely enjoying or understanding what they study?"`).
  - Clean 2-column hairline comparison ledger (*Conventional Rote Coaching* vs. *SCIFINITY First-Principles Mentorship*) replacing redundant boxes.
- **Interaction & Animation:** Sticky chapter rail highlights active thesis (`IntersectionObserver`); subtle fade reveals on key quotes.
- **Responsive Behaviour:** Sticky rail collapses into clean top chapter kickers above each narrative block on `<960px`.

---

## 7. Program Discovery (`/programs` & Sub-Routes)
- **Existing Assessment:** Clean `/programs` hub (`3,463 px`) with 4 vertical cards + gold Final Sprint accent; sub-pages look visually identical (`0` diagrams/imgs).
- **Composition:**
  - **Interactive Track Switcher / Comparison Matrix** on `/programs` allowing students/parents to compare *SSC*, *HSC*, *Admission Test*, and *Final Sprint* by *Target Class*, *Core Subjects*, *Primary Focus*, and *Batch Cadence*.
  - On sub-pages, add a **Subject Focus & Weekly Rhythm Strip** with clean architectural icons.
- **Interaction & Animation:** Instant filter/highlight by student stage (*Class 9–10*, *Class 11–12*, *Admission*, *Post-Test Sprint*) without page reload overhead; clicking navigates cleanly to the sub-route.
- **Responsive Behaviour:** Horizontal swipeable comparison tabs on mobile (`360–390px`) instead of long vertical card stacks.

---

## 8. The Vault (Open Educational Resources)
- **Existing Assessment (`VaultPage`):** `2,938 px` with working `.vault-filter-btn` filters, but resource tiles look like uniform placeholder boxes.
- **Composition:** **Editorial Library Index**: crisp filter bar (`All`, `Study Tips`, `Exam Tips`, `Physics Tips`, `Math Tricks`) paired with structured typographic resource rows/cards displaying *Category*, *Resource Format*, and *Availability Status* cleanly.
- **Interaction & Animation:** Smooth filter cross-fade (`200ms`) with live empty/upcoming state clarity (`Currently in Development` banner styled cleanly as a library notice).
- **Responsive Behaviour:** Wrapping compact filter pills + 1-column library list on mobile.

---

## 9. Founder Presentation (`/` & `/founder`)
- **Existing Assessment (`FounderPage` & `/` Section 7):** Strong `#0D1B36` spotlight contrast on `/`, but `founder-web.jpg` has a flat bright blue passport background and `/founder` body text stretches to `832 px` wide.
- **Composition:**
  - On `/`: `#0D1B36` asymmetrical editorial diptych—environmental natural-light portrait (left) paired with credential kicker, concise quote with crisp `3px` gold/teal rule, and `founder-signature` mark (right).
  - On `/founder`: **Editorial Biography & Timeline** constrained strictly to `640–680 px` prose width (`container-prose`), pairing teaching milestones (`2014–Present`) along a hairline vertical spine.
- **Interaction & Animation:** Subtle entrance on portrait frame and signature line-reveal; clean focus states on CTA.
- **Responsive Behaviour:** Portrait scales cleanly (`aspect-ratio: 4/5`) above bio on mobile; `100%` readable line lengths (`16px`).

---

## 10. SCIFINITY Connect (`/connect` & `/` Band)
- **Existing Assessment (`ConnectPage`):** `6,407 px`, `25` cards, `7/9` centered sections, and a visible pill-overlap defect behind the quote `"Talk to us about your problems. Don't be afraid."`.
- **Composition:** Condense `/connect` into a **Calm, High-Trust Consultation Studio**:
  1. Reassuring editorial header + clean borderless pull-quote (fixing the overlap defect permanently).
  2. Interactive **7-Stage Support Cycle** compact horizontal/vertical stepper (Listen → Review).
  3. **Action-First Booking & Hub Split** elevated higher up the page (`Book Consultation` + `WhatsApp` + `Uttara / Patuatuli` appointment hours side-by-side).
- **Interaction & Animation:** Tab/accordion disclosure for *"Who Can Book"* and *"What SCIFINITY May Do"* so anxious students/parents aren't overwhelmed by `25` boxes before seeing how to reach out.
- **Responsive Behaviour:** Sticky bottom or quick-jump *"Request Consultation"* CTA on mobile; clean stacked location/booking panels.
