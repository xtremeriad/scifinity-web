# 02 — Page-by-Page & Content Audit

## 1. Complete Route Inventory (17 Routes in `src/router/index.ts`)

| # | Route | Page Controller | Primary Purpose | `isBn` Support |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `/` | `HomePage.ts` | Hero, offerings, Vault/Collaboration/Connect/Locations intros | Partial (`isBn`) |
| 2 | `/why-scifinity` | `WhyScifinityPage.ts` | Origin story & educational philosophy | English only |
| 3 | `/system` | `SystemPage.ts` | 14 pedagogical mechanisms, 10-Min Bridge, classroom, debugging flow | English only |
| 4 | `/programs` | `ProgramsPage.ts` | Offerings overview (SSC, HSC, Admission, FINAL SPRINT) | English only |
| 5 | `/programs/ssc` | `SscProgramPage.ts` | SSC program (Classes 9–10, 4 subjects) | English only |
| 6 | `/programs/hsc` | `HscProgramPage.ts` | HSC program (Classes 11–12, 3 subjects) | English only |
| 7 | `/programs/admission` | `AdmissionProgramPage.ts` | Engineering & University A-Unit prep (3 subjects) | English only |
| 8 | `/founder` | `FounderPage.ts` | Founder profile (`RASHED-UZ-ZAMAN NOOR`), EEE (IUT), quote | English only |
| 9 | `/success` | `SuccessPage.ts` | Mastery outcomes (`evidence.status: 'COMING_SOON'`) | English only |
| 10 | `/golden-seat` | `GoldenSeatPage.ts` | Scholarship initiative, peer nomination, 80% 3-month rule | English only |
| 11 | `/vault` | `VaultPage.ts` | Free study/exam/physics/math tips + category filter + `PLANNED` bank | English only |
| 12 | `/collaboration` | `CollaborationPage.ts` | Academic collaboration + Adyanta publishing + paid student roles | Partial (`isBn`) |
| 13 | `/connect` | `ConnectPage.ts` | SCIFINITY Connect consultation, 7-stage Support Cycle, 6-step Feedback Loop | English only |
| 14 | `/locations` | `LocationsPage.ts` | Uttara & Patuatuli campus cards, schedules, environment | English only |
| 15 | `/admission` | `AdmissionPage.ts` | 5-step progression, commitments, `AdmissionForm.ts` | English only |
| 16 | `/privacy` | `PrivacyPage.ts` | Privacy Policy (`effectiveDate: '[Insert Date]'`) | English only |
| 17 | `/terms` | `TermsPage.ts` | Terms & Conditions (`effectiveDate: '[Insert Date]'`) | English only |

---

## 2. Content-Freeze & Ethical Rules Status

All 116 automated QA checks in `src/qa-test.ts` pass on the current codebase:
- **Approved Facts Preserved**: Founded `2014`, max `15` students/batch, founder `RASHED-UZ-ZAMAN NOOR` (EEE, IUT), Uttara (`Sector 9, Dhaka-1230`, Sat/Mon/Wed) & Patuatuli (`Patuatuli Lane, Kotwali, Dhaka-1100`, Sun/Tue/Thu), official contacts (`01711-997941`, `team.scifinity@gmail.com`), and Adyanta independence (`Banglabazar, Dhaka`, `01512-392682`, `team.adyanta@gmail.com`).
- **Navigation & Section Order Preserved**:
  - Main Nav: `The Vault -> Collaboration -> SCIFINITY Connect -> Locations`
  - Homepage Lower Order: `The Vault -> Collaboration intro -> SCIFINITY Connect intro -> Locations -> Footer`
- **Connect & Locations Guardrails**: Zero `"Teacher"` occurrences on `/connect`; zero Google Maps / `iframe` embeds; `"CLASSROOM FACILITY"` and `"THE STORY"` heading remain removed on `/locations`.

---

## 3. Unresolved Content Discrepancies & Gated Placeholders

1. **Batch Schedule Discrepancy (Unresolved — Do Not Edit Until Authorized)**:
   - Current codebase (`placeholders.ts`, `site-config.ts`, `admission.ts`, `qa-test.ts`) encodes the historical schedule:
     - `Dawn`: `7:00 AM–8:30 AM`
     - `Zenith`: `8:30 AM–10:00 AM`
     - `Prime`: `4:00 PM–5:30 PM`
     - `Vesper`: `5:30 PM–7:00 PM`
   - Owner noted a discrepancy with a subsequently owner-approved schedule; no changes have been applied yet.
2. **Bilingual Coverage Gap (`translations.status: 'LATER'`)**:
   - `Header.ts`, `MobileNav.ts`, `Footer.ts`, `HomePage.ts`, and `CollaborationPage.ts` switch partial/global strings when `বাংলা` is selected.
   - **15 of 17 page controllers** remain English-only regardless of language toggle.
3. **Owner-Gated Placeholders (`src/content/placeholders.ts`)**:
   - `evidence.status: 'COMING_SOON'` (`/success` student stories & guardian quotes empty).
   - `privacyPolicy.effectiveDate: '[Insert Date]'` and `termsOfAdmission.effectiveDate: '[Insert Date]'`.
   - `vault.ts` Board Questions & Solutions marked `status: 'PLANNED'`.
