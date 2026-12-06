# SCIFINITY Website — Comprehensive Project Handover Document

**Generated:** `2026-12-05T09:47:32+06:00`  
**Prepared For:** Transferring full working context into a new Antigravity project workspace  
**Epistemic Labeling Used Throughout:**
- **[VERIFIED]** — Directly observed in local files, Git objects, or tool output during this session.
- **[PRIOR AUDIT / UNVERIFIED EXTERNALLY]** — Reported from prior audit artifacts/history or external systems not directly executable in this read-only session.
- **[OWNER DECISION]** — Explicitly approved or mandated by the project owner.
- **[RECOMMENDATION — AWAITING APPROVAL]** — Proposed engineering/operational action requiring owner sign-off before execution.

---

## 1. Project Background and Objectives

- **[VERIFIED]** **Brand & Mission**: **SCIFINITY** (*"Where Learning Becomes Understanding"* / বাংলা: *"যেখানে শিক্ষা বোধগম্যতায় রূপ নেয়"*) is a mentor-led educational ecosystem founded in **2014** by **Rashed-Uz-Zaman Noor** (`BSc in Electrical and Electronic Engineering (EEE), Islamic University of Technology (IUT)`).
- **[VERIFIED]** **Target Audience**: Secondary (**SSC**, Classes 9–10), Higher Secondary (**HSC**, Classes 11–12), and University **Admission Test** students, plus parents/guardians in Dhaka, Bangladesh.
- **[VERIFIED]** **Core Pedagogical & Operational Identity**:
  - Strict **maximum 15 students per batch** in semicircular classrooms.
  - First-principles conceptual mastery, active error debugging, and direct founder-led mentorship across General Mathematics, Higher Mathematics, Physics, and Chemistry.
  - Dual Dhaka hubs (**Uttara Center**: `Sector 9, Dhaka-1230`, `Saturday – Monday – Wednesday`; **Patuatuli Center**: `Patuatuli Lane, Kotwali, Dhaka-1100`, `Sunday – Tuesday – Thursday`) sharing standardized batch slots (`Dawn: 7:00 AM–8:30 AM`, `Zenith: 8:30 AM–10:00 AM`, `Prime: 4:00 PM–5:30 PM`, `Vesper: 5:30 PM–7:00 PM`).
  - **The Golden Seat**: 100% tuition coverage for one deserving student per batch (via direct application or peer nomination).
  - **The Vault**: Free public analytical study, exam, physics, and math tips repository.
  - **SCIFINITY Connect**: Private student & guardian consultation channel (`/connect`).
  - **Collaboration & Adyanta**: Academic/institutional/guardian collaboration plus **Adyanta** (an independent educational publishing business at `Banglabazar, Dhaka` — explicitly *not* a department of SCIFINITY) offering paid student creative collaboration.

---

## 2. Original Website Architecture and Technology Stack

- **[VERIFIED]** **Framework & Language**:
  - **Vanilla TypeScript** (`typescript ^5.4.5`, strict mode in `tsconfig.json`) — no React, Vue, or Next.js.
  - **Bundler**: **Vite** (`vite ^5.2.11` in `vite.config.ts`, dev server on port `3000`, production build to `dist/` with sourcemaps).
  - **Package Manager**: `npm` (`package-lock.json` present).
  - **UI Rendering**: Template-literal HTML string view controllers (`src/pages/*.ts`, `src/components/**/*.ts`) mounted into `#app` (`index.html`) by `Router` (`src/router/index.ts`).
