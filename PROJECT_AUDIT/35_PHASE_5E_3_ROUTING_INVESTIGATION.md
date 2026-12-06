# SCIFINITY — Stage 5E-3 Read-Only Routing Investigation

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **READ-ONLY INVESTIGATION ONLY** (no production files, router configuration, or Git state modified)

---

## 1. Executive Findings

- **VERIFIED:** All three investigated paths (`/programs/admission-test`, `/programs/final-sprint`, `/legal`) are **absent** from `ROUTE_MAP` in `src/router/index.ts:39-125`.
- **VERIFIED:** `Router.render()` (`src/router/index.ts:189`) executes `ROUTE_MAP[currentPath] || ROUTE_MAP['/']`, silently rendering `HomePage` while leaving the requested URL in `window.location.pathname` and setting `<link rel="canonical">` (`src/utils/seo.ts:37`) to the fallback URL.
- **VERIFIED:** **Zero** internal links anywhere in `src/` point to `/programs/admission-test`, `/programs/final-sprint`, or `/legal`. All three are currently orphaned direct-entry/audit URLs rather than broken internal `<a href>` links.
- **INFERENCE:** The `HomePage` fallback is an accidental consequence of a catch-all `|| ROUTE_MAP['/']` default in `Router.render()` combined with different canonical slugs (`/programs/admission`, `/programs`, `/privacy`, `/terms`).

---

## 2. Current Routing Architecture

- **Vanilla TypeScript + Vite SPA (`src/router/index.ts`):**
  - `ROUTE_MAP` (`L39-125`) defines `17` canonical routes: `/`, `/why-scifinity`, `/system`, `/programs`, `/collaboration`, `/connect`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/founder`, `/success`, `/golden-seat`, `/vault`, `/locations`, `/admission`, `/privacy`, `/terms`.
  - `navigate(path)` (`L159-165`) uses `window.history.pushState({}, '', path)` and calls `handleRoute()`.
  - `render()` (`L187-206`) resolves `ROUTE_MAP[currentPath] || ROUTE_MAP['/']`, calls `updatePageSEO(routeDef.title, routeDef.description)`, renders `Header` + `MobileNav` + `routeDef.render()` + `Footer`, and announces `routeDef.title` via `#routeAnnouncer` when `shouldManageRouteFocus` is true.
  - `updatePageSEO()` (`src/utils/seo.ts:6-38`) sets `document.title`, `meta[name="description"]`, `og:title`, `og:description`, and `link[rel="canonical"]` (`window.location.href.split('?')[0]`).
  - **Language Switching & History Impact:** Because `store.subscribe()` re-renders using `window.location.pathname || '/'`, an unmatched URL re-renders `HomePage` (including BN/EN toggle) under the wrong URL, and `popstate` (`L137-140`) restores the same accidental `HomePage` fallback.

---

## 3. Detailed Findings for All Three Routes

### A. `/programs/admission-test`

| Item | Classification & Details |
|---|---|
| **Current behavior** | **VERIFIED:** Returns HTTP `200`, renders `HomePage`, sets `<title>` to `'SCIFINITY — Where Learning Becomes Understanding'` and `<link rel="canonical">` to `<origin>/programs/admission-test`. |
| **Existing references** | **VERIFIED:** `0` internal links in `src/`. Existing references use `/programs/admission` (`Footer.ts:66`, `en/home.ts:99`, `ProgramsPage.ts:36`, `qa-test.ts:32`, `public/sitemap.xml`). |
| **Available content** | **VERIFIED:** `ADMISSION_PROGRAM_CONTENT` (`src/content/en/programs.ts`) and `renderAdmissionProgramPage()` (`src/pages/AdmissionProgramPage.ts`) already exist at `/programs/admission`. |
| **Intended behavior** | **INFERENCE:** Outdated/alternate URL slug for `/programs/admission`, not a separate program. |
| **Recommended correction** | **INFERENCE:** Client-side canonical redirect (`history.replaceState` + `render`) from `/programs/admission-test` → `/programs/admission` (smallest safe fix; avoids duplicate-content canonicals). |
| **Owner decision** | **OWNER DECISION REQUIRED:** Redirect `/programs/admission-test` → `/programs/admission`, render as an alias, or return a not-found view? |
| **Risks** | Aliasing without canonical normalization creates duplicate SEO URLs (`/programs/admission` vs. `/programs/admission-test`). |

### B. `/programs/final-sprint`

| Item | Classification & Details |
|---|---|
| **Current behavior** | **VERIFIED:** Returns HTTP `200`, renders `HomePage`, sets Home SEO title and `<origin>/programs/final-sprint` canonical. |
| **Existing references** | **VERIFIED:** `0` internal links to `/programs/final-sprint` in `src/`. `en/home.ts:113` links `FINAL SPRINT Batch` to `/programs`; `ProgramsPage.ts:44` links it to `/admission`. `qa-test.ts:89-90` confirms `FINAL SPRINT Batch` is one of `4` core offerings. |
| **Available content** | **VERIFIED:** `FINAL_SPRINT_PROGRAM_CONTENT` (`src/content/en/programs.ts:124-142`) provides `meta`, `hero`, and `5` `subjects` (`name` + `focus`), **but** no `FinalSprintPage.ts` exists and no schedule/fee/eligibility copy exists beyond those fields. |
| **Intended behavior** | **INFERENCE:** Active 4th program offering marketed via `/programs` and `/admission`; `/programs/final-sprint` was never registered as a standalone route. |
| **Recommended correction** | **INFERENCE:** Redirect `/programs/final-sprint` → `/programs` (or `/admission`) if no standalone page is desired, **or** add `FinalSprintPage.ts` using strictly `FINAL_SPRINT_PROGRAM_CONTENT` if a dedicated page is desired. |
| **Owner decision** | **OWNER DECISION REQUIRED:** Redirect to `/programs` (or `/admission`), create a dedicated page from existing `FINAL_SPRINT_PROGRAM_CONTENT` only, or return a not-found view? |
| **Risks** | Building a full program page without schedule/batch copy could pressure content-freeze rules (`DEC-001`). |

