# 06 — Prototype 4: Mobile Homepage (`/`) Specification
**Target Viewports:** `390×844` (Modern Mobile) & `360×800` (Compact Mobile) | **Overflow Mandate:** `0px` horizontal overflow

---

## 1. Mobile Composition & Section Rhythm

1. **Header & Mobile Drawer:** Sticky compact header (`60 px` height) with `SCIFINITY` wordmark, `EN/বাংলা` toggle, compact CTA, and `44×44 px` hamburger trigger opening the full-screen/slide-over drawer (`mobile-drawer__390x844.png` baseline preserved).
2. **Hero Stacking (`38px` Display Headline):** Left-aligned headline (`line-height: 1.1`), concise subcopy (`16.5px`), full-width primary/secondary stacked CTAs (`min-height: 48px`), followed by the compact SVG schematic where the 4 pillars render as tappable chips underneath.
3. **2-Column Compact Institutional Ledger:** 2×2 + 1 full-width hairline stat cells instead of 5 tall vertical cards.
4. **Horizontal Snap-Scrolling 9-Step Explorer:** Replace 9 vertically stacked cards with a horizontally scrollable `scroll-snap-type: x mandatory` pill rail (`01 Why` → `09 Mastery Check`) pinned above the full-width live Stage Inspector card—saving `>1,200 px` of mobile scroll depth.
5. **Vertical Spine 10-Minute Bridge:** 3-horizon timeline connected along a `2px` left vertical Teal/Navy spine (`16px` padding).
6. **Programs Carousel / Stacked Track Selector:** Compact swipe/tab selector or crisp `16px`-padded vertical cards with `≥ 44px` button targets.
7. **Founder Portrait (`4:5`) + Bio + Signature (`#0D1B36`):** Portrait centered cleanly above quote (`16px` body, `line-height: 1.68` EN / `1.78` BN).
8. **Golden Seat, Vault & Locations:** Crisp stacked banners with generous `48–56 px` section padding and refined dark-framed footer QR block.

---

## 2. Mobile Motion & Performance Rules

- Disable infinite Hero ambient ring motion on `<768px` to preserve battery life.
- Reduce scroll-reveal vertical travel (`10px` max, `450ms` `--ease-editorial`) and strictly honor `@media (prefers-reduced-motion: reduce)`.
- Maintain `0px` horizontal overflow across both `390×844` and `360×800` (verified via automated viewport checks).
