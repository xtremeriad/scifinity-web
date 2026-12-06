# SCIFINITY — Phase 6.1A-Follow-Up: Read-Only Schedule Dependency Inspection

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **STRICT READ-ONLY INSPECTION — ZERO FILES MODIFIED**

---

## 1. Inspection Scope & Read-Only Confirmation

- Inspected `src/content/placeholders.ts`, `src/content/site-config.ts`, `src/content/en/locations.ts`, `src/pages/LocationsPage.ts`, `src/pages/ProgramsPage.ts`, `src/pages/SscProgramPage.ts`, `src/pages/HscProgramPage.ts`, `src/pages/TermsPage.ts`, `src/qa-test.ts`, `src/services/admissionService.ts`, and searched all non-generated workspace files (`node_modules`, `dist`, `.git` excluded).
- Zero files were edited, created (aside from this report), renamed, or deleted; zero Git operations, deployments, or live external requests occurred.

---

## 2. Schedule Data Definition & Original Values (`src/content/placeholders.ts`)

- **Interface (`src/content/placeholders.ts:27, 64-73`):** `OwnerPlaceholders['schedules']`
- **Exported Constant (`src/content/placeholders.ts:142, 179-188`):** `SCIFINITY_OWNER_DATA.schedules`:

| Field | Value in `placeholders.ts` | Approved Schedule (`DEC-001` / Phase 6.1A) | Match? |
| :--- | :---: | :---: | :---: |
| `uttaraDays` (`L180`) | `'Saturday – Monday – Wednesday'` | — | — |
| `patuatuliDays` (`L181`) | `'Sunday – Tuesday – Thursday'` | — | — |
| `dawnTiming` (`L182`) | `'7:00 AM–8:30 AM'` | `7:00 AM–8:30 AM` | **Yes** |
| `zenithTiming` (`L183`) | `'8:30 AM–10:00 AM'` | `8:45 AM–10:15 AM` | **No (Historical)** |
| `primeTiming` (`L184`) | `'4:00 PM–5:30 PM'` | `3:30 PM–5:00 PM` | **No (Historical)** |
| `vesperTiming` (`L185`) | `'5:30 PM–7:00 PM'` | `5:15 PM–6:45 PM` | **No (Historical)** |
| `intakeStatus` (`L186`) | `'[UPCOMING INTAKE DATES NOT YET PROVIDED]'` | — | — |
| `isScheduleConfirmed` (`L187`) | `true` | — | — |

---

## 3. Complete Reference Inventory

### A. `SCIFINITY_OWNER_DATA.schedules` / `*Timing` References in `src/`

| File & Line | Reference / Code | Classification |
| :--- | :--- | :--- |
| `src/content/placeholders.ts:64-73, 179-188` | Definition of `OwnerPlaceholders.schedules` & `SCIFINITY_OWNER_DATA.schedules` | Source definition |
| `src/content/en/locations.ts:68-73` | `standardTimings`: reads `dawnTiming`, `zenithTiming`, `primeTiming`, `vesperTiming` | **Runtime website usage** |
| `src/pages/LocationsPage.ts:131-136` | Renders `c.standardTimings` (`LOCATIONS_CONTENT.standardTimings`) on `/locations` | **Runtime website usage** |
| `src/qa-test.ts:128-129` | Reads `uttaraDays` and `patuatuliDays` (does **not** check `*Timing`) | **Build-time / test usage** |

### B. Additional Historical Timing References Discovered in `src/`

| File & Line | Reference / Code | Classification |
| :--- | :--- | :--- |
| `src/content/en/locations.ts:41-44` | Uttara `batches`: `'Zenith: 8:30 AM–10:00 AM'`, `'Prime: 4:00 PM–5:30 PM'`, `'Vesper: 5:30 PM–7:00 PM'` (rendered at `LocationsPage.ts:78-82`) | **Runtime website usage** |
| `src/content/en/locations.ts:61-64` | Patuatuli `batches`: `'Zenith: 8:30 AM–10:00 AM'`, `'Prime: 4:00 PM–5:30 PM'`, `'Vesper: 5:30 PM–7:00 PM'` (rendered at `LocationsPage.ts:78-82`) | **Runtime website usage** |