### C. `/legal`

| Item | Classification & Details |
|---|---|
| **Current behavior** | **VERIFIED:** Returns HTTP `200`, renders `HomePage`, sets Home SEO title and `<origin>/legal` canonical. |
| **Existing references** | **VERIFIED:** `0` internal links to `/legal` in `src/`. `Footer.ts:128-129` links directly to `/privacy` and `/terms`. |
| **Available content** | **VERIFIED:** `PrivacyPage.ts` (`/privacy`, `SCIFINITY_OWNER_DATA.privacyPolicy`) and `TermsPage.ts` (`/terms`, `SCIFINITY_OWNER_DATA.termsOfAdmission`) exist, both retaining `[INSERT DATE]` under `DEC-005`. |
| **Intended behavior** | **INFERENCE:** Unlinked umbrella/assumed path; `/privacy` and `/terms` are the actual canonical legal routes. |
| **Recommended correction** | **INFERENCE:** Redirect `/legal` → `/privacy` (or render a minimal index linking to `/privacy` and `/terms`), or return a not-found view. |
| **Owner decision** | **OWNER DECISION REQUIRED:** Redirect `/legal` → `/privacy`, render a minimal `/privacy` + `/terms` hub, or return a not-found view? |
| **Risks** | Creating new legal text violates `DEC-005` and content-freeze rules. |

---

## 4. Internal-Link & Content-Reference Inventory (Verified)

- `Footer.ts:66`: `/programs/admission` (`Admission Batch` / `অ্যাডমিশন টেস্ট`)
- `Footer.ts:128-129`: `/privacy` (`Privacy Policy`), `/terms` (`Terms & Conditions`)
- `en/home.ts:99`: `Admission Test Program` → `/programs/admission`
- `en/home.ts:113`: `FINAL SPRINT Batch` → `/programs`
- `ProgramsPage.ts:36`: `Admission Test Program` → `/programs/admission`
- `ProgramsPage.ts:44`: `FINAL SPRINT Batch` → `/admission`
- `public/sitemap.xml`: lists `/programs/admission` (omits `/programs/admission-test`, `/programs/final-sprint`, `/legal`, `/collaboration`, `/connect`, `/privacy`, `/terms` — `ISS-006` / `DEC-002`)

---

## 5. Proposed Implementation Packages & File Scope *(Pending Owner Decisions)*

Each route is separated into an independently authorizable package:

1. **Package 5E-3A (`/programs/admission-test`):**
   - *Recommended:* Client-side canonical redirect (`replaceState`) to `/programs/admission`.
   - *Files:* `src/router/index.ts` only (no new files; `AdmissionProgramPage.ts` and content unchanged).
2. **Package 5E-3B (`/programs/final-sprint`):**
   - *Recommended (Option 1 — Zero New Content):* Redirect `/programs/final-sprint` → `/programs` (`src/router/index.ts` only), **or** *(Option 2 — Dedicated Page)* create `src/pages/FinalSprintPage.ts` using strictly `FINAL_SPRINT_PROGRAM_CONTENT` + register in `src/router/index.ts`.
3. **Package 5E-3C (`/legal`):**
   - *Recommended:* Redirect `/legal` → `/privacy` (`src/router/index.ts` only) or minimal `/privacy` + `/terms` hub without altering legal copy (`DEC-005` preserved).

**Must Remain Unchanged Across All Packages:** Existing `17` canonical `ROUTE_MAP` routes, `NAVIGATION_ITEMS` labels/order, `Footer.ts` links, `HomePage.ts`, `en/programs.ts` copy, legal `[INSERT DATE]` placeholders (`DEC-005`), and `qa-test.ts` `116/116` baseline.

---

## 6. Verification Plan (For Future Authorized Stage 5E-3 Implementation)

1. `npm run build` (PASS, exit `0`) and `node --experimental-strip-types src/qa-test.ts` (`116/116` PASS).
2. Direct URL load, SPA navigation, browser `Back`/`Forward` (`popstate`), `document.title`, `link[rel="canonical"]`, `<h1>`, `#routeAnnouncer`, and EN/BN language toggle on `/programs/admission-test`, `/programs/final-sprint`, and `/legal`.
3. Confirm `0` accidental `HomePage` fallbacks on the 3 routes, `0` console errors, and `0px` horizontal overflow.

---

## 7. Scope-Integrity Confirmation

- Confirmed via `git status --short`: zero production files, router definitions, content, CSS, assets, or Git history were modified. Only `PROJECT_AUDIT/35_PHASE_5E_3_ROUTING_INVESTIGATION.md` was created.
