# SCIFINITY — Phase 6.0 Current-State Assessment

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Phase / Task:** Phase 6.0 — Read-Only Audit & Current-State Assessment  
**Baseline:** Post-Phase 5E Closure (`47_`, `48_`, `49_`)

---

## 1. Current Technical Architecture

- **Framework & Build (`package.json`, `vite.config.ts`, `tsconfig.json`):**
  - Vanilla TypeScript (`^5.4.5`, `strict: true`) + Vite (`^5.2.11`) SPA (`type: "module"`). Zero runtime UI framework dependencies (no React/Vue/Next.js).
  - `vite.config.ts` uses `defineConfig(({ command }) => ...)` with `publicDir: command === 'build' ? false : 'public'`, `emptyOutDir: true`, `sourcemap: true`, and `filteredPublicCopyPlugin()` (excluding `founder-signature.png` and `founder-signature-transparent-candidate.png` from `dist/assets/`).
- **Routing & Code-Splitting (`src/router/index.ts`, `src/main.ts`):**
  - Custom History API SPA router (`pushState`, `replaceState`, `popstate`) mounted at `#app` (`index.html:25`).
  - `ROUTE_MAP` defines `19` canonical routes (`HomePage.ts` statically imported & pre-cached; `18` route modules dynamically imported via Vite `import()`), `REDIRECT_MAP` redirects `/programs/admission-test` → `/programs/admission`, and unknown paths fall back to `/`.
  - Monotonic `navigationId` + `pendingNavigationId` prevent rapid-navigation and store-update race conditions; `try/catch` renders a non-technical retry UI on chunk failure.
- **Component & Styling Organization (`src/components/`, `src/styles/`):**
  - Template-literal HTML renderers across `global/` (`Header.ts`, `MobileNav.ts`, `Footer.ts`, `StatusBadge.ts`), `signature/` (`HeroVisual.ts`, `LearningSystemFlow.ts`, `TenMinuteBridge.ts`, `StudentDevelopmentPath.ts`, `SemicircularClassroom.ts`, `DebuggingFlow.ts`), and `functional/AdmissionForm.ts` (co-located `bindAdmissionFormEvents()`).
  - Design System V2.0 CSS (`tokens.css`, `typography.css`, `components.css`, `layout.css`, `reset.css`, `main.css`).
- **Content & Language Architecture (`src/content/`, `src/state/store.ts`):**
  - `SCIFINITY_OWNER_DATA` (`placeholders.ts`) + `SITE_CONFIG` (`site-config.ts`) + `11` English content files (`src/content/en/*.ts`) + `src/content/bn/index.ts`.
  - `store.ts` manages `language: 'en' | 'bn'` (keeping `document.documentElement.lang = 'en'` while scoping `lang="bn"` to Bangla blocks) and `mobileNavOpen`.
  - **Architectural Limitation:** `15` inner routes remain English-only in `main` content when BN mode is active (header/footer switch to Bangla). `MobileNav.ts:39` (`Language / ভাষা`) sits inside `#mobileDrawer[lang="en"]` in EN mode.
  - **Schedule Discrepancy Observed (`DEC-001`):** `src/content/site-config.ts:55-60` (`BATCHES`) holds historical timings (`8:30 AM–10:00 AM`, `4:00 PM–5:30 PM`, `5:30 PM–7:00 PM`, asserted by `src/qa-test.ts`), whereas `src/content/site-config.ts:72,83` (`LOCATIONS`) already lists `DEC-001` settled timings (`8:45–10:15 AM`, `3:30–5:00 PM`, `5:15–6:45 PM`).
- **Form Handling & External Services (`AdmissionForm.ts`, `validation.ts`, `admissionService.ts`):**
  - 7-field form + `_website_hp` honeypot (`AdmissionForm.ts:25-28`).
  - `admissionService.ts:84-95` `POST`s `Content-Type: text/plain;charset=utf-8` JSON to the hardcoded Google Apps Script Web App URL (`placeholders.ts:224`). **Live endpoint has NOT been tested (`ISS-003`).**
- **SEO & Deployment Configuration (`index.html`, `src/utils/seo.ts`, `public/robots.txt`, `public/sitemap.xml`):**
  - `seo.ts` updates `document.title`, `meta[name="description"]`, `og:title`, `og:description`, and `link[rel="canonical"]` (`window.location.href.split('?')[0]`) **client-side only**.
  - **Gaps:** No `vercel.json` or `firebase.json` SPA rewrite rules exist in root; `public/sitemap.xml` lists only `13` of `19` canonical routes and hardcodes `https://scifinity.edu.bd/` (`DEC-002`); `index.html` lacks `<link rel="icon">`, `og:image`, `og:url`, and `twitter:card`; no analytics/monitoring exists.

---

## 2. Website Functionality Classification

*Note: Local verification in Phase 5E-5 reflects `vite preview` + mocked form submission; live production hosting and live Google Apps Script behaviour are NOT verified.*