### C. Audit / Documentation References
- `PROJECT_AUDIT/07_OWNER_DECISION_REGISTER.md`, `PROJECT_AUDIT/50_`, `PROJECT_AUDIT/52_`, `PROJECT_AUDIT/53_`, `PROJECT_AUDIT/54_`, `PROJECT_AUDIT/56_PHASE_6_1A_SCHEDULE_SYNCHRONIZATION_REPORT.md` reference `placeholders.ts` / `DEC-001` as documentation only.

---

## 4. Runtime Dependency & Visitor-Facing Impact Analysis

- **Locations Page (`/locations` — CONFIRMED RUNTIME IMPACT):**
  - `LocationsPage.ts:78-82` renders `LOCATIONS_CONTENT.locationsList[*].batches` (`en/locations.ts:41-44, 61-64`), displaying the **historical** Zenith, Prime, and Vesper timings on both campus cards.
  - `LocationsPage.ts:131-136` renders `LOCATIONS_CONTENT.standardTimings` (`en/locations.ts:68-73`), which directly reads `SCIFINITY_OWNER_DATA.schedules.{zenithTiming, primeTiming, vesperTiming}`, displaying the **historical** timings in the **"Master Daily Schedule Across Batches"** table.
- **Program Pages (`/programs`, `/programs/ssc`, `/programs/hsc`):** Read `BATCHES` (`site-config.ts:55-60`, updated in Phase 6.1A) and display the **approved** schedule.
- **Terms Page (`/terms`):** `TermsPage.ts:48` displays the **approved** schedule (`7:00–8:30 AM`, `8:45–10:15 AM`, `3:30–5:00 PM`, `5:15–6:45 PM`).
- **Homepage (`/`), `/programs/admission`, `/admission`, Metadata & GAS Payload:** Do **not** read `SCIFINITY_OWNER_DATA.schedules.*Timing` (`AdmissionForm.ts` / `en/admission.ts` use batch names `Dawn`, `Zenith`, `Prime`, `Vesper` without time strings; `en/home.ts:191-192` uses batch names + days only).

---

## 5. Findings Classification

| Finding | Classification | Details |
| :--- | :---: | :--- |
| `SCIFINITY_OWNER_DATA.schedules.{zenithTiming, primeTiming, vesperTiming}` (`placeholders.ts:183-185`) → `en/locations.ts:68-73` → `LocationsPage.ts:131-136` | **CONFIRMED RUNTIME IMPACT** | Actively rendered on `/locations` ("Master Daily Schedule Across Batches"), contradicting `/programs` and `/terms`. |
| `LOCATIONS_CONTENT.locationsList[*].batches` (`en/locations.ts:41-44, 61-64`) → `LocationsPage.ts:78-82` | **CONFIRMED RUNTIME IMPACT** | Hardcoded historical timings actively rendered on both Uttara and Patuatuli cards on `/locations`, contradicting `/programs` and `/terms`. |
| `SCIFINITY_OWNER_DATA.schedules.{uttaraDays, patuatuliDays}` in `qa-test.ts:128-129` | **NON-RUNTIME REFERENCE** | Used by QA assertions; values are accurate. |

*(No `UNUSED / ORPHANED DATA` or `INCONCLUSIVE` schedule timing fields remain.)*

---

## 6. Recommendation

**Yes — a targeted follow-up authorization (Phase 6.1A-2 or 6.1B) is strongly recommended** before launch to synchronize:
1. `src/content/placeholders.ts:183-185` (`zenithTiming`, `primeTiming`, `vesperTiming`) to the approved timings.
2. `src/content/en/locations.ts:42-44, 62-64` (`locationsList[*].batches`) to the approved timings (or derive from `SCIFINITY_OWNER_DATA.schedules`).
3. `src/qa-test.ts` to assert `LOCATIONS_CONTENT.standardTimings` and `LOCATIONS_CONTENT.locationsList[*].batches` match the approved timings (currently `qa-test.ts:145` only checks that both campuses equal each other).

---

## 7. Exact Files Inspected & Cleanliness Confirmation

Inspected: `src/content/placeholders.ts`, `src/content/site-config.ts`, `src/content/en/locations.ts`, `src/content/en/home.ts`, `src/pages/LocationsPage.ts`, `src/pages/ProgramsPage.ts`, `src/pages/SscProgramPage.ts`, `src/pages/HscProgramPage.ts`, `src/pages/TermsPage.ts`, `src/qa-test.ts`, `src/services/admissionService.ts`. Zero application files were modified, and no Git operations, deployments, or live external requests occurred.
