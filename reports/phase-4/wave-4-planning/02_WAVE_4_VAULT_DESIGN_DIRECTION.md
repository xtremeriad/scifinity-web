# 02 — Wave 4 Design Direction: `/vault`

**Date:** 2026-12-07  
**Route:** `/vault` (`<main id="main-content" class="proto-vault">`)  
**Visual Identity:** Analytical Teal (`--color-teal-dark`, `--color-teal-subtle`) + Ink Navy (`--color-navy`) on clean paper (`#FFFFFF` / `#FAFBFD`)

---

## 1. Editorial Page Structure & Section-by-Section Layout

1. **Editorial Hero (`.proto-w4-hero--vault`):**
   - Left-aligned editorial hero replacing centered badge stacking:
     - Kicker: `${c.hero.eyebrow}` (`FREE KNOWLEDGE REPOSITORY`)
     - Display `h1`: `${c.hero.headline}` (`The Vault — Learn Smarter.`)
     - Supporting prose (`--measure-prose: 680px`): `${c.hero.supporting}`
     - Clean hairline access note (not a rounded pill badge): `${c.hero.accessNotice}`
2. **Interactive Repository & Filter Bar (`#vaultCategoryFilters` + `#vaultGrid`):**
   - **Header & Filter Controls:** Two-row or clean split header (`RESOURCE REPOSITORY` / `Analytical Tips & Frameworks`) paired with accessible filter buttons (`.vault-filter-btn`) preserving `data-category`, `data-cat-id`, and `?cat=` query-param pre-selection.
   - **Live Status Bar:** Subtle `aria-live="polite"` result counter (e.g., `Showing 6 of 6 resources` / `Showing 1 of 6 resources`) so keyboard and screen-reader users get immediate feedback.
   - **Resource Ledger / Structured Grid (`#vaultGrid`):**
     - Replace drop-shadow boxed cards with crisp `1px solid var(--color-border)` editorial resource entries (top teal/navy hairline accent on hover, clean metadata row: category label + academic level + read time).
     - Replace misleading `Free Access →` link-styled span with an honest, non-clickable editorial metadata tag (e.g. `Open Guide · ${res.readTime}`) so users do not click expecting a separate article page that does not exist.
   - **Empty State (`#vaultEmptyState`):**
     - When a filter yields `0` matches (specifically `Board Questions & Solutions (Planned)`), display a clean bordered editorial notice explaining that this collection is currently `PLANNED` and offering a 1-click `Show All Resources` reset button.
3. **Planned Expansion Charter (`c.plannedExpansion`):**
   - Replace the bright blue gradient box with a dignified hairline charter on `#FAFBFD` (`border-left: 4px solid var(--color-teal-dark)`), preserving `c.plannedExpansion.eyebrow`, `renderStatusBadge(c.plannedExpansion.status)` (`[PLANNED]`), `headline`, and `description`.
4. **Final Dark CTA (`section-dark`):**
   - Preserves `c.cta.headline`, `/programs`, and `/admission`.

---

## 2. Typography, Motion, Responsive & Accessibility

- **Typography:** Manrope display/body + `.tabular-nums` on resource counts (`01`–`06`) and read times.
- **Motion:** Subtle hairline border/background transition (`180ms`) on `.vault-filter-btn` and resource rows; disabled cleanly under `@media (prefers-reduced-motion: reduce)`.
- **Responsive:**
  - Desktop (`1440×900`): 3-column or 2-column structured editorial grid with generous breathing room.
  - Tablet (`768px`): 2-column grid; filter buttons wrap cleanly with `>= 44px` tap targets.
  - Mobile (`390×844`): 1-column stack with horizontal wrapping filter chips (`min-height: 44px`).
- **Accessibility:** `aria-pressed="true" | "false"` on `.vault-filter-btn`, `aria-live="polite"` result counter, visible `:focus-visible` (`2px solid var(--color-teal)`).
