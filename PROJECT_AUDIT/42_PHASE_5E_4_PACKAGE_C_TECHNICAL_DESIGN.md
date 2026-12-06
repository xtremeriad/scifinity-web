# Stage 5E-4 Package C — Route-Level JavaScript Code-Splitting Technical Design

**Date:** 2026-12-06  
**Stage:** 5E-4 Package C (Investigation & Technical Design)  
**Implementation Authorization:** **NOT GRANTED** (Read-Only Design Deliverable)  
**Target Stack:** Vanilla TypeScript (`5.4.5`) + Vite (`5.2.11`) + Custom History SPA Router

---

## 1. Executive Recommendation

Implement **Approach 1: Per-Route Dynamic `import()` Loaders with Monotonic Navigation Token & Co-located Admission Form Binding**.

- Replace the 19 static page imports in `src/router/index.ts` (`L10-L28`) with Vite-native dynamic `() => import('../pages/...')` loaders in `ROUTE_MAP`, and move `#scifinityAdmissionForm` event/validation/submission wiring out of `src/router/index.ts` (`L354-L551`) into `src/components/functional/AdmissionForm.ts` (called post-render when `AdmissionPage` mounts).
- Guard every asynchronous route resolution with a **monotonic `navigationId` token** and an **in-memory module cache (`Map<string, PageRenderer>`)** so that:
  1. Rapid navigation (Route A → Route B before A resolves) discards stale Route A renders, SEO updates, and accessibility announcements.
  2. `store.subscribe()` re-renders (e.g., EN/BN toggle, mobile drawer toggle) remain synchronous when the active route module is already cached, or safely re-trigger/defer without duplicating renders when a chunk load is in flight.
  3. Chunk load failures (offline/network/404) render a clean, accessible recovery UI with a retry action inside `#app` without exposing stack traces or leaving the router stuck.
- **Key Trade-off for `/` (`HomePage.ts`):** Because `/` is the primary landing route and its hero SVG is the `/` LCP element (`1534ms` Mobile / `1536ms` Desktop), **keeping `HomePage.ts` statically imported** (or preloaded in `index.html`) avoids an extra network round-trip on `/` cold load while still splitting the other 18 pages (`~150.8 KB` raw compiled JS). Making all 19 routes dynamic is also viable if landing-page parity on deep links (`/founder`, `/programs`, `/admission`) is prioritized over 1 waterfall hop on `/`. This design recommends **18 dynamic routes + static `HomePage.ts`** (or full 19 dynamic routes with `<link rel="modulepreload">` if preferred) and documents both clearly.

---

## 2. Existing Router Architecture

Observed in `src/main.ts` (`L1-L14`), `src/router/index.ts` (`L1-L553`), and `src/state/store.ts` (`L1-L56`):

