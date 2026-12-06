# 01 — Master Visual Identity System
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**  
**Creative Direction:** *Premium Interactive Editorial Experience*

---

## 1. Audit Synthesis: Evidence vs. Design Diagnosis

### Verified Measured Findings (Phase 1)
- **Zero-Overflow Stability:** `95 / 95` tested route-viewport cells (`19` routes × `5` viewports) passed with `0px` horizontal overflow and `0` console/page errors.
- **Extreme Card & Badge Density:** `/` renders `42` cards and `38` badges across `10,170 px`; `/collaboration` renders `28` cards (`6,164 px`); `/system` renders `26` cards and `26` badges (`6,788 px`); `/connect` renders `25` cards (`6,407 px`).
- **Centered-Section Dominance:** `9/15` (`60%`) sections on `/`, `4/7` on `/system`, `4/5` on `/collaboration`, `7/9` on `/connect`, and `4/5` on `/locations` are horizontally centered.
- **Asset & Imagery Profile:** Only `1` web portrait (`founder-web.jpg`) appears across canonical pages; only `2` routes (`/` and `/system`) include inline SVGs; `founder.jpg` (`61.3 MB`), `founder.png` (`61.3 MB`), and `scifinity-logo.png` (`20.7 MB`) sit unused inside `public/assets/`.
- **Bilingual Drift:** `home-bn__1440x900.png` shows Bengali navigation/hero/headings mixed with untranslated English inner card bodies and quotes.

### Design Diagnosis (Root Causes)
- **Template Gravity:** Repeating the exact `16px`-radius white card with a `3px` colored top border flattens intellectual storytelling into SaaS feature tiles.
- **Semantic Dilution of Color:** Navy, Purple, Teal, and Gold currently decorate adjacent cards arbitrarily rather than signaling consistent pedagogical meaning.
- **Surface Friction on Dark Bands:** `founder-web.jpg` (studio-blue passport background) and `scifinity-social-qr.png` (unframed white sticker) clash against `#0D1B36` editorial dark surfaces.

---

## 2. Official Color System (Preserved Identity, Disciplined Usage)

All core brand tokens from `src/styles/tokens.css` are **retained** to protect existing brand equity:

| Role | Token | Hex | Strict Semantic Assignment |
| :--- | :--- | :---: | :--- |
| **Primary Institutional Navy** | `--color-navy` | `#16366B` | Primary CTAs, institutional headers, structural hairlines, active navigation states, mentor nodes. |
| **Editorial Midnight Surface** | `--color-surface-dark` | `#0D1B36` | High-contrast narrative bands (Founder Spotlight, Final CTA, Footer). Never overuse across >25% of a page. |
| **Diagnostic Teal** | `--color-teal` (`-dark: #065B64`) | `#087E8B` | Pedagogical mechanics, classroom sightlines, active interactive diagram states, step connectors. |
| **Discovery Purple** | `--color-purple` | `#6C3FD1` | Inquiry-driven prompts, open questions (*Why SCIFINITY*, *The Vault* curiosity highlights). |
| **Achievement Gold** | `--color-gold` | `#D69E2E` | **Strictly reserved** for *The Golden Seat* scholarship distinction and *Final Sprint* urgency accents. |
| **Paper Canvas** | `--color-background` | `#F7F8FC` | Primary editorial background; warm/cool neutral paper feel reducing glare. |
| **Elevated White Surface** | `--color-surface` | `#FFFFFF` | Interactive cards, comparison tables, form sheets, and active inspector panels only. |
| **Primary Ink / Muted Ink** | `--color-ink` / `--color-ink-muted` | `#172033` / `#475569` | Editorial prose (`#172033` on light achieves >14:1 contrast; `#475569` muted metadata). |

### Rules Eliminating Generic AI Patterns
1. **No Arbitrary 4-Color Top Borders:** Remove decorative `3px` cycling top borders (`Navy / Purple / Teal / Gold`) from generic text grids. Use `1px solid var(--color-border)` hairlines and typographic hierarchy instead.
2. **Gradient Restraint:** Restrict gradients strictly to subtle atmospheric section washes (`.section-hero` radial wash ≤ `6%` opacity tint) and the Golden Seat warm paper tint (`#FEF9EC`). Never apply neon/saturated multi-stop card gradients or excessive glassmorphism (`backdrop-filter: blur`) over dense text.
3. **Section Transition Discipline:** Alternate surface values intentionally—never stack two identical full-bleed dark `#0D1B36` bands, and separate light `#F7F8FC` vs. `#FFFFFF` editorial bands with `1px` architectural hairline rules or generous vertical whitespace (`88–120 px`) rather than heavy drop shadows.

---

## 3. Text & Background Contrast Standards

- **Light Surfaces (`#F7F8FC`, `#FFFFFF`):** Minimum `4.5:1` for body text (`#172033` and `#475569` pass easily); `3:1` minimum for large display/UI borders.
- **Dark Surface (`#0D1B36`):** Primary text `#FFFFFF`, secondary text `#CBD5E1` (avoid `#94A3B8` on small `12px` captions where contrast softens; upgrade dark-surface muted copy to `#CBD5E1` / `#94A3B8` only ≥ `14px`).
- **Gold Accent (`#D69E2E`):** Never use `#D69E2E` for small body text on white or cream backgrounds; pair `#D69E2E` fills with `#0D1B36` dark ink, or use deepened `#975A16` / `#854D0E` for text labels on `#FEF9EC` warm gold surfaces.

---

## 4. Brand Expression Principles

1. **Academic Credibility Without Coldness:** Structured numbered indices (`01`–`09`), crisp hairlines, and generous whitespace paired with warm human prose and authentic mentor presence.
2. **No Fabricated Hype:** Preserve SCIFINITY's signature ethical clarity (no fake testimonials, no invented GPA percentages) by turning honesty itself into an editorial design asset (manifesto layouts, signature endorsements).
3. **Protected Master Brand Assets:** Retain `brand-wordmark` / `scifinity-logo-web.webp` / `scifinity-logo-dark-web.webp` cleanly without distortion, recoloring, or unapproved overlays.