| Route / Journey | Classification | Evidence & Notes |
| :--- | :---: | :--- |
| `/` (`HomePage.ts`) | **VERIFIED WORKING** | Hero, 4 courses, Connect/Collab intros, Locations, Footer, BN toggle (`5E-5` PASS). |
| `/why-scifinity`, `/system`, `/programs` | **VERIFIED WORKING** | Rendered, responsive (`5` viewports), `0` `axe-core` violations (`5E-5` PASS). |
| `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/programs/final-sprint` | **VERIFIED WORKING** | Rendered, responsive, `0` `axe-core` violations (`5E-5` PASS). |
| `/programs/admission-test` | **VERIFIED WORKING** | `replaceState` redirect to `/programs/admission` (`5E-5` PASS). |
| `/founder` | **VERIFIED WORKING** | `RASHED-UZ-ZAMAN NOOR`, V2 signature, `fetchpriority="high"` LCP (`5E-5` PASS). |
| `/golden-seat`, `/vault`, `/connect` | **VERIFIED WORKING** | Vault `?cat=` filter, Connect consultation & Adyanta details (`5E-5` PASS). |
| `/collaboration` | **VERIFIED WORKING** | BN `<h1>` `"সহযোগিতা ও অংশীদারত্ব"`, Pathway 2 `#6C3FD1`, Adyanta QR (`5E-5` PASS). |
| `/locations` | **WORKING WITH LIMITATIONS** | UI & `Confirmed Center` verified; `BATCHES` vs `LOCATIONS` timings (`DEC-001`) and `[PLACEHOLDER]` facilities (`DEC-005`) await owner timing/updates. |
| `/success` | **REQUIRES OWNER DECISION** | Intentionally gated as `COMING SOON` (`DEC-005`). |
| `/privacy`, `/terms`, `/legal` | **WORKING WITH LIMITATIONS** | Pages & links work; `/privacy` & `/terms` retain `effectiveDate: '[Insert Date]'` (`DEC-005`). |
| Unknown path fallback (`/nonexistent`) | **VERIFIED WORKING** | Falls back cleanly to `/` (`5E-5` PASS). |
| Navigation, Footer & Language Switching | **VERIFIED WORKING** | `Header.ts` & `MobileNav.ts` `lang="bn"`, EN↔BN switching (`49_` PASS). |
| Mobile Navigation Drawer | **VERIFIED WORKING** | Open/close, `Escape` focus return, `0px` overflow at `390×844` & `360×800` (`49_` PASS). |
| Admission Form (`/admission`) | **WORKING WITH LIMITATIONS** | Validation, `#charCount` ARIA, honeypot, and mocked submit/reset verified (`5E-5` PASS); **live GAS `POST` is `NOT VERIFIED` (`ISS-003`)**. |

---

## 3. External Integrations Assessment (Read-Only — Zero Live Calls Made)

| Integration | Current State | Production Risk / Next Step |
| :--- | :--- | :--- |
| **Google Apps Script (`admissionService.ts`, `placeholders.ts:224`)** | Hardcoded `/exec` URL; `text/plain;charset=utf-8` CORS simple POST; `status 403` seen in Node `qa-test.ts` (expected without browser/origin). | **NOT VERIFIED LIVE (`ISS-003`).** Requires controlled live test with owner consent: submit 1 flagged test payload from deployed preview origin, verify Google Sheet row + email notification (`team.scifinity@gmail.com`), then delete test row. |
| **WhatsApp (`wa.me` / `01711-997941`, `01512-392682`)** | Official numbers configured in `placeholders.ts` & `CollaborationPage.ts`. | Verify external link targets open cleanly on mobile/desktop during pre-launch smoke check. |
| **Facebook & Instagram (`placeholders.ts`)** | Configured in `SCIFINITY_OWNER_DATA.contact`. | Verify external URLs are live and non-404 in browser check. |
| **Google Fonts (`index.html:18-20`)** | Loads `Manrope` and `Noto Sans Bengali` via `fonts.googleapis.com` with `display=swap`. | Works online; minor font-swap CLS (`0.0912` observed on `/founder` Desktop run). |

---

## 4. Outstanding Owner Decisions (Preserved from `07_OWNER_DECISION_REGISTER.md`)

- **`DEC-001`:** Schedule copy updates (`BATCHES` in `site-config.ts:56-59`, `admission.ts`, `qa-test.ts`) — values settled, implementation pending authorization.
- **`DEC-002`:** Canonical production domain (`https://scifinity.vercel.app` vs `https://scifinity.edu.bd/` in `robots.txt` & `sitemap.xml`).
- **`DEC-003`:** Master logo `scifinity-logo.png` (`20,738,057` B) — retained untouched in `public/assets/` and `dist/assets/`.
- **`DEC-005`:** Legal `effectiveDate: '[Insert Date]'` (`/privacy`, `/terms`), `COMING_SOON` (`/success`), and full Bangla translations (`LATER`).
- **`DEC-006`:** Firebase/CMS/admin branches remain deferred.
- **`DEC-007`:** Git staging, commit, push, and deployment authorization remain pending.
- **`ISS-003`:** Live Google Apps Script endpoint verification requires explicit owner-approved test window.
