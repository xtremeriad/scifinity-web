# 06 — Image & Illustration Strategy
**SCIFINITY Design Blueprint — Phase 2 (Planning Only)**  
*No assets are generated, modified, or deleted during Phase 2. Master logos and archival founder files remain strictly protected.*

---

## 1. Existing Asset Governance (`public/assets/`)

| Asset | Current Size | Disposition | Rationale |
| :--- | :---: | :--- | :--- |
| `scifinity-logo-web.webp` / `-dark-web.webp` | `80.9 KB` / `106.1 KB` | **RETAIN (Protected)** | Crisp production brand marks for light header and dark footer. |
| `favicon.png` / `og-image.png` | `12.0 KB` / `137.4 KB` | **RETAIN** | Approved interim metadata assets. |
| `founder-signature-transparent-candidate-v2.png` | `104.1 KB` | **RETAIN** | Cleanest transparent signature asset for `/founder`. |
| `founder-web.jpg` | `90.9 KB` | **REFINE / REPLACE (Phase 2 Shoot)** | Passport-blue studio backdrop clashes with `#0D1B36`; replace with a natural-light editorial portrait. |
| `scifinity-social-qr.png` | `80.2 KB` | **REFINE CONTAINER** | Wrap inside a dark-harmonized rounded frame in `Footer.ts` instead of an unstyled white square. |
| `adyanta-social-qr.png` | `314.6 KB` | **OPTIMISE** | Re-encode to `<50 KB` SVG or compressed WebP/PNG for `/collaboration`. |
| `founder.jpg` / `founder.png` / `scifinity-logo.png` | `61.3 MB` × 2 / `20.7 MB` | **ARCHIVE OUTSIDE `public/`** *(Owner Approval Required)* | Archival master originals sitting in `public/assets/` copy `~143 MB` into `dist/` builds unnecessarily. Move to a non-public `/archive/` folder when authorized. |

---

## 2. New Photography Requirements (Curated Editorial Shoot)

To eliminate the site-wide "stockless brochure" feel without using generic stock photos, capture **4 authentic SCIFINITY photographs**:
1. **Founder Editorial Portrait (`/` & `/founder`):** Natural-light portrait of Rashed-uz-Zaman Noor beside a whiteboard or study desk, warm neutral/navy depth (`4:5` portrait aspect ratio, `<120 KB` WebP).
2. **Semicircular Classroom Environment (`/system` & `/locations`):** Authentic wide shot demonstrating direct mentor-student sightlines (`16:10` landscape, `<140 KB` WebP).
3. **Diagnostic Study Macro (`/why-scifinity` & `/programs`):** Close-up editorial photo of handwritten physics/mathematics derivation notes (`3:2` landscape, `<100 KB` WebP).
4. **Campus Entrance / Study Space Thumbnails (`/locations`):** Clean daylight exteriors/interiors for Uttara Sector 9 and Patuatuli centers (`4:3`, `<90 KB` WebP each).

---

## 3. Original Vector Illustration & Diagram Plan

Unified **Architectural Technical Line-Art Style**: `1.5px` consistent stroke weight, rounded caps, Navy (`#16366B`) structural lines, Teal (`#087E8B`) active signals, and subtle `#E2E8F0` coordinate grid hairlines.

| Page / Component | Illustration Type | Aspect / Format |
| :--- | :--- | :--- |
| **`/` (`HeroVisual.ts`)** | Interactive 4-Pillar Architectural Schematic | Inline SVG (`480×380` viewBox) |
| **`/system` (`SemicircularClassroom.ts`)** | True `15`-node Semicircular Sightline Blueprint | Inline SVG (`480×240` viewBox) |
| **`/system` (`DebuggingFlow.ts`)** | Directed 5-Node Error Isolation Loop | Inline SVG + semantic HTML |
| **`/programs` & sub-routes** | Subtle STEM Header Line Motifs (Mechanics / Calculus / Synthesis) | Lightweight inline SVG (`<3 KB` each) |
| **`/locations`** | Clean Vector Schematic Locator Maps (Uttara Sector 9 & Patuatuli landmarks) | Inline SVG (`400×240` viewBox) |

---

## 4. Optimisation & Loading Strategy

- **Formats:** Serve all new photography as **WebP** (with AVIF optional progressive `<picture>` if build pipeline adds it) sized at `1x` and `2x` (`srcset`), strictly `<140 KB` per image.
- **Attributes:** Always declare explicit `width` and `height` attributes to guarantee `CLS = 0`.
- **Loading Priority:** Hero visuals (`eager`, `fetchpriority="high"`); all below-the-fold photography and footer QR (`loading="lazy"`, `decoding="async"`).
