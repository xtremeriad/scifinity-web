# 04 — Prototype 2: System Page (`/system`) Specification
**Target Viewport:** `1440×900` Desktop | **Length Target:** `~4,600 px` (down from `6,788 px`) | **Objective:** Turn static pedagogical boxes into an interactive engineering showcase.

---

## 1. Section-by-Section Prototype Structure

1. **Architectural System Hero**
   - Left-aligned editorial header explaining student-centered mentorship and error debugging (`src/content/en/system.ts` copy preserved verbatim).

2. **Interactive 9-Stage Learning Loop Explorer (`LearningSystemFlow.ts`)**
   - **Top Rail:** `<div role="tablist">` horizontal 9-node stepper (`01 Why` → `09 Mastery Check`) connected by an animated SVG progress bar.
   - **Live Inspector Panel (`role="tabpanel"`):** Displays *Stage Number & Title*, *Pedagogical Action*, *Mentor Focus*, and *Student Outcome* cleanly with keyboard arrow-key navigation (`←`/`→`, `Home`, `End`) and `320ms` opacity/slide transitions.

3. **The Ten-Minute Bridge (`TenMinuteBridge.ts`)**
   - Scrubbable 3-horizon timeline (*Past* → *Present* → *Future*) showing how daily board lessons bridge prior prerequisites and university intuition.

4. **15-Position Semicircular Classroom Visualisation (`SemicircularClassroom.ts`)**
   - **Fixes Existing Discrepancy:** Plot all **`15`** semicircular workstation dots accurately (`θ = π * i / 14`, fixing the current `11`-dot SVG) around the central `MENTOR` podium (`viewBox="0 0 480 240"`).
   - **Interaction:** Hovering or tapping any student node illuminates a crisp `--color-teal` direct sightline vector (`stroke-dashoffset` draw) to the Mentor podium; paired with a clean *Classroom Environment Photo Slot (`16:10`)* placeholder alongside.

5. **Engineering Debugging Loop (`DebuggingFlow.ts`)**
   - Connected 5-stage horizontal/stepped diagnostic flow (*1. Independent Attempt* → *5. Diagnostic Retry*) with directional SVG connectors replacing an unbalanced `3+2` grid.

6. **Student Development Path (`StudentDevelopmentPath.ts`)**
   - Two-phase vertical/stepped editorial progression ladder (*Phases 01–04: Foundation* → *Phases 05–08: Autonomous Mastery*) along a continuous hairline spine—preserving all 8 milestones removed from `/` grid duplication.