- **[VERIFIED]** **Directory Structure (Local `main` at `86a0d62`)**:
  - `index.html` — App shell loading Google Fonts (`Manrope` & `Noto Sans Bengali`) and `/src/styles/main.css`.
  - `src/main.ts` — Instantiates `new Router(appContainer)` on `DOMContentLoaded`.
  - `src/router/index.ts` — History API SPA router, SEO metadata updater, scroll-reveal `IntersectionObserver`, Vault filter handlers, and Admission form validation/submission handlers.
  - `src/state/store.ts` — Reactive language (`'en' | 'bn'`) and mobile drawer state.
  - `src/content/` — Single source of truth:
    - `site-config.ts` (navigation, batches, locations, brand config)
    - `placeholders.ts` (`SCIFINITY_OWNER_DATA` — owner facts, schedules, contacts, policy dates, asset paths, live API endpoint)
    - `types.ts` (TypeScript interfaces)
    - `en/*.ts` (11 English page content modules) & `bn/index.ts`
  - `src/components/global/` — `Header.ts`, `Footer.ts`, `MobileNav.ts`, `StatusBadge.ts`.
  - `src/components/signature/` — `HeroVisual.ts`, `LearningSystemFlow.ts`, `TenMinuteBridge.ts`, `StudentDevelopmentPath.ts`, `SemicircularClassroom.ts`, `DebuggingFlow.ts`.
  - `src/components/functional/AdmissionForm.ts` — 7-field Admission/Consultation form + honeypot trap (`_website_hp`).
  - `src/services/admissionService.ts` — Submits form JSON (`Content-Type: text/plain;charset=utf-8`) to Google Apps Script Web App (`SCIFINITY_OWNER_DATA.api.admissionEndpoint`).
  - `src/utils/seo.ts` & `src/utils/validation.ts` — Dynamic title/meta/OpenGraph/canonical updates & form validation.
  - `src/styles/` — `tokens.css`, `typography.css`, `components.css`, `layout.css`, `reset.css`, `main.css`.
  - `src/qa-test.ts` — 116-assertion automated QA suite (`node --experimental-strip-types src/qa-test.ts`).
  - `public/` — `robots.txt`, `sitemap.xml`, and `public/assets/*`.

---

## 3. Complete Route and Page Inventory

**[VERIFIED]** Defined in `src/router/index.ts` on local `main` (`86a0d62`):

| Route | Page Controller | Status / Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage.ts` | Master visual reference; hero, offerings, Connect/Collaboration intros, Locations, Footer |
| `/why-scifinity` | `WhyScifinityPage.ts` | Origin story & educational philosophy |
| `/system` | `SystemPage.ts` | 14 pedagogical mechanisms, 10-Minute Bridge, semicircular classroom, debugging flow |
| `/programs` | `ProgramsPage.ts` | Academic offerings overview (SSC, HSC, Admission, FINAL SPRINT) |
| `/programs/ssc` | `SscProgramPage.ts` | SSC program (Classes 9–10, 4 subjects) |
| `/programs/hsc` | `HscProgramPage.ts` | HSC program (Classes 11–12, 3 subjects) |
| `/programs/admission` | `AdmissionProgramPage.ts` | Engineering & University A-Unit admission prep (3 subjects) |
| `/founder` | `FounderPage.ts` | Founder profile (`RASHED-UZ-ZAMAN NOOR`), EEE (IUT), approved quote |
| `/success` | `SuccessPage.ts` | Mastery outcomes (`evidence.status: 'COMING_SOON'`) |
| `/golden-seat` | `GoldenSeatPage.ts` | Scholarship initiative, peer nomination, 80% 3-month continuation rule |
| `/vault` | `VaultPage.ts` | Free study/exam/physics/math tips + category filter + `PLANNED` question bank |
| `/collaboration` | `CollaborationPage.ts` | Academic collaboration + Adyanta publishing + paid student collaboration |
| `/connect` | `ConnectPage.ts` | SCIFINITY Connect consultation, 7-stage Support Cycle, 6-step Feedback Loop |
| `/locations` | `LocationsPage.ts` | Uttara & Patuatuli campus cards, schedules, stories, environment |
| `/admission` | `AdmissionPage.ts` | 5-step progression, commitments, `AdmissionForm.ts` |
| `/privacy` | `PrivacyPage.ts` | Privacy Policy (effectiveDate currently `'[Insert Date]'`) |
| `/terms` | `TermsPage.ts` | Terms & Conditions (effectiveDate currently `'[Insert Date]'`) |

**[VERIFIED]** **Additional Routes on Remote Branches (`origin/main` `4a93129` & `origin/ai/website-audit` `f6609bd`)**:
- `/admin` (`AdminDashboardPage.ts`)
- `/admin/banners` (`AdminBannersPage.ts`)
- `/admin/login` (`AdminLoginPage.ts`)

---

## 4. Existing Design System and Proposed Visual Direction

- **[VERIFIED]** **SCIFINITY Design System V2.0** (implemented on local `main` at `86a0d62`):
  - **Identity**: Modern Technology + Education with moderate 3D depth, physical floating cards (`.card`, `.card-interactive`, `.card-elevated`, `.card-featured`, `.card-gold`, `.card-dark`, `.card-glass`), and section-specific atmospheric backgrounds (`.section-hero`, `.section-atmosphere-*`, `.section-dark`).
  - **Color Palette (`src/styles/tokens.css`)**:
    - Primary Navy: `--color-navy: #16366B` (`dark: #0D2244`, `deep: #08152B`)
    - Energetic Purple Accent: `--color-purple: #6C3FD1`
    - Scientific Teal Accent: `--color-teal: #087E8B`
    - Achievement Gold: `--color-gold: #D69E2E`
    - Neutrals: `--color-background: #F7F8FC`, `--color-surface: #FFFFFF`
  - **Typography**: `Manrope` (`400;500;600;700;800`) for English and `Noto Sans Bengali` (`400;500;600;700`) for Bangla.
  - **Master Visual Reference**: `src/pages/HomePage.ts` was approved as the benchmark for all other pages during Phase 1 & Phase 2.
