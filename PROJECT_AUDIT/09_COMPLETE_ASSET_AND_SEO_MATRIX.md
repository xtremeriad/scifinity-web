# 09 — Complete Asset & Route-Level SEO Matrix

## 1. Complete Asset Inventory

### A. Public Raster & Brand Assets (`public/assets/`)
| Path | Format & Alpha | Dimensions | File Size | Classification & Runtime Usage | Status |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `public/assets/scifinity-logo.png` | RGB PNG (no alpha) | `4800×4800` | `20,738,057` B | **Original Master Logo** — `0` runtime references in `src/` | **Preserved** (pending deletion approval) |
| `public/assets/scifinity-logo-web.webp` | Lossless WebP (RGBA) | `1200×1200` | `80,916` B | **Optimized Light Variant** — Active via `SCIFINITY_OWNER_DATA.assets.logoPath` (`Header.ts`, `MobileNav.ts`) | **Active** (visually compact at `40×40`) |
| `public/assets/scifinity-logo-dark-web.webp` | Lossless WebP (RGBA) | `1200×1200` | `106,132` B | **Optimized Dark Variant** — Centrally configured via `assets.logoDarkPath` in `placeholders.ts` | **Configured** (awaiting dark-surface placement) |
| `public/assets/founder-web.jpg` | JPEG | `1200×1500` | `90,948` B | **Optimized Founder Portrait** — Active in `HomePage.ts` (`280×350`) and `FounderPage.ts` (`320×400`) | **Active** (`founder.png`/`.jpg` deleted) |
| `public/assets/founder-signature.png` | RGB PNG (no alpha) | `1200×320` | `223,182` B | **Founder Signature** — Used on `/why-scifinity` and `/founder` | **Active** (faint opaque box on gradient hero) |
| `public/assets/scifinity-social-qr.png` | RGBA PNG | `1024×1024` | `80,227` B | **SCIFINITY Social QR** — Used in `Footer.ts` (`136×136`) | **Active** |
| `public/assets/adyanta-social-qr.png` | RGBA PNG | `1024×1024` | `314,595` B | **Adyanta Social QR** — Used in `CollaborationPage.ts` | **Active** |

### B. Inline SVGs, Fonts, CSS & Media
- **Inline SVGs (`3` total)**:
  1. `src/components/global/Header.ts:47` — `24×24` hamburger menu icon (`#mobileNavToggle`).
  2. `src/components/signature/HeroVisual.ts:13` — `460×420` geometric hero illustration (`/`).
  3. `src/components/signature/SemicircularClassroom.ts:23` — `400×200` semicircular seating diagram (`/system`).
- **Fonts**: Google Fonts `<link>` in `index.html` (`Manrope` weights `400;500;600;700;800`; `Noto Sans Bengali` weights `400;500;600;700`). Zero `@font-face` or `url(...)` rules in `src/styles/*.css`.
- **Background Graphics / Videos / Audio**: None (`0` video/audio files, `0` CSS background image `url(...)` references).
- **Unreferenced / Missing Asset Slots**: `classroomPhotoUttaraPath: undefined`, `classroomPhotoPatuatuliPath: undefined` (`placeholders.ts`); no favicon (`<link rel="icon">`) or `og:image` in `index.html`.

---

## 2. Route-Level SEO Matrix (All 17 Routes)

- **Global Indexing & Robots (`public/robots.txt`)**: `User-agent: *`, `Allow: /`, `Sitemap: https://scifinity.edu.bd/sitemap.xml`.
- **Canonical & OpenGraph (`src/utils/seo.ts`)**: Dynamically sets `document.title`, `meta[name="description"]`, `og:title`, `og:description`, and `<link rel="canonical">` (`window.location.href.split('?')[0]`). Does **not** update `og:url`; no JSON-LD structured data present; no favicon or `og:image`.
- **Unresolved Production Domain Decision**: `robots.txt` and `sitemap.xml` use `https://scifinity.edu.bd/`, conflicting with previously confirmed `https://scifinity.vercel.app`.

| Route | Title (`ROUTE_MAP`) | Meta Description (Summary) | `h1` / `h2` | In `sitemap.xml`? | Indexing |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `/` | `SCIFINITY — Where Learning Becomes Understanding` | Mentor-led educational ecosystem for SSC, HSC and Admission Test students... | `1` / `13` | Yes (`1.0`, `weekly`) | Indexable |
| `/why-scifinity` | `Why SCIFINITY — Educational Philosophy & Origin` | Learn why SCIFINITY was founded in 2014... | `1` / `6` | Yes (`0.9`, `monthly`) | Indexable |
| `/system` | `Our System — Student-Centered Learning & Debugging` | Discover the 9-stage learning loop, 10-Minute Bridge... | `1` / `4` | Yes (`0.9`, `monthly`) | Indexable |
| `/programs` | `Academic Programs — SSC, HSC & Admission Test` | Structured small-batch preparation (max 15 students)... | `1` / `3` | Yes (`0.9`, `weekly`) | Indexable |
| `/programs/ssc` | `SSC Program (Classes 9–10) — SCIFINITY` | Build robust conceptual foundations behind the SSC syllabus... | `1` / `3` | Yes (`0.8`, `weekly`) | Indexable |
| `/programs/hsc` | `HSC Program (Classes 11–12) — SCIFINITY` | Rigorous Higher Math, Physics, and Chemistry for HSC... | `1` / `3` | Yes (`0.8`, `weekly`) | Indexable |
| `/programs/admission` | `Admission Test Program — SCIFINITY` | Engineering university and university A-Unit admission prep... | `1` / `3` | Yes (`0.8`, `weekly`) | Indexable |
| `/founder` | `Founder & Mentor — Leadership & Teaching Background` | Meet the founder: BSc in EEE from IUT... | `1` / `5` | Yes (`0.8`, `monthly`) | Indexable |
| `/success` | `Success & Stories — Evidence & Mastery Outcomes` | How SCIFINITY defines genuine student mastery... | `1` / `4` | Yes (`0.8`, `monthly`) | Indexable |
| `/golden-seat` | `The Golden Seat — Tuition Support Opportunity` | Tuition support for one deserving, determined student... | `1` / `3` | Yes (`0.8`, `monthly`) | Indexable |
| `/vault` | `The Vault — Free Study, Exam, Physics & Math Tips` | Free public repository of analytical frameworks... | `1` / `2` | Yes (`0.8`, `weekly`) | Indexable |
| `/collaboration` | `Collaboration — Academic & Institutional Partnerships` | Fostering academic synergy between educators, institutions... | `1` / `4` | **No (Missing)** | Indexable |
| `/connect` | `SCIFINITY Connect — Student & Guardian Consultation` | A private consultation opportunity for students and guardians... | `1` / `10` | **No (Missing)** | Indexable |
| `/locations` | `Locations — Uttara & Patuatuli Centers (Dhaka)` | Explore SCIFINITY’s dual Dhaka hubs... | `1` / `2` | Yes (`0.8`, `monthly`) | Indexable |
| `/admission` | `Admission Application — Apply for SCIFINITY Cohorts` | Apply for a selective 15-student batch... | `1` / `2` | Yes (`1.0`, `always`) | Indexable |
| `/privacy` | `Privacy Policy — SCIFINITY` | Information management and student data privacy practices... | `1` / `9` | **No (Missing)** | Indexable |
| `/terms` | `Terms of Admission — SCIFINITY` | Academic expectations, batch attendance, and code of conduct. | `1` / `16` | **No (Missing)** | Indexable |
