# 03 — Prototype 1: Homepage (`/`) Specification
**Target Viewport:** `1440×900` & `1366×768` Desktop | **Length Target:** `≤ 6,500 px` (down from `10,170 px`) | **Card Cap:** `≤ 18` cards (down from `42`) | **Centered Sections:** `≤ 4` (down from `9/15`)

---

## 1. Section-by-Section Architecture (Approved Consolidation)

1. **Hero & Institutional Ledger Strip (`55% / 45%` Split)**
   - **Left:** Editorial display headline (`.text-display` `clamp(38px, 5vw, 64px)`), concise value proposition, dual CTA (`Apply for Admission →` + `Explore Our System`).
   - **Right:** Upgraded interactive `HeroVisual` SVG (`480×380` viewBox) plotting SCIFINITY's 4 pillars (*15-Student Semicircle*, *9-Step Mastery*, *10-Min Bridge*, *Debug Loop*); hovering/clicking highlights the vector path and updates a crisp caption line.
   - **Bottom Strip:** Replace the 5 boxed white stat cards with a full-width **hairline institutional ledger** (`EST. 2014`, `MAX 15 STUDENTS`, `IUT EEE MENTOR`, `SSC / HSC / ADMISSION`, `EN & BN`).

2. **The Core Question (Open Editorial Pull-Quote)**
   - Replace the centered shadowed white card with an open `.container-prose` (`680 px`) editorial typographic block featuring a subtle `3px` vertical `--color-purple` rule and direct link to `/why-scifinity`.

3. **Core Pillars & 9-Step Learning Loop Preview**
   - Consolidate repetitive philosophy cards into a crisp 2-column sticky-rail or compact 4-item hairline index (*Concepts Before Memorization*, *Active Struggle & Debugging*, *Explanation as Proof*, *Diagnostic Assessment*), flowing directly into an **Interactive 9-Step Strip + Live Preview Card** (`LearningSystemFlow`) so visitors can click steps `01–09` on `/` and inspect a concise summary with a CTA to `/system` for the full deep-dive. *(Satisfies Decision D2 Option A by consolidating overlapping `How Students Develop` into `/system` rather than repeating 8 more cards on `/`.)*

4. **The Ten-Minute Bridge Experience**
   - Interactive 3-horizon timeline (*Past Foundation* → *Board Curriculum* → *Admission Horizon*) linked by an animated SVG bridge line (`320ms --ease-state`), updating focus cleanly on click/keyboard selection.

5. **Program Discovery (`SSC`, `HSC`, `Admission Test`, `Final Sprint`)**
   - Clean 4-column interactive comparison cards with unified proportions, clear subject tags, and preserved `#D69E2E` Gold distinction on `Final Sprint`.

6. **Founder & Mentor Spotlight (`#0D1B36` Midnight Band)**
   - Asymmetric portrait + bio diptych: **Development Placeholder Frame (`4:5`)** marked `[Pending Genuine Founder Editorial Portrait — Replacing founder-web.jpg]` paired with Rashed-uz-Zaman Noor's quote, `founder-signature-transparent-candidate-v2.png`, and `/founder` link.

7. **Verified Evidence & The Golden Seat**
   - Open editorial integrity statement (`/success` charter preview, removing the plain centered white box) paired above the warm `#FEF9EC` **Golden Seat** fellowship banner (`#975A16` accessible dark gold text + Gold CTA).

8. **Editorial Collaboration & Connect Diptych + Vault Preview**
   - Replace two stacked centered white cards (`Collaboration` and `Connect`) with an asymmetric **2-Column Editorial Diptych** separated by a `1px` vertical hairline, above the compact 4-track **Vault** resource strip.

9. **Two Dhaka Locations + Final Dark CTA + Refined Footer**
   - Side-by-side **Uttara Center** & **Patuatuli Center** cards, full-width `#0D1B36` closing CTA, and refined Footer styling wrapping `scifinity-social-qr.png` inside a clean dark-harmonized card frame.
