# 03 — Motion & Interaction System
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**  
**Guiding Principle:** Motion serves *comprehension, spatial orientation, and tactile feedback*—never unmotivated decoration. Every animation must run exclusively on GPU-composited properties (`transform`, `opacity`, `stroke-dashoffset`) and respect `@media (prefers-reduced-motion: reduce)`.

---

## 1. Core Motion Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp, confident deceleration for editorial entrances & drawers (no bouncy overshoot). |
| `--ease-state` | `cubic-bezier(0.4, 0, 0.2, 1)` | Interactive UI state switches, tabs, step transitions. |
| `--duration-micro` | `180ms` | Button hover/focus, link underline, badge state. |
| `--duration-state` | `320ms` | Inspector panel cross-fades, diagram sightline illumination, accordion height/fade. |
| `--duration-entrance` | `550ms` | Above/below-fold section reveals (`translateY(16px → 0)` + `opacity`). |

---

## 2. Detailed Motion & Interaction Specification

| Interaction Surface | Trigger | Behaviour | Duration & Easing | Mobile Adaptation (`≤ 768px`) | Reduced-Motion Alternative | Performance Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Hero Entrance & Interactive Centerpiece** | Initial page mount (`DOMContentLoaded`) + hover/click on pillar nodes | Staggered editorial headline + subcopy + CTA reveal (`0ms`, `80ms`, `160ms`); center isometric/architectural SVG nodes illuminate active pathway on hover/tap. | `550ms` `--ease-editorial` (`80ms` stagger); node highlight `240ms` | Disable hover tooltips; convert 4 pillar nodes into tappable chips revealing a 1-line summary below SVG. | Instant `opacity: 1`, zero `translateY` shift; click/tap still switches active pillar text cleanly. | Inline SVG + CSS transitions (`<8 KB`); zero canvas/WebGL runtime cost. |
| **2. Scroll-Triggered Editorial Reveals** | Single shared `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -48px 0px'`) | Elements enter once (`translateY(16px → 0)`, `opacity: 0 → 1`) and `unobserve` immediately. Cap grid stagger at `3` steps (`0/60/120ms`). | `550ms` `--ease-editorial` | Smaller vertical travel (`10px` instead of `16px`) to prevent scroll jank on lower-end Android devices. | `.reveal-init` forced to `opacity: 1; transform: none;` (`components.css` guard retained). | One observer instance site-wide; never animate `margin`/`height`. |
| **3. Ambient Background Movement** | Passive on Hero (`HeroVisual` subtle ambient drift) | Ultra-subtle slow vertical drift (`4px` max) on secondary orbital guide ring; **zero** looping animations in text-reading sections so prose stays calm. | `8s` `ease-in-out` infinite | Static on mobile to conserve battery & GPU fill-rate. | `animation: none` under `prefers-reduced-motion: reduce`. | Single composited SVG `<g>` layer; `will-change` omitted unless actively animating. |
| **4. Interactive Typography & Hairline Links** | `:hover`, `:focus-visible` on editorial CTAs and nav links | Crisp left-to-right `1.5px` underline draw (`scaleX(0 → 1)`) and subtle `3px` arrow nudge (`→`) on primary links. | `180ms` `--ease-editorial` | Touch-active highlight (`opacity: 0.85` / crisp `:focus-visible` ring) without sticky hover states. | Instant color/underline swap (`0.01ms`). | Pure CSS `transform: scaleX()`. |
| **5. Signature Diagram Animations** | Click / Keyboard (`Enter` / `Space` / Arrow keys) on `LearningSystemFlow`, `TenMinuteBridge`, `SemicircularClassroom`, `DebuggingFlow` | SVG connector paths draw smoothly (`stroke-dashoffset`) to the active stage; detail inspector panel cross-fades cleanly (`opacity: 0 → 1`, `translateY(6px → 0)`). | `320ms` `--ease-state` | Stepper chips scroll horizontally with `scroll-snap-type: x mandatory`; inspector sits directly underneath. | Instant panel swap + solid active highlight without path-draw sweep. | Keep SVG `<path>` count low (`<25` nodes) for zero frame drops. |
| **6. Hover & Focus States (Forms, Cards, Buttons)** | Pointer hover & keyboard `:focus-visible` | Subtle `2px` border tint shift to `--color-navy` / `--color-teal` and `--shadow-lvl2` elevation on *interactive* cards only. Distinct `2px solid --color-teal` + `2px` offset focus ring on all interactive controls. | `180ms` `--ease-state` | Disable elevation transform on touch; retain crisp border/background feedback on tap. | Remove `translateY` hover lift; keep border + focus-ring contrast changes intact. | Never apply hover lift to non-clickable static containers. |
| **7. Card & Accordion Interactions** | Click on FAQ/Philosophy/Collaboration disclosure items | Smooth opacity + micro-slide reveal of body text; chevron rotates `180deg`. | `240ms` `--ease-state` | Full-width tap targets (`min-height: 48px`). | Instant expand/collapse without rotation transition. | Prefer semantic `<button aria-expanded>` + CSS grid/opacity reveal. |
| **8. Route Page Transitions** | Client `Router` navigation (`pushState` / link click) | Subtle `160ms` cross-fade on `#app` main content slot on route mount + instant scroll-to-top (`behavior: 'instant'` unless hash anchor). | `160ms` `ease-out` | Identical `160ms` fade so SPA navigation feels crisp without delaying input. | Instant DOM swap (`0ms`). | No artificial delay before rendering fetched route chunks. |
| **9. Scroll-Based Storytelling (Long-Form)** | Native scroll position (`IntersectionObserver` chapter markers) | On `/why-scifinity` and `/system`, sticky left-rail chapter indicator highlights the active chapter (`01`, `02`, `03`...) cleanly as sections pass viewport center. | `220ms` `--ease-state` | Sticky top compact chapter pill/bar (`40px` height) or standard inline headings on `<768px`. | Highlight active chapter text immediately via class toggle. | Uses `IntersectionObserver` rather than continuous `scroll` event listeners—zero main-thread scroll blocking. |
