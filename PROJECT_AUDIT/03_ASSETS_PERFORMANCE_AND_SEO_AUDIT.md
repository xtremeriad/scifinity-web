# 03 — Assets, Performance & SEO Audit

## 1. Public Asset Inventory (`public/assets/`)

| File | Size (Bytes) | Dimensions / Format | Status & Usage |
| :--- | :---: | :--- | :--- |
| `founder-web.jpg` | `90,948` | `1200×1500` JPEG | **Active** (Item 2): `placeholders.ts` & `HomePage.ts` (`/`, `/founder`). `founder.png` & `founder.jpg` deleted. |
| `scifinity-logo-web.webp` | `80,916` | `1200×1200` Lossless WebP (RGBA) | **Active** (Item 3): `assets.logoPath` in `placeholders.ts` (`Header.ts`, `MobileNav.ts`). |
| `scifinity-logo-dark-web.webp` | `106,132` | `1200×1200` Lossless WebP (RGBA) | **Configured** (Item 3): `assets.logoDarkPath` in `placeholders.ts` (ready for dark surfaces). |
| `scifinity-logo.png` | `20,738,057` | `4800×4800` RGB PNG (no alpha) | **Preserved** (unreferenced in active `src/`): kept on disk until owner authorizes deletion. |
| `founder-signature.png` | `223,182` | PNG | **Active**: `/why-scifinity` and `/founder`. *(Visual note: faint opaque light rectangle visible on `/founder` gradient hero.)* |
| `scifinity-social-qr.png` | `80,227` | PNG | **Active**: `Footer.ts` (rendered at `136×136`). |
| `adyanta-social-qr.png` | `314,595` | PNG | **Active**: `CollaborationPage.ts`. |

### Asset Observations
- **Logo Scale in Header**: Because `scifinity-logo-web.webp` is a `1:1` square asset containing both wordmark and small tagline, rendering at `height: 40px; width: auto;` (`40×40` px) makes `"WHERE INGENUITY MEETS CURIOSITY."` illegible (~2–3px) and visually compact relative to nav links.
- **Unoptimized Legacy Assets**: `scifinity-logo.png` (`19.78 MB`) is still copied into `dist/assets/` during `vite build` because it remains in `public/assets/`. Removing it after final owner approval will eliminate `~19.8 MB` from `dist/`.

---

## 2. Build & Bundle Performance (`npm run build`)

- **Build Output (`dist/`)**:
  - `dist/index.html`: `1.46 kB` (`gzip: 0.72 kB`)
  - `dist/assets/index-*.css`: `26.88 kB` (`gzip: 6.17 kB`)
  - `dist/assets/index-*.js`: `272.82 kB` (`gzip: 59.68 kB`, sourcemap `416.01 kB`)
- **Reproducible Browser Network Measurements (`http://localhost:4173/`, `1280×800`)**:
  - **Initial requests (`8` total, all `HTTP 200`)**:
    - Document `/` (gzip), `index-*.js` (gzip), `index-*.css` (gzip)
    - Images: `scifinity-logo-web.webp` (`80,916` B), `founder-web.jpg` (`90,948` B), `scifinity-social-qr.png` (`80,227` B) — `252,091` B (~`246.2 KB`) total image transfer on `/`
    - Fonts: `fonts.googleapis.com` CSS (`Manrope` 400–800, `Noto Sans Bengali` 400–700) + `fonts.gstatic.com` `.woff2` (`200 OK`)
- **Unverified Performance Metrics**:
  - **Lighthouse Desktop & Mobile scores, LCP, CLS, and INP**: **Unverified** (`lighthouse` CLI is not installed locally and `page.evaluate` is unsupported in the built-in browser tool; no synthetic scores invented).

---

## 3. SEO & Domain Audit

- **Dynamic Metadata (`src/utils/seo.ts`)**:
  - Updates `document.title`, `meta[name="description"]`, `meta[property="og:title"]`, `meta[property="og:description"]`, and `link[rel="canonical"]` per route.
  - **Gaps**: Does not update `og:url`; `index.html` lacks `<link rel="icon">` and `og:image`.
- **Sitemap & Robots (`public/sitemap.xml`, `public/robots.txt`)**:
  - `sitemap.xml` lists **13** routes and **omits 4 active routes**: `/collaboration`, `/connect`, `/privacy`, and `/terms`.
- **Conflicting Production Domain References (Unresolved)**:
  - `public/robots.txt` and `public/sitemap.xml` reference `https://scifinity.edu.bd/`.
  - Owner previously confirmed production URL `https://scifinity.vercel.app`.
  - Neither is confirmed canonical; external Vercel configuration has not been verified.
