# 01 — Technical & Architecture Audit

## 1. Technology Stack & Build Configuration

- **Language**: TypeScript `^5.4.5` (`tsconfig.json`: `target: "ES2022"`, `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `allowImportingTsExtensions: true`, `noEmit: true`).
- **Bundler**: Vite `^5.2.11` (`vite.config.ts`: `outDir: "dist"`, `sourcemap: true`, dev port `3000`, polling enabled at `1000ms`).
- **Runtime Dependencies**: `0` third-party runtime packages in `package.json` on local `main`.
- **Scripts**: `dev` (`vite`), `build` (`tsc && vite build`), `preview` (`vite preview`).
- **Local Verification**:
  - `npm run build`: Passes (`0` TypeScript errors, `51` modules transformed, `276ms`).
  - `node --experimental-strip-types src/qa-test.ts`: Passes (`116 / 116` assertions).

---

## 2. Application Architecture

- **Entry Point**: `index.html` mounts `#app` and loads `/src/main.ts` + `/src/styles/main.css`.
- **Routing (`src/router/index.ts`)**:
  - Custom History API SPA router (`ROUTE_MAP` with 17 routes; unknown paths fall back to `/`).
  - Renders full shell (`renderHeader` + `renderMobileNav` + `routeDef.render()` + `renderFooter`) via `this.appElement.innerHTML = ...` on every route change or store notification.
  - Attaches DOM event listeners (`attachEventListeners()`) after each render, including `IntersectionObserver` scroll-reveal, Vault category filters, and Admission form submission.
- **State Management (`src/state/store.ts`)**:
  - Singleton `Store` managing `currentLang: 'en' | 'bn'` and `mobileNavOpen: boolean` with pub/sub listeners.
  - `Router` constructor subscribes `() => this.render()` to `store`.
- **Styling (`src/styles/`)**:
  - Modular CSS imported via `main.css`: `reset.css`, `tokens.css`, `typography.css`, `layout.css`, `components.css`.
  - Design System V2.0 tokens (`tokens.css`) are treated as a **historical implementation reference**; a full visual redesign proposal is required before any visual/structural changes.

---

## 3. Confirmed Technical & UI Bugs (Documented Only — Not Fixed)

### Bug 1: Desktop Header Navigation Overlaps Language Selector at `1280px`
- **Observed**: At `1280×800` viewport, the `"Locations"` nav link overflows `<nav class="nav-desktop">` and overlaps the `"EN | বাংলা"` language selector by ~16px, clipping the trailing `"ns"` of `"Locations"`.
- **Root Cause (`src/styles/components.css`)**:
  - `.nav-desktop` uses `flex-wrap: nowrap; flex-shrink: 1; min-width: 0;` for 11 navigation items.
  - The responsive breakpoint `@media (max-width: 1220px)` only hides `.nav-desktop` and shows `.mobile-nav-toggle` at `<= 1220px`. Between `1221px` and `~1300px` (including `1280px`), the 11 links exceed available horizontal space and spill into `.header-actions`.

### Bug 2: Mobile Navigation Drawer Does Not Open at `390px`
- **Observed**: At `390×844` viewport, clicking `#mobileNavToggle` does not open `#mobileDrawer` (`aria-expanded` remains `"false"`, `#mobileDrawer` remains hidden with no `.open` class).
- **Root Cause (`src/router/index.ts` + `src/state/store.ts`)**:
  1. `mobileToggle` click handler calls `store.toggleMobileNav()`.
  2. `store.toggleMobileNav()` calls `store.setMobileNavOpen(true)` → `this.notify()`.
  3. `Router` is subscribed to `store` with `() => this.render()`, which **overwrites `this.appElement.innerHTML`** with a freshly rendered `#mobileDrawer` (without the `.open` class).
  4. Control returns to the click handler, which executes `mobileDrawer.classList.toggle('open', store.isMobileNavOpen)` on the **stale, detached `mobileDrawer` element** captured before `this.render()`.
  5. Additionally, `MobileNav.ts` never reads `store.isMobileNavOpen` to render the `.open` class, and `Header.ts` hardcodes `aria-expanded="false"`.

### Bug 3: Footer Uses CSS Badge Instead of Image Logo
- **Observed (`src/components/global/Footer.ts`, lines 23–26)**:
  - Footer renders `<div class="brand-symbol">S</div>` + `<span class="brand-text">SCIFINITY</span>` rather than an `<img>` logo.
  - Therefore, `scifinity-logo-dark-web.webp` is centrally configured (`SCIFINITY_OWNER_DATA.assets.logoDarkPath`), while Footer's existing layout remains intentionally untouched.

---

## 4. Validation & Security Posture

- **Admission Form Validation (`src/utils/validation.ts`)**:
  - Updated to `f6609bd` version (Item 1): enforces `normalizeString`, `LIMITS`, allowlists (`CURRENT_PROGRAMS`, `PREFERRED_LOCATIONS`, `PREFERRED_BATCHES`), optional `email` format, and `targetSubjects` array validation.
- **Anti-Spam**: `AdmissionForm.ts` includes `_website_hp` honeypot field checked in `admissionService.ts`.
- **XSS / `innerHTML` Note**: Template-literal `innerHTML` rendering is used across pages; current pages render static TypeScript content modules (`src/content/*`). `AdmissionForm` success state sets `textContent` on `#successApplicantText` and `#successRefCode` (safe).
- **Excluded / Deferred**: Firebase, `/admin*`, `homepageBannerService.ts`, `cmsValidation.ts`, and AI review scripts remain excluded from this workspace.