- **[PRIOR AUDIT / UNVERIFIED EXTERNALLY]** Remote `origin/main` (`4a93129`) also added `.scifinity/DESIGN_CONSTITUTION.md` and `AGENTS.md` to formalize design governance for future AI-assisted edits.

---

## 5. Content-Freeze Requirements and Bilingual Content-Preservation Rules

- **[OWNER DECISION]** **Absolute Content Lock**:
  - Written copy, headings, subheadings, paragraphs, quotations, founder credentials, batch names/timings, campus addresses, phone/WhatsApp/email, and route mappings are **frozen** (checkpointed at tag `pre-design-content-frozen`, commit `4481d42`).
  - Visual/technical work must **never** rewrite, paraphrase, shorten, expand, reorder, or invent copy.
- **[OWNER DECISION]** **Strict Domain & Ethical Rules** (enforced by `src/qa-test.ts`):
  - **No Fabricated Evidence**: `evidence.status` in `placeholders.ts` is `'COMING_SOON'`; never invent student stories, test scores, or testimonials.
  - **SCIFINITY Connect (`/connect`)**: The word `"Teacher"` must **not** appear anywhere on the page.
  - **Locations & Connect**: No Google Maps embeds or `iframe`s.
  - **Locations Page**: `"CLASSROOM FACILITY"` section and `"THE STORY"` heading remain removed; `"THE ENVIRONMENT"` heading and story paragraphs remain exact.
  - **Main Navigation Order**: Must preserve `The Vault -> Collaboration -> SCIFINITY Connect -> Locations`.
  - **Homepage Lower Order**: Must preserve `The Vault -> Collaboration intro -> SCIFINITY Connect intro -> Locations -> Footer`.
  - **Adyanta Independence**: Must explicitly state Adyanta is an independent educational publishing business, not a department of SCIFINITY.
- **[VERIFIED]** **Bilingual Preservation**:
  - `translations.status` in `placeholders.ts` is `'LATER'` (`isFullyApproved: false`). Existing `bn` strings in `src/content/bn/index.ts`, `site-config.ts`, `CollaborationPage.ts`, and `AdminBannersPage.ts` (`titleBn`) must be preserved without unapproved machine-translation overwrites.

---

## 6. Existing Repository and Git History Information

- **[VERIFIED]** **GitHub Remote**: `https://github.com/xtremeriad/scifinity-web.git` (`origin`)
- **[VERIFIED]** **Local Commit History on `main`**:
  1. `ed6342b` (`2026-08-17 23:51:12 +0600`) — `Initial commit`
  2. `06cc545` (`2026-08-18 00:11:42 +0600`) — `fix(vercel): untrack node_modules and dist, configure .gitignore for production deployment`
  3. `49d8827` (`2026-08-18 13:49:09 +0600`) — `Connect admission form to live API`
  4. `4481d42` (`2026-09-27 01:49:45 +0600`, **tag: `pre-design-content-frozen`**) — `Content-complete pre-design checkpoint`
  5. `86a0d62` (`2026-09-27 02:21:52 +0600`, **local `HEAD -> main`**) — `Redesign SCIFINITY website`
- **[VERIFIED]** **Remote Commits Fetched into `origin/*` (Not Merged into Local `main`)**:
  6. `4a93129` (`2026-10-04 01:17:36 +0600`, **`origin/main`, `origin/HEAD`**) — `feat: establish Firebase CMS and AI governance foundation`
  7. `96952d0` (`2026-10-04 01:47:27 +0600`) — `feat: add SCIFINITY AI review contract`
  8. `99cc92f` (`2026-10-04 02:13:31 +0600`) — `feat: connect Gemini AI provider foundation`
  9. `0286060` (`2026-10-04 15:31:46 +0600`) — `chore: harden website audit and optimize assets`
  10. `f6609bd` (`2026-10-04 22:00:26 +0600`, **`origin/ai/website-audit`**) — `feat: add CMS validation boundary`

