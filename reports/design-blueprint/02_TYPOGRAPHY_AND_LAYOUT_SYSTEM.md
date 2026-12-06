# 02 — Typography & Layout System
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**

---

## 1. Typography System (Retaining `Manrope` + `Noto Sans Bengali`)

Per Phase 2 direction, **`Manrope`** (English) and **`Noto Sans Bengali`** (Bangla) are **retained**. Phase 1 confirmed crisp rendering on both scripts; the blueprint elevates hierarchy through scale precision, contrast, line-measure control, and numeric discipline rather than switching primary families.

*(Optional Owner Decision in `09`: adding `JetBrains Mono` strictly for index coordinates `01–09` and diagnostic tags, or retaining `Manrope` with `tabular-nums`.)*

### Responsive Type Scale & Weights

| Token / Class | Desktop (`1440px`) | Mobile (`360–390px`) | Weight | Line Height | Tracking | Usage Rule |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `.text-display` | `64px` (`clamp(38px, 5vw, 64px)`) | `38px` | `800` | `1.08` | `-0.03em` | Homepage Hero H1 only. High editorial presence. |
| `.text-h1` | `52px` (`clamp(32px, 4.2vw, 52px)`) | `32px` | `800` | `1.12` | `-0.025em` | Primary page H1 headers. |
| `.text-h2` | `38px` (`clamp(26px, 3.2vw, 38px)`) | `26px` | `750` | `1.20` | `-0.02em` | Major section titles. |
| `.text-h3` | `24px` (`clamp(20px, 2vw, 24px)`) | `20px` | `700` | `1.28` | `-0.015em` | Split-column subheads & interactive inspector titles. |
| `.text-lead` | `19px` (`clamp(16.5px, 1.4vw, 19px)`) | `16.5px` | `450` | `1.65` | `0` | Hero subcopy, section introductions, pull-quotes. |
| `.text-body` | `16px` | `15.5px` | `400` | `1.68` | `0` | Standard body prose (`Noto Sans Bengali`: `line-height: 1.78` for clean vertical glyph breathing room). |
| `.text-label` | `11.5px` | `11px` | `700` | `1.25` | `0.11em` | Uppercase chapter kickers (plain text + hairline rule, **not** pill-wrapped). |

### Paragraph Measure, Emphasis & Navigation Rules
1. **Strict Prose Measure (`60ch–68ch` / `640px–680px` max):** Immediately fixes `/founder`'s observed `832px` over-wide paragraph width (`founder__1440x900.png`).
2. **Bengla (`[lang="bn"]`) Optical Tuning:** Increase Bengali body `line-height` from `1.65` to `1.78` and reduce negative letter-spacing (`letter-spacing: 0`) on `[lang="bn"]` headings so Bangla matras/ascenders never clip or crowd.
3. **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to all stage indices (`01–09`), stats, batch sizes (`15`), and form counters (`0 / 15 min`).
4. **Clean Quote & Emphasis Styling:** Replace pill-like quote highlights (which caused the `/connect` overlap defect in `connect__1440x900.png`) with crisp `3px` left border editorial pull-quotes (`padding-left: 24px`, `italic` or high-weight lead).
5. **Navigation Typography:** `13.5px` weight `600` (`Manrope` / `Noto Sans Bengali`), dropdown-grouped to prevent crowding at `1366×768`.

---

## 2. Layout Architecture & Grid System

### Container Widths
- **Standard Editorial Container (`.container`):** `1240px` max-width (`24px` mobile / `40px` desktop horizontal padding).
- **Sticky-Rail / Reading Container (`.container-editorial`):** `1080px` max-width (supports a `360px` sticky left index/heading rail + `640px` right narrative column).
- **Long-Form Prose (`.container-prose`):** `680px` max-width (used on `/founder`, `/privacy`, `/terms`, `/success`).

### Section Spacing Rhythm
- **Desktop Vertical Rhythm:** `96px–120px` top/bottom padding for major bands; `64px` compact padding for transitional bands.
- **Mobile Vertical Rhythm:** `56px–72px` top/bottom padding; `0px` horizontal overflow strictly enforced.

### Eliminating Centered & Card Monotony
Replace the current `60%–78%` centered-section ratio with **5 repeating editorial archetypes**:
1. **Asymmetric Hero Split (`55%` Typography / `45%` Interactive Visual)** — Left-aligned editorial hook + interactive right schematic.
2. **Sticky Left-Rail Editorial Narrative (`35%` Sticky Chapter Header / `65%` Scrolling Hairline List)** — Eliminates `24`-card philosophy/support grids (`/why-scifinity`, `/system`, `/connect`).
3. **Interactive Horizontal Stepper + Live Inspector** — Used for the 9-Step System and 10-Minute Bridge.
4. **Architectural Spec Table / Hairline Matrix** — Used for program comparisons (`/programs`) and eligibility (`/golden-seat`).
5. **Full-Bleed Contrast Diptych (`#0D1B36` or `#FEF9EC`)** — Used sparingly (`1–2` times per page) for Founder Spotlight, Golden Seat, and Final CTA.

### Card Usage Governance
- **Allowed Card Use:** Only when comparing **3–4 distinct choices side-by-side** (Programs, Locations, Vault resources) or interactive selection tiles.
- **Card Cap Target:** Reduce `/` from `42` cards → `14–18` cards; `/collaboration` from `28` → `≤ 10`; `/connect` from `25` → `≤ 8`.
- **Single-Sentence Statement Rule:** Never wrap a 2-sentence quote or standalone paragraph inside a centered shadowed white card (`Core Question`, `Verified Evidence`, `Collaboration`, `Connect` on `/`). Render these as open editorial typography with subtle structural rules.
