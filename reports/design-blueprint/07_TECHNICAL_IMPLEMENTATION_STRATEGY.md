# 07 — Technical Implementation Strategy
**Architecture:** Preserves existing **Vanilla TypeScript + Vite** SPA (`src/main.ts`, `src/router/index.ts`, `src/state/store.ts`). Zero external UI frameworks or animation libraries (no React, GSAP, Lottie, or Tailwind) are introduced.

---

## 1. Component-Level Implementation Plan

### Router & Lifecycle Discipline (`src/router/index.ts`)
- Maintain dynamic route code-splitting (`load: () => import('../pages/...')`) with optional `onMount(): () => void` cleanup return values so interactive listeners (`LearningSystemFlow`, `TenMinuteBridge`, `SemicircularClassroom`, `IntersectionObserver` chapter rails) disconnect cleanly on route transitions without leaking memory.
- Keep `updatePageSEO()` and `store.language` (`en` / `bn`) reactive hooks intact.

### Signature & Editorial Components (`src/components/`)
- **`HeroVisual.ts`:** Upgrade inline SVG with interactive `data-pillar` buttons/nodes and a lightweight `mountHeroVisual()` binder (`<3 KB`).
- **`LearningSystemFlow.ts`:** Refactor from border-only toggle into a two-part accessible `<div role="tablist">` / `<button aria-selected>` 9-step strip + live `#stageInspector` panel.
- **`TenMinuteBridge.ts` & `SemicircularClassroom.ts`:** Convert `SemicircularClassroom.ts` SVG to `15` mathematically plotted nodes (`θ = π * i / 14`) with interactive sightline `<line>` toggle; add `mountBridgeTimeline()` for interactive horizon switching.
- **New Lightweight Editorial Primitives (`src/components/editorial/`):**
  - `EditorialSplit.ts` (asymmetric sticky-rail + narrative list)
  - `PullQuote.ts` (clean `3px` left-rule quote replacing shadowed statement boxes and fixing `/connect` overlap)
  - `AccordionGroup.ts` (semantic `<button aria-expanded>` disclosures for `/collaboration` & `/connect`)

---

## 2. CSS Architecture & Token Strategy (`src/styles/`)

Retain modular CSS imports (`tokens.css` → `reset.css` → `typography.css` → `layout.css` → `components.css`), adding a dedicated `src/styles/editorial.css` layer:
- **New Tokens (`tokens.css`):** `--ease-editorial`, `--ease-state`, `--duration-micro/state/entrance`, `--measure-prose: 680px`.
- **Typography Enhancements (`typography.css`):** `[lang="bn"] { line-height: 1.78; letter-spacing: 0; }`, `.tabular-nums { font-variant-numeric: tabular-nums; }`.
- **Layout Archetypes (`layout.css`):** `.editorial-split` (`grid-template-columns: minmax(280px, 360px) 1fr`), `.hairline-ledger`, `.rail-sticky` (`position: sticky; top: 96px`).
- **Component Cleanup (`components.css`):** Deprecate decorative 4-color `border-top` utility cycles on non-interactive text cards.

---

## 3. Animation Implementation Approach

- **Single Shared Scroll Observer (`src/utils/reveal.ts`):** One `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -48px 0px'`) attaches `.reveal-visible` and immediately calls `observer.unobserve(el)`.
- **GPU-Only Properties:** Strictly animate `opacity`, `transform`, and SVG `stroke-dashoffset`.
- **Reduced Motion:** Retain and extend `@media (prefers-reduced-motion: reduce)` in `components.css` to cover all new SVG path draws and accordion transitions.

---

## 4. Accessibility, Performance Budgets & Testing Requirements

### Accessibility Requirements (WCAG 2.1 AA)
- Keyboard-navigable tabs/steppers (`ArrowLeft`, `ArrowRight`, `Home`, `End`, `Enter`, `Space`) on `LearningSystemFlow`, `TenMinuteBridge`, and `Programs` filter.
- Visible `:focus-visible` outlines (`2px solid var(--color-teal)`, `2px` offset) across all custom buttons and SVG interactive nodes.
- Descriptive `aria-label` / `role="img"` on interactive diagrams; `aria-hidden="true"` on purely decorative motifs.
- Minimum `4.5:1` text contrast across all `#0D1B36`, `#FEF9EC`, and `#F7F8FC` combinations.

### Performance Budgets
- **JS Bundle (initial `/` gzipped):** `≤ 35 KB`
- **CSS Bundle (gzipped):** `≤ 18 KB`
- **Per-Image WebP Budget:** `≤ 140 KB` (zero unused multi-megabyte masters inside `public/` after authorized archive cleanup)
- **Layout Shift (`CLS`):** `0.00` (explicit `width`/`height` on all images & SVGs)
- **Runtime Errors:** `0` console/page errors

### Responsive QA Matrix (Pre-Merge Gate)
- Re-run automated `Playwright` verification across the full **95-cell matrix** (`19` routes × `5` viewports: `1440×900`, `1366×768`, `768×1024`, `390×844`, `360×800`) requiring `0px` horizontal overflow, plus `EN`/`BN` parity and `prefers-reduced-motion` snapshots.