---

## 7. Local Source Directory, Protected Backup Directory and New Primary Workspace

- **[VERIFIED]** **Local Source Directory (Current Recovery Checkpoint)**:
  - `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web` (on drive `C:\`)
  - Local `main` is at `86a0d62eb6d90c6a87bca17d8f2b45ed7e5ef08f`; working tree was clean prior to creating `PROJECT_HANDOVER.md`.
  - `node_modules` exists; `npm run build` passes (`tsc && vite build`, `51 modules`, `257ms`).
- **[VERIFIED]** **Protected Pre-Design Backup Directory**:
  - `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web-BACKUP-CONTENT-FROZEN`
  - Must **never** be modified or deleted.
- **[VERIFIED]** **Workspace Root / New Primary Workspace**:
  - In this conversation, Antigravity had **no active workspace attached** (which is why the folder lived inside hidden `.gemini\antigravity\scratch`).
  - **Intended Action**: Open `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web` (or a cleanly synced/cloned workspace explicitly bound in the new Antigravity project) as the active workspace root, while keeping `scifinity-web-BACKUP-CONTENT-FROZEN` and tag `pre-design-content-frozen` untouched.

---

## 8. Previous Technical Audits and Their Findings

- **[VERIFIED]** **Local Automated QA Audit (`src/qa-test.ts`)**:
  - **116 / 116 assertions passed** on `86a0d62`, verifying 15 canonical routes, nav ordering, founder/program facts, homepage section order, campus schedules/stories, admission form validation, honeypot spam trap, live Google Apps Script endpoint config, Adyanta details, and Connect rules.
- **[VERIFIED]** **Read-Only Audit of `origin/ai/website-audit` (`f6609bd`) Conducted in This Session**:
  - **Asset Optimization**: Deleted `public/assets/founder.jpg` (`61.27 MB`), `public/assets/founder.png` (`61.27 MB`), and `public/assets/scifinity-logo.png` (`20.74 MB`); replaced with `founder-web.jpg` (`90,948 bytes`, `1200×1500` px) and `scifinity-logo-web.jpg` (`102,655 bytes`, `1200×1200` px). Zero stale references remain in `src/`.
  - **Content Lock Check**: Confirmed `src/content/en/*.ts`, `src/content/site-config.ts`, and non-admin pages were untouched; `HomePage.ts` only added `<div id="homepage-dynamic-banner"></div>` and updated the portrait path; `placeholders.ts` only updated 3 image paths.
  - **Runtime Validation**: `src/utils/validation.ts` hardened with type/enum/length bounds; `src/services/content/cmsValidation.ts` added structured validation + HTTP/HTTPS URL checks.
- **[PRIOR AUDIT / UNVERIFIED EXTERNALLY]** **AI Review Decision Log (`.scifinity/AI_DECISIONS.md` on `f6609bd`)**:
  - Recorded owner review of finding **F-004 (`innerHTML` assignments)**: broad `innerHTML` replacement/router rewrite was **rejected**; narrowed structured CMS input validation (`cmsValidation.ts`) was **approved** instead.
  - Note: Runtime execution of `npm run audit:website`, `npm run test:cms`, and `npm run ai:review` was **not** run in this session (requires checking out `f6609bd`, running `npm install`, and `.env.local` for Gemini).

---

## 9. Comparison of Local `main` and Remote Git Branches (Including Uncertainties)

- **[VERIFIED]** **Branch Relationship**: Strictly linear fast-forward chain: `86a0d62` (local `main`) → `4a93129` (`origin/main`) → `f6609bd` (`origin/ai/website-audit`). Zero Git merge conflicts.
- **[VERIFIED]** **Differences**:
  - `origin/main` (`4a93129`) adds `.scifinity/` governance docs, `AGENTS.md`, `firebase.json`, `firestore.indexes.json`, `firestore.rules`, `src/env.d.ts`, `src/services/firebase/*`, `src/services/content/homepageBannerService.ts`, `AdminLoginPage.ts`, `AdminDashboardPage.ts`, `AdminBannersPage.ts`, and modifies `HomePage.ts`, `router/index.ts`, `package.json`, `package-lock.json`.
  - `origin/ai/website-audit` (`f6609bd`) includes all of `4a93129`, plus `.scifinity/AI_DECISIONS.md`, `.gitignore` updates, ~143 MB → ~193 KB image optimization, `src/services/ai/*`, `scripts/*`, `cmsValidation.ts`, hardened `src/utils/validation.ts`, and updated asset paths in `placeholders.ts` & `HomePage.ts`.
- **[KNOWN UNCERTAINTIES]**:
  1. **Live Production Deployment State**: `public/sitemap.xml` and `public/robots.txt` reference `https://scifinity.edu.bd/`, and commit `06cc545` references Vercel, but `vercel` CLI and `.vercel/` are absent locally. **Exact Vercel project name, connected branch, and whether production currently runs `4a93129` or `86a0d62` are unverified.**
  2. **Firebase Console State**: Whether `firestore.rules` or composite indexes were configured manually in the Firebase Console (or which Firebase project/Spark plan exists) is **unverified**.
  3. **Gemini Model ID**: `geminiAdapter.ts` and `scripts/gemini-test.mjs` specify `'gemini-3.8-flash'`, which has **not** been tested live in this environment.
  4. **GitHub Auth in Tooling**: `github-mcp-server` returned `401 Bad credentials` and `gh` CLI is not installed, so GitHub PRs/Issues/Vercel integration settings could not be queried.

---

## 10. Security, CMS and Firebase Issues Identified During the Audit

All issues below are **[VERIFIED]** from `git show f6609bd:...` (inherited from `4a93129` and `f6609bd`):

1. **HIGH — Overly Permissive Firestore Write Rule (`firestore.rules`)**:
   - `allow create, update, delete: if request.auth != null;` permits *any* authenticated Firebase user (not restricted to owner UID or an admin claim) to create/edit/delete `homepageBanners`.
2. **HIGH — Broken Admin Read Rule (`firestore.rules`)**:
   - `allow read: if resource.data.status == 'PUBLISHED';` has no authenticated-admin read exception. Calling `getAllHomepageBanners()` in `AdminBannersPage.ts` will fail with `permission-denied` whenever `DRAFT` or `ARCHIVED` banners exist.
3. **HIGH — Missing Firestore Composite Index (`firestore.indexes.json`)**:
   - `getPublishedHomepageBanners()` runs `where('status', '==', 'PUBLISHED')` + `orderBy('priority', 'desc')`, which requires a `(status ASC, priority DESC)` composite index, but `firestore.indexes.json` is empty (`"indexes": []`).
4. **HIGH — No Client-Side Route Protection on `/admin` & `/admin/banners`**:
   - `src/router/index.ts`, `AdminDashboardPage.ts`, and `AdminBannersPage.ts` do not check `waitForAuthReady()` / `getCurrentUser()` before rendering admin UI.
5. **MEDIUM — Incomplete Admin UX Flows**:
   - `AdminLoginPage.ts` shows `"Sign-in successful."` without redirecting to `/admin`.
   - `AdminDashboardPage.ts` has no link from the `Homepage Banners` card to `/admin/banners`.
   - `homepageBannerService.ts` calls `waitForAuthReady()` but does not throw if `auth.currentUser` is `null`.
   - Missing `.env.example` file (referenced in `src/services/firebase/config.ts` and `.gitignore`).
6. **Verified Safe**:
   - `GEMINI_API_KEY` is strictly CLI/server-side (`process.env.GEMINI_API_KEY` via `.env.local`) and is **never** bundled into Vite client code.

---

## 11. Website Performance, Accessibility and Responsive Design Requirements

- **[VERIFIED]** **Performance**:
  - Replacing ~143.3 MB of raw assets (`founder.jpg`, `founder.png`, `scifinity-logo.png`) with `founder-web.jpg` (`~88.8 KB`) and `scifinity-logo-web.jpg` (`~100.2 KB`) is critical for fast page loads and Core Web Vitals.
  - Note: `scifinity-logo-web.jpg` is JPEG (no alpha transparency); if placed on non-white surfaces, a transparent WebP/PNG is preferable.
- **[VERIFIED]** **Accessibility & UX**:
  - Semantic `<main id="main-content">`, `Escape` key closes mobile navigation drawer (`src/router/index.ts`), `novalidate` with explicit per-field error messages (`AdmissionForm.ts`), `escapeHtml()` on CMS-rendered banner strings (`AdminBannersPage.ts`).
  - Dynamic `<title>`, `<meta name="description">`, OpenGraph tags, and `<link rel="canonical">` updated per route via `src/utils/seo.ts`.
- **[VERIFIED]** **Responsive Design**:
  - `src/styles/layout.css` and `src/styles/components.css` implement responsive grids (`grid-2`, `grid-3`, `grid-4`, `grid-5`, `grid-sidebar`) and mobile drawer navigation (`MobileNav.ts`) across mobile, tablet, and desktop viewports.

---

## 12. All Approved Decisions and Restrictions

- **[OWNER DECISION]** **Content & IA Freeze**: Do not alter any approved website copy, facts, schedules, contacts, nav order, or homepage section order (`pre-design-content-frozen`).
- **[OWNER DECISION]** **Backup Protection**: Never modify or delete `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web-BACKUP-CONTENT-FROZEN` or Git tag `pre-design-content-frozen`.
- **[OWNER DECISION]** **F-004 Security Scope (`.scifinity/AI_DECISIONS.md`)**: Do **not** rewrite the router or replace all `innerHTML` usage globally; enforce structured CMS input validation (`cmsValidation.ts`) and `escapeHtml()` on dynamic values.
- **[OWNER DECISION]** **Items Requiring Explicit Owner Approval Before Implementation/Publication**:
  - Publishing real student stories/testimonials (`evidence.status: 'COMING_SOON'`)
  - Approving Bangla translations (`translations.status: 'LATER'`)
  - Setting `effectiveDate` on `/privacy` and `/terms`
  - Supplying upcoming intake dates (`schedules.intakeStatus`)
  - Merging `ai/website-audit` into `main`, deploying `firestore.rules`, or deploying to production.

---

## 13. Current Project Status, Completed Work and Pending Work

- **[VERIFIED]** **Completed (Local `main` `86a0d62`)**:
  - Full 17-route SCIFINITY website with Design System V2.0 applied across all pages.
  - Live Admission/Consultation form connected to Google Apps Script endpoint.
  - `116 / 116` QA checks passing (`src/qa-test.ts`) and `npm run build` passing (`0` errors).
- **[VERIFIED]** **Completed on Remote Branches (Not Yet Integrated Locally)**:
  - `origin/main` (`4a93129`): Firebase foundation, governance docs, `/admin*` pages (with security/routing gaps).
  - `origin/ai/website-audit` (`f6609bd`): ~143 MB → ~193 KB asset optimization, CMS validation boundary, hardened form validation, audit & AI review scripts.
- **[VERIFIED]** **Pending Work**:
  - Syncing local repo with approved target branch (`f6609bd` recommended over `4a93129`), installing new `npm` dependencies, fixing the Firebase/Admin security & UX issues (Section 10), wiring `getPublishedHomepageBanners()` on `HomePage.ts`, and populating owner-approved placeholders (`evidence`, `translations`, `effectiveDate`, `intakeStatus`).

---

## 14. Exact Next Steps in the Correct Sequence

**[RECOMMENDATION — AWAITING APPROVAL]** Execute these steps in order in the new Antigravity project workspace:

1. **Set Active Workspace**: Open `C:\Users\USER\.gemini\antigravity\scratch\scifinity-web` as the active workspace in the new Antigravity project (keeping `scifinity-web-BACKUP-CONTENT-FROZEN` untouched).
2. **Preserve Handover & Sync Target Branch**:
   - Commit or archive `PROJECT_HANDOVER.md` as desired, then check out/track `origin/ai/website-audit` (`f6609bd`) — **preferred over `origin/main` (`4a93129`)** because `f6609bd` is a linear superset that removes ~143 MB of raw images and adds CMS validation.
3. **Install Dependencies**: Run `npm install` to install `firebase`, `@google/genai`, `dotenv`, and `tsx`.
4. **Configure Local Environment**: Create `.env.example` and `.env.local` (gitignored) with valid `VITE_FIREBASE_*` values (and `GEMINI_API_KEY` if running AI review scripts).
5. **Remediate Security & Admin Gaps Before Any Production Deploy**:
   - Update `firestore.rules` to restrict `homepageBanners` writes and non-published reads to the owner UID / admin custom claim.
   - Add the `(status ASC, priority DESC)` composite index to `firestore.indexes.json`.
   - Add `waitForAuthReady()` route guards to `/admin` and `/admin/banners`, add post-login redirect to `/admin` in `AdminLoginPage.ts`, and link `Homepage Banners` in `AdminDashboardPage.ts`.
6. **Verify Everything**:
   - Run `npm run build`, `node --experimental-strip-types src/qa-test.ts`, `npm run test:cms`, and `npm run audit:website`.
7. **Owner Review & Deployment**:
   - Only after owner approval, wire `getPublishedHomepageBanners()` on `HomePage.ts`, deploy `firestore.rules` & indexes via Firebase CLI, and merge/deploy to production.
