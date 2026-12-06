# 05 — Prototype 3: HSC Academic Program (`/programs/hsc`) Specification
**Target Viewport:** `1440×900` Desktop | **Approved Content Source:** `HSC_PROGRAM_CONTENT` (`src/content/en/programs.ts`) + `BATCHES` (`src/content/site-config.ts`)

---

## 1. Section-by-Section Prototype Structure

1. **Stage-Differentiated Editorial Hero**
   - Asymmetric header pairing `HSC_PROGRAM_CONTENT.hero` (`eyebrow`, `headline`, `positioning`) and dual CTAs (`Apply for HSC Batch →` linking to `/admission?prog=hsc` + `Explore Our System`) with a lightweight, stage-specific **HSC Analytical Vector Motif** (inline SVG representing vector/calculus & wave curves, `<3 KB`).

2. **HSC Advanced Subject Coverage (Interactive & Structured Layout)**
   - Renders `HSC_PROGRAM_CONTENT.subjects` (*Higher Mathematics*, *Physics*, *Chemistry*) in a clean 3-column architectural specification grid with numbered `tabular-nums` indices (`01`, `02`, `03`), semantic Navy/Purple/Teal accents, and **Notebook Study Photo Placeholder (`3:2`)** showing where a genuine handwritten Physics/Math derivation photograph will integrate.

3. **Pedagogical Synthesis & Student Expectations (Split Editorial Diptych)**
   - Replaces two matching shadowed boxes with an asymmetric `50/50` editorial comparison split separated by a `1px` vertical hairline:
     - Left: `admissionConnection` (*Early University Admission Synthesis*).
     - Right: `studentExpectations` (*Rigorous Problem-Solving Discipline*).

4. **HSC Cohort & Batch Availability (`Dawn`, `Zenith`, `Prime`, `Vesper`)**
   - Clean hairline-bordered 4-cohort schedule ledger pulling exact `BATCHES` data (`Max 15 Students`, `Uttara`, `Patuatuli`, exact `7:00 AM–8:30 AM` through `5:15 PM–6:45 PM` windows) with `tabular-nums` alignment and direct per-cohort enrollment links to `/admission?prog=hsc`.

5. **Focused Conversion Band**
   - Midnight `#0D1B36` closing CTA strip reinforcing small-batch seats (`Max 15`) and linking directly to `/admission?prog=hsc` or `/connect` for guardian consultation.