- **Entry Point (`src/main.ts`):** Waits for `DOMContentLoaded`, locates `#app`, and instantiates `new Router(appContainer)`.
- **Route Table (`src/router/index.ts:41-141`):**
  - `ROUTE_MAP` defines **19 canonical routes** (`/`, `/why-scifinity`, `/system`, `/programs`, `/collaboration`, `/connect`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/programs/final-sprint`, `/founder`, `/success`, `/golden-seat`, `/vault`, `/locations`, `/admission`, `/privacy`, `/terms`, `/legal`).
  - `REDIRECT_MAP` defines **1 canonical redirect** (`/programs/admission-test` → `/programs/admission`), plus unknown paths fall back to `ROUTE_MAP['/']` (`L210`).
  - Including the redirect path, **20 routes** are tested in verification.
- **Synchronous Navigation Flow (`L152-L248`):**
  - `popstate`, `navigate(path)`, and `handleLinkClick(e)` set `this.shouldManageRouteFocus = true`, update History (`pushState` / `replaceState`), scroll to top (`instant`), and call `this.render()`.
  - `render()` synchronously updates `<title>` / `<meta>` via `updatePageSEO()`, builds `this.appElement.innerHTML` (`Header + MobileNav + routeDef.render() + Footer`), calls `attachEventListeners()`, and if `shouldManageRouteFocus` is `true`, updates `#routeAnnouncer` (`aria-live="polite"`) and focuses `#main-content` (`tabindex="-1"`, `preventScroll: true`).
- **Store Subscription (`src/state/store.ts:16-53`, `src/router/index.ts:168-170`):**
  - `store.subscribe(() => this.render())` re-renders the entire `#app` shell whenever `store.setLanguage('en' | 'bn')` or `store.setMobileNavOpen(boolean)` fires.
  - Note: `store.setLanguage` keeps `document.documentElement.lang = 'en'` (`store.ts:19`), while Bangla labels carry explicit `lang="bn"` attributes (Stage 5E-1).

---

## 3. Module Dependency Map

Inspection of all `52` TypeScript files under `src/` confirms **zero top-level browser side effects** in all 19 `src/pages/*.ts` modules, all `src/components/**/*.ts` modules, all `src/content/**/*.ts` modules, and `src/utils/validation.ts`.

### A. Initial Shell (Always Required at Startup)
- `src/main.ts` (`476` B src)
- `src/router/index.ts` (`22,331` B src — currently bloated by static page imports and `AdmissionForm` handler logic)
- `src/state/store.ts` (`1,300` B src)
- `src/utils/seo.ts` (`1,430` B src)
- `src/components/global/Header.ts` (`2,499` B src), `MobileNav.ts` (`2,472` B src), `Footer.ts` (`9,166` B src)
- `src/content/site-config.ts` (`5,194` B src), `placeholders.ts` (`7,924` B src), `types.ts` (`2,333` B src)

### B. Route-Specific Modules & Shared Dependencies

| Page Module | Src Bytes | Direct Imports (Route-Specific vs. Shared) | Proposed Chunk Group |
| :--- | :---: | :--- | :--- |
| `HomePage.ts` | 26,273 | `en/home.ts` (11.0 KB), `bn/index.ts` (3.1 KB), `HeroVisual.ts` (7.0 KB), `LearningSystemFlow.ts`, `StudentDevelopmentPath.ts`, `TenMinuteBridge.ts` (shared w/ `SystemPage`, `AdmissionProgramPage`), `store.ts` | Entry (if kept static) or `home` chunk |
| `CollaborationPage.ts` | 35,100 | `placeholders.ts`, `store.ts` (both in shell) | `page-collaboration` |
| `ConnectPage.ts` | 18,866 | `en/connect.ts` (7.0 KB), `placeholders.ts` | `page-connect` |
| `FounderPage.ts` | 10,404 | `en/founder.ts` (3.5 KB), `placeholders.ts` | `page-founder` |
| `WhyScifinityPage.ts` | 10,230 | `en/why-scifinity.ts` (5.4 KB), `placeholders.ts` | `page-why-scifinity` |
| `TermsPage.ts` | 10,147 | `placeholders.ts` | `page-terms` |
| `ProgramsPage.ts` | 9,564 | `en/programs.ts` (8.1 KB, shared w/ 4 program pages), `site-config.ts` | `page-programs` + shared `programs-content` |
| `LocationsPage.ts` | 8,557 | `en/locations.ts` (4.1 KB) | `page-locations` |
| `GoldenSeatPage.ts` | 7,973 | `en/golden-seat.ts` (3.5 KB) | `page-golden-seat` |
| `PrivacyPage.ts` | 7,966 | `placeholders.ts` | `page-privacy` |
| `SystemPage.ts` | 7,567 | `en/system.ts` (6.2 KB), `SemicircularClassroom.ts` (3.5 KB), `DebuggingFlow.ts` (2.6 KB), `TenMinuteBridge.ts` | `page-system` |
| `SuccessPage.ts` | 7,449 | `en/success.ts` (4.0 KB), `StatusBadge.ts` (shared w/ `VaultPage`) | `page-success` |
| `SscProgramPage.ts` | 6,980 | `en/programs.ts`, `site-config.ts` | `page-programs-ssc` + `programs-content` |
| `AdmissionProgramPage.ts` | 6,569 | `en/programs.ts`, `TenMinuteBridge.ts` | `page-programs-admission` + `programs-content` |
| `HscProgramPage.ts` | 6,131 | `en/programs.ts`, `site-config.ts` | `page-programs-hsc` + `programs-content` |
| `VaultPage.ts` | 4,849 | `en/vault.ts` (4.0 KB), `StatusBadge.ts` | `page-vault` |
| `AdmissionPage.ts` | 4,370 | `en/admission.ts` (3.0 KB), `AdmissionForm.ts` (9.5 KB) + (`validation.ts` 8.0 KB, `admissionService.ts` 4.7 KB if extracted) | `page-admission` |
| `FinalSprintPage.ts` | 2,780 | `en/programs.ts` | `page-programs-final-sprint` + `programs-content` |
| `LegalPage.ts` | 2,377 | *(none)* | `page-legal` |

**Shared-Module Extraction Behavior (Vite/Rollup):**
- Shell modules (`store.ts`, `site-config.ts`, `placeholders.ts`, `types.ts`) are already in the entry chunk, so dynamic page chunks will import them without duplication.
- `src/content/en/programs.ts` (`5,459` B compiled) is shared by 5 program routes (`ProgramsPage`, `SscProgramPage`, `HscProgramPage`, `AdmissionProgramPage`, `FinalSprintPage`): Rollup automatically extracts it into one small shared chunk (`~5.5` KB raw) rather than duplicating it 5 times.
- `TenMinuteBridge.ts` (`968` B compiled) and `StatusBadge.ts` (`~0.8` KB compiled) are tiny; Rollup either inlines or extracts them into shared micro-chunks depending on `HomePage.ts` entry placement.
- `src/qa-test.ts` imports `HomePage.ts`, `CollaborationPage.ts`, `LocationsPage.ts`, and `ConnectPage.ts` directly in Node (`--experimental-strip-types`). Preserving the named `export function renderXxxPage(): string` signature in every page file ensures zero impact on `qa-test.ts`.

---

## 4. Current Bundle Analysis (Measured Baseline)

From `PROJECT_AUDIT/phase-5e-4-evidence/lighthouse-home-desktop.json` (`script-treemap-data` and `unused-javascript`) and `39_PHASE_5E_4_PERFORMANCE_AUDIT_REPORT.md`:

- **Single Entry JS Bundle (`index-D5u4DunD.js`, pre-Package B; `index-Ct4HNnRi.js` post-Package B):**
  - Raw compiled JS size: **`279,587` B** (`280.20 kB` post-Package B).
  - Gzipped transfer size: **`60,746` B** encoded / **`61,101` B** wire transfer.
- **Measured Unused JS on `/` (`lighthouse-home-desktop.json`):**
  - `src/` total compiled bytes: **`278,666` B**, of which **`175,786` B (`63.08%`)** is unused on `/`.
  - Breakdown of unused compiled bytes on `/`:
    - `src/pages/*` (the 18 non-home pages): **`150,841` B** (`CollaborationPage.ts` `28,970` B, `ConnectPage.ts` `18,221` B, `TermsPage.ts` `9,614` B, `WhyScifinityPage.ts` `9,521` B, `FounderPage.ts` `9,505` B, etc.).
    - `src/components/functional/AdmissionForm.ts`: **`9,138` B**.
    - `src/components/signature/SemicircularClassroom.ts` + `DebuggingFlow.ts`: **`5,176` B**.
    - `src/utils/validation.ts` (unused portion) + `src/services/admissionService.ts`: **`4,372` B**.
    - `src/content/en/*` (non-home content): **`36,538` B** (already counted within Rollup's module tree or `content/` breakdown).
  - Lighthouse `unused-javascript` audit on `/`: **`37,478` B** wasted transfer bytes (`63.03%` of `59,456` B); on `/founder`: **`42,643` B**.

---

## 5. Two Proposed Technical Approaches

### Approach 1: Per-Route Dynamic `import()` Loaders + Monotonic Navigation Token + Co-located Admission Handler (Recommended)

- **Representation of `ROUTE_MAP`:**
  ```ts
  interface RouteDefinition {
    title: string;
    description: string;
    load: () => Promise<() => string>;
    onMount?: () => void; // e.g., bindAdmissionForm on /admission
  }
  ```
  Each entry uses Vite's static-analyzable dynamic import:
  `load: () => import('../pages/CollaborationPage.ts').then(m => m.renderCollaborationPage)`
- **Page Loading & Cache:**
  - Router maintains `private moduleCache = new Map<string, () => string>()` and `private navigationId = 0`.
  - On synchronous `store.subscribe()` updates (language toggle, mobile nav toggle) where `moduleCache.has(resolvedPath)` is `true`, `renderFromCache()` executes **synchronously** with zero async flicker.
- **Stale-Render Protection:**
  - Every `handleRoute()` increments `const currentNavId = ++this.navigationId` and records `const targetPath = resolvedPath`.
  - After `await routeDef.load()`, if `currentNavId !== this.navigationId` or `window.location.pathname !== targetPath`, the resolved render is **discarded**.
- **Store Subscription Interaction:**
  - `store.subscribe()` checks if `this.activeLoadNavId !== null` (an async route load is still pending). If pending, it does **not** trigger a duplicate async load or overwrite `#app` with an old route; once the pending `await routeDef.load()` resolves, it reads the **latest** `store.language` and `store.isMobileNavOpen` at render time!
- **Error Handling:**
  - `try / catch` around `routeDef.load()`. On failure, if `currentNavId === this.navigationId`, renders `Header + MobileNav + <main id="main-content">` containing a bilingual-safe, non-technical error panel ("Unable to load this page. Please check your connection and try again.") + a **Retry** button (`this.handleRoute()`) + **Return Home** link, plus `Footer`, and clears `shouldManageRouteFocus` safely after focusing `#main-content`.
- **Expected Chunk Structure:**
  - `index-[hash].js` (Router + Shell + `HomePage.ts` if kept static, or Router + Shell only)
  - `18` (or `19`) lazy route chunks + `1` small shared `programs-[hash].js` chunk (`en/programs.ts`).
- **Pros:** Simplest, zero new abstractions or build plugins, native Vite/Rollup splitting, synchronous language/drawer updates once cached, eliminates `AdmissionForm` + `validation` + `admissionService` from entry bundle.
- **Cons / Risks:** First-time navigation to an unvisited route incurs 1 small HTTP request (`~2–10` KB gzipped); mitigated by optional hover/focus prefetch or fast local caching.

### Approach 2: Grouped Domain Chunks (`manualChunks`) + Pre-built Route Bundle Groups

- **Representation of `ROUTE_MAP`:** Same `load: () => Promise<() => string>` dynamic imports in `src/router/index.ts`, paired with `vite.config.ts` `build.rollupOptions.output.manualChunks` grouping pages into 5–6 feature bundles (e.g., `group-programs`, `group-about`, `group-admission`, `group-legal`, `group-community`).
- **Stale-Render, Store, & Error Handling:** Identical `navigationId` and `moduleCache` mechanism in `src/router/index.ts`.
- **Expected Chunk Structure:** 1 entry chunk + 5–6 medium route-group chunks (~15–40 KB raw each).
- **Pros:** Fewer total HTTP requests if a user visits multiple related pages (e.g., `/programs` → `/programs/ssc` → `/programs/hsc`).
- **Cons / Risks:** Requires modifying `vite.config.ts` (`manualChunks` maintenance burden whenever pages are added/renamed), loads unused sibling pages within a group (e.g., visiting `/privacy` also downloads `/terms` and `/legal`), and yields slightly smaller initial-bundle savings per route.

---

## 6. Recommended Architecture

**Recommend Approach 1** (Per-Route Dynamic `import()` Loaders + Monotonic Navigation Token + Co-located Admission Handler, keeping `vite.config.ts` untouched).

- **Why:**
  1. **Minimal Blast Radius:** `vite.config.ts` stays untouched; Rollup handles shared `en/programs.ts` extraction automatically.
  2. **Maximum Unused-JS Reduction:** Visiting `/founder` or `/admission` downloads only that page's chunk, not unrelated siblings.
  3. **Zero Framework Overhead:** Fits the existing ~550-line Vanilla TS router cleanly.
  4. **`HomePage.ts` Placement:** Keep `HomePage.ts` statically imported in `src/router/index.ts` (or preload it) so `/` has **zero** extra JS round-trip before hero SVG LCP, while still removing all 18 other pages (`150.8` KB raw) + `AdmissionForm`/`validation`/`admissionService` (`13.5` KB raw) from the initial bundle. *(If uniform 19-chunk splitting is preferred, `HomePage.ts` can also be dynamic with `<link rel="modulepreload">`.)*

---

## 7. Asynchronous Navigation Lifecycle

1. **Trigger (`popstate`, `navigate()`, `handleLinkClick()`, or initial `init()`):**
   - `REDIRECT_MAP[rawPath]` is checked **synchronously** first; if `/programs/admission-test` matches, `history.replaceState({}, '', '/programs/admission' + search)` runs immediately before any chunk load.
   - Unknown paths resolve synchronously to `ROUTE_MAP['/']`.
   - `window.scrollTo({ top: 0, behavior: 'instant' })` runs.
2. **Cache Check & Token Allocation:**
   - Increment `const navId = ++this.navigationId`.
   - If `this.moduleCache.has(resolvedPath)` is `true`, render **synchronously** right away (no loading state, no flash).
3. **Async Chunk Load (Cache Miss):**
   - Set `this.pendingNavId = navId`.
   - Optional subtle busy state: set `aria-busy="true"` on `#main-content` (only if load exceeds e.g. `150ms` via a guarded timer cleared on completion, avoiding flash on fast connections).
   - `const renderPage = await routeDef.load()`.
4. **Post-Await Verification & Render:**
   - Check `if (navId !== this.navigationId) return;` — immediately discard stale loads.
   - Store `this.moduleCache.set(resolvedPath, renderPage)` and clear `this.pendingNavId = null`.
   - Render `Header + MobileNav + renderPage() + Footer` using **current** `store.language` and `store.isMobileNavOpen`.
   - Call `attachEventListeners()` + `routeDef.onMount?.()` (which wires `#scifinityAdmissionForm` on `/admission`).
   - If `this.shouldManageRouteFocus` is `true`, reset it to `false` and call `announceAndFocusRoute(routeDef.title)`.

---

## 8. Race-Condition and Error-Handling Strategy

| Scenario | Exact Mechanism | Outcome |
| :--- | :--- | :--- |
| **A. Rapid Navigation (A → B)** | Monotonic `navigationId` incremented on every `handleRoute()`. When A resolves, `navIdA !== this.navigationId`. | A is discarded; no DOM overwrite, no stale `updatePageSEO()`, no wrong `#routeAnnouncer` text. |
| **B. `store.subscribe()` during pending load** | `store.subscribe()` calls `this.renderCurrentCached()`. If `this.pendingNavId !== null`, it updates only if `currentPath` is already cached or skips until `await load()` finishes (which reads latest `store.language` & `store.isMobileNavOpen`). | Prevents duplicate renders or overwriting Route B with previous route's cached HTML while B is loading. |
| **C. Browser History (`popstate`, Back/Forward)** | `popstate` sets `shouldManageRouteFocus = true` and calls `handleRoute()`, allocating a fresh `navigationId`. | Back/Forward rapidly still respects latest `navigationId` and uses `moduleCache` for instant back-navigation. |
| **D. Redirects & Canonical Routes** | `REDIRECT_MAP['/programs/admission-test']` runs synchronously before `load('/programs/admission')`; `/programs/final-sprint` and `/legal` map directly in `ROUTE_MAP`. | `/programs/admission-test` redirects cleanly to `/programs/admission`; `/programs/final-sprint` & `/legal` load their own chunks. |
| **E. Language Switching (EN/BN)** | If active route is cached, `store.setLanguage()` re-renders synchronously. If clicked during a slow load, the pending render reads `store.language` upon resolution. | Zero lost language toggles; `lang="bn"` attributes and fallback rules preserved. |
| **F. Import / Network Failures** | `try/catch` catches rejected `import()`. Clears `pendingNavId`, renders accessible fallback `<main id="main-content">` with non-technical message + **Retry** button (`handleRoute()`) + **Home** link, and focuses `#main-content`. | No blank screen, no stuck `aria-busy`, no exposed stack traces. |
| **G. Focus & Accessibility** | `announceAndFocusRoute(routeDef.title)` runs **only** inside the winning `navId === this.navigationId` branch after `innerHTML` and `attachEventListeners()`. | Screen readers announce only the final committed route; `#main-content` always receives focus cleanly. |

---

## 9. Exact Proposed File Scope

1. **`src/router/index.ts`**
   - **Why:** Replace 18 (or 19) static page imports and synchronous `ROUTE_MAP.render` calls with async `load()` loaders, `navigationId` race protection, `moduleCache`, `try/catch` error fallback, and `onMount` hook.
   - **What changes:** `ROUTE_MAP` types/entries, `handleRoute()` / `render()` async lifecycle, `store.subscribe()` guard, removal of static `validateAdmissionForm` & `submitAdmissionApplication` imports (`L31-L32`) and `#scifinityAdmissionForm` wiring (`L354-L551`).
   - **Unchanged:** `REDIRECT_MAP`, unknown-path `/` fallback, `Header`/`MobileNav`/`Footer` shell imports, `updatePageSEO()`, `announceAndFocusRoute()`, Vault filter wiring, Escape-key drawer handling.
2. **`src/components/functional/AdmissionForm.ts`** *(or a dedicated `bindAdmissionForm()` export)*
   - **Why:** Move the `#scifinityAdmissionForm` DOM event/validation/submission logic (`router/index.ts:354-551`) so `validation.ts` (`7.98` KB src) and `admissionService.ts` (`4.68` KB src) are bundled inside the `/admission` lazy chunk instead of the initial entry chunk.
   - **What changes:** Export `bindAdmissionFormEvents()` importing `validateAdmissionForm` and `submitAdmissionApplication`.
   - **Unchanged:** Form HTML markup, `#charCount` `aria-describedby` behavior (Stage 5E-1), validation rules, honeypot, and reset behavior.
3. **`src/pages/AdmissionPage.ts`** *(optional if `onMount` is attached in `ROUTE_MAP` vs. exported from `AdmissionPage.ts`)*
   - **Why:** Re-export or invoke `bindAdmissionFormEvents` cleanly as part of the `/admission` chunk.
   - **Unchanged:** Page HTML, EN content, and `renderAdmissionPage()` signature.

*(All other 18 page files, `src/main.ts`, `src/state/store.ts`, `src/qa-test.ts`, `vite.config.ts`, CSS, assets, and content files remain **unchanged**.)*

---

## 10. Performance Estimates & Limitations

### Measured Baseline (Pre-Package C)
- Entry JS (`index-D5u4DunD.js`): **`279.6` KB raw** / **`61.1` KB transfer** (`~60.7` KB gzipped); post-Package B raw size: **`280.20 kB`**.
- Unused JS on `/` (Lighthouse): **`37,478` B** gzipped (`63.03%`), **`175,786` B** raw compiled.
- Unused JS on `/founder` (Lighthouse): **`42,643` B** gzipped.

### Estimated Code-Splitting Impact *(Estimates Only — Must Be Confirmed Post-Implementation)*
- **Initial Bundle Reduction (with `HomePage.ts` static + 18 lazy routes + extracted `AdmissionForm` handler):**
  - Removes **`~164` KB raw** (`~150.8` KB other pages + `~9.1` KB `AdmissionForm.ts` + `~4.4` KB `validation`/`admissionService` + `~5.2` KB `SystemPage` SVG components, minus shared `en/programs.ts` & tiny router async/error logic).
  - Estimated initial JS transfer size drop: from **`~61` KB** gzipped down to **`~22–28` KB** gzipped (**~55–64% reduction** in initial JS transfer).
- **Anticipated Chunks:** `1` entry chunk + `18` page chunks (`~1.5–12` KB gzipped each; largest `CollaborationPage` `~29` KB raw) + `1` shared `programs` content chunk (`~5.5` KB raw).
- **First Navigation Latency:** First click to an unvisited route adds 1 small HTTP request (`~2–10` KB gzipped) before render; subsequent visits or language toggles hit `moduleCache` synchronously (`0` ms network).
- **Limitation:** Because local `vite preview` and Lighthouse Desktop/Mobile already achieve `TBT = 0ms` and `FCP ~1.5s`, Lighthouse Performance scores on `/` (`100` Mobile / `88` Desktop) may change only modestly in lab throttling; the primary gains are eliminating the `unused-javascript` diagnostic (`~37–43` KB wasted) and reducing JS parse/download overhead on slow mobile networks.

---

## 11. Detailed Regression & Acceptance Test Matrix

| Area | Verification Scope | Acceptance Target |
| :--- | :--- | :--- |
| **Build & QA** | `npm run build`, `node --experimental-strip-types src/qa-test.ts` | Build exits `0` with expected split chunks; QA passes **`116/116`**. |
| **All 20 Routes** | Load all 19 canonical routes + `/programs/admission-test` redirect directly & via nav links | Correct page HTML & `<title>`/`<meta>` on every route; zero wrong-route renders. |
| **Direct URL & Refresh** | Cold-load `/founder`, `/programs/final-sprint`, `/legal`, `/admission`, `/unknown-xyz` | Intended pages render; `/unknown-xyz` falls back cleanly to `/`. |
| **EN / BN Switching** | Toggle EN/BN on `/`, `/collaboration`, `/founder`, `/admission` (before & after chunk load) | Zero lost toggles; `lang="bn"` preserved; no fallback regressions. |
| **Rapid Navigation** | Programmatically trigger `navigate('/collaboration')` then `navigate('/founder')` before chunk resolves (throttled network) | Only `/founder` renders, updates SEO, and announces; `/collaboration` is discarded. |
| **Back / Forward** | Navigate `/` → `/programs` → `/founder`, then Browser Back & Forward | Cached chunks render immediately; `#main-content` receives focus. |
| **Store Re-render** | Trigger `store.setLanguage('bn')` and `store.setMobileNavOpen(true)` mid-navigation | No duplicate render; final view reflects latest store state. |
| **Failed Chunk Import** | Intercept a route chunk request with `500`/abort in Playwright/DevTools | Clean recovery UI renders inside `#app`; Retry recovers; zero uncaught errors. |
| **Focus & A11y** | Verify `#routeAnnouncer` text and `document.activeElement === #main-content` after route change | Accurate route title announced; zero stale announcements. |
| **Admission Form** | Submit invalid & valid mocked form on `/admission`, verify `#charCount` `aria-describedby` & reset | Validation, mocked submit, and reset work identically to Stage 5E-1. |
| **Header, Nav & Footer** | Verify C4 `"SCIFINITY"` wordmark, header/footer/mobile drawer links on Desktop (`1440×900`) & Mobile (`390×844`) | Zero broken links; zero horizontal overflow; zero console errors. |
| **Pkg A & B Intact** | Check `.badge-teal` (`rgb(6, 91, 100)`), Collaboration Pathway 2 (`rgb(108, 63, 209)`), `/founder` `fetchpriority="high"` & lazy footer/QR | Zero visual, contrast, or image-loading regressions. |
| **Lighthouse (3-Run Median)** | Run 3× Mobile & 3× Desktop on `/` and `/founder` | Compare `unused-javascript`, script transfer bytes, LCP, FCP, CLS, TBT against post-Package B baseline. |

---

## 12. Risks & Rollback Strategy

- **Risks:**
  1. *Dynamic import failure on flaky mobile networks* → Mitigated by `try/catch` recovery UI with Retry button.
  2. *Missing `#scifinityAdmissionForm` event binding if `onMount` is skipped on re-render* → Mitigated by invoking `routeDef.onMount?.()` inside the shared `commitRender()` path used by both async navigation and synchronous `store.subscribe()` re-renders.
  3. *Slight delay on first click to `/collaboration` (`~29` KB raw)* → Mitigated by keeping `HomePage.ts` in entry and small per-page chunks; optional `mouseenter`/`focus` prefetch can be added later if needed.
- **Rollback Strategy:**
  - Because `vite.config.ts`, CSS, assets, content, and 18 page modules remain untouched, rolling back Package C requires only restoring pre-edit backups of `src/router/index.ts` and `src/components/functional/AdmissionForm.ts` (plus `src/pages/AdmissionPage.ts` if touched) and re-running `npm run build` + `qa-test.ts`.

---

## 13. Explicit Implementation Approval Requirements

Implementation of Package C is **NOT authorized** by this document. Before any code changes begin, the project owner must explicitly approve:
1. Proceeding with **Approach 1** (Per-Route Dynamic `import()` Loaders + Monotonic Navigation Token + Co-located Admission Handler).
2. Whether `HomePage.ts` should remain **statically imported** in the entry chunk (recommended for `/` LCP parity) or be dynamically split with the other 18 pages.
3. Written authorization specifying the exact authorized files (`src/router/index.ts`, `src/components/functional/AdmissionForm.ts`, and optionally `src/pages/AdmissionPage.ts`).
