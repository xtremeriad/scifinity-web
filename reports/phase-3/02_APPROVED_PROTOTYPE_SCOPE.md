# 02 — Approved Phase 3 Prototype Scope
**SCIFINITY — Phase 3: Approved Visual Prototype Preparation**

---

## 1. Purpose of the Phase 3 Prototype Package

Validate the **Premium Interactive Editorial Experience** direction across **4 representative targets** before any full-site rollout. All prototypes will strictly run within the existing **Vanilla TypeScript + Vite** architecture (`src/main.ts`, `src/router/index.ts`, `src/state/store.ts`), introducing zero third-party UI frameworks or animation libraries.

---

## 2. Approved Four Prototype Targets

| # | Prototype Target | Primary Proof Objective | Detailed Specification |
| :-: | :--- | :--- | :--- |
| **1** | **Homepage (`/`) — Desktop (`1440×900`, `1366×768`)** | Demonstrate editorial pacing (`10,170 px` → `≤ 6,500 px`), card consolidation (`42` → `≤ 18`), expressive typography, purposeful motion, interactive Hero/Loop/Bridge previews, Founder spotlight, Collaboration/Connect diptych, and refined Footer QR framing. | `03_HOMEPAGE_PROTOTYPE_SPECIFICATION.md` |
| **2** | **System Page (`/system`) — Desktop (`1440×900`)** | Demonstrate deep pedagogical interactivity: 9-stage Learning Loop Explorer with live inspector, 2-phase Student Development Path, scrubbable Ten-Minute Bridge, accurate 15-position `SemicircularClassroom` sightlines, and Debugging Flow. | `04_SYSTEM_PROTOTYPE_SPECIFICATION.md` |
| **3** | **Academic Program (`/programs/hsc`) — Desktop (`1440×900`)** | Demonstrate how a core academic track elevates subject rigor (*Higher Math*, *Physics*, *Chemistry*), university admission synthesis, expectations, and 4-cohort batch structure (`Dawn`, `Zenith`, `Prime`, `Vesper`) toward `/admission?prog=hsc`. | `05_HSC_PROGRAM_PROTOTYPE_SPECIFICATION.md` |
| **4** | **Mobile Homepage (`/`) — `390×844` & `360×800`** | Prove responsive editorial ergonomics: mobile drawer, `15.5px` / `38px` mobile typography, horizontal snap-scrolling steppers, touch-friendly targets (`≥ 44px`), battery-safe motion adaptation, and `0px` horizontal overflow. | `06_MOBILE_HOMEPAGE_PROTOTYPE_SPECIFICATION.md` |

---

## 3. Shared Cross-Prototype Design Mandates

1. **Preserved Brand & Colour System (`src/styles/tokens.css`):** Deep Academic Navy (`#16366B`), Midnight (`#0D1B36`), Diagnostic Teal (`#087E8B`), Discovery Purple (`#6C3FD1`), Achievement Gold (`#D69E2E` reserved exclusively for Golden Seat / Final Sprint), Off-White Paper (`#F7F8FC`), Primary Ink (`#172033`).
2. **Approved Typography (`Option B`):** `Manrope` (English) and `Noto Sans Bengali` (Bangla), `font-variant-numeric: tabular-nums`, strict `640–680 px` prose measure, and zero added web fonts.
3. **Component & Surface Discipline:** Eliminate repetitive `3px` colored top-border card grids; reserve bordered cards strictly for comparable items; render standalone statements (`Core Question`, `Verified Evidence`) as open editorial typography.
4. **Purposeful Motion & Accessibility:** GPU-only transitions (`transform`, `opacity`, `stroke-dashoffset`), single shared `IntersectionObserver` reveal system, full keyboard navigation (`Tab`, `Enter`, `Space`, Arrow keys), `:focus-visible` `2px` Teal rings, and `@media (prefers-reduced-motion: reduce)` parity.
5. **Strict Asset & Content Discipline:** Zero invented text or auto-translated Bangla; clearly labeled development photo frames until the 4 genuine SCIFINITY photos are supplied; zero modifications to protected master files.
