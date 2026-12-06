# 03 — Shared Components & Technical Dependencies
**Phase 4.0 Read-Only Assessment**

---

## 1. Shared Component Dependency Map Across the 13 Remaining Routes

| Shared Component / Asset | Dependent Remaining Routes | Current State & Required Phase 4 Action |
| :--- | :--- | :--- |
| **`src/styles/editorial.css`** | All `13` routes (loaded globally via `main.css`) | Currently houses `.proto-home`, `.proto-system`, `.proto-hsc`, `.proto-header`, `.proto-drawer`, `.proto-footer`, plus shared `.proto-section`, `.proto-diptych`, `.proto-editorial-split`, `.proto-pillar-list`. **Action:** Promote generic `.proto-section`/`.proto-diptych`/`.proto-editorial-split` into clean shared editorial primitives before migrating remaining pages. |
| **`src/components/signature/TenMinuteBridge.ts`** | `/programs/admission` (`AdmissionProgramPage.ts`) | Currently imports legacy static `renderTenMinuteBridge()`. **Action:** Migrate `/programs/admission` to interactive `renderSystemBridgeExperience()` + `bindSystemBridgeEvents()`, then retire duplicate static variant. |
| **`src/components/functional/AdmissionForm.ts`** | `/admission` (`AdmissionPage.ts`) | `17,982` bytes; handles 7-field validation, honeypot trap, and Google Apps Script endpoint (`qa-test.ts` verified). **Action:** Preserve JS logic & endpoint verbatim; refine CSS focus rings and field-group spacing only. |
| **`src/components/global/StatusBadge.ts`** | `/success`, `/vault` | Renders `COMING SOON` / `PLANNED` badges. **Action:** Align badge typography/contrast with `editorial.css` `.tabular-nums` kickers while keeping `COMING_SOON` / `PLANNED` visibility clear. |
| **`src/content/site-config.ts` (`BATCHES`, `LOCATIONS`)** | `/programs`, `/programs/ssc`, `/programs/final-sprint`, `/locations`, `/admission` | Single source of truth for batch schedules (`Dawn`–`Vesper`, `Max 15`) and campus addresses. **Action:** Keep read-only; ensure all redesigned program/location views read directly from `BATCHES` and `LOCATIONS`. |
| **`src/router/index.ts`** | All `13` routes | Supports `onMount?: () => void | (() => void)` cleanup (`this.currentCleanup`). **Action:** Register `onMount` cleanup hooks for `/programs`, `/programs/ssc`, `/programs/admission`, `/connect`, `/collaboration`, and `/why-scifinity` when interactive accordions/steppers/filters are added. |
| **`public/assets/adyanta-social-qr.png`** | `/collaboration` (`CollaborationPage.ts`) | `314.6 KB` PNG. **Action:** Frame cleanly like `.proto-qr-frame` (and optionally optimize size in an authorized asset step). |

---

## 2. Cross-Cutting Technical Risks & Constraints
1. **QA Test Coupling (`src/qa-test.ts`):** Automated QA (`135` assertions) inspects exact copy, headings, `THE ENVIRONMENT` vs. removed `THE STORY` on `/locations`, exact `Connect` / `Collaboration` / `Adyanta` strings, and form error behaviors. Every Phase 4 page migration must preserve exact DOM text and re-run `npx tsx src/qa-test.ts`.
2. **Legacy `components.css` Coexistence:** While `editorial.css` and `components.css` coexist (`9.40 KB` gzip total), avoid breaking legacy classes still used by unmigrated pages until all `13` routes migrate.
3. **Runtime `prefers-reduced-motion` Emulation Gap:** Still unverified at runtime inside `webview_browser`; any new interactive accordions/steppers must include `@media (prefers-reduced-motion: reduce)` CSS rules and undergo standalone Chromium Playwright verification pre-release.
4. **Pending Owner Assets & Translations:** `/founder`, `/locations`, `/why-scifinity` await genuine photography (`DEV PLACEHOLDER` frames in interim); `12/13` remaining routes have zero Bengali (`isBn`) switching logic (deferred per Owner Decision D1).
