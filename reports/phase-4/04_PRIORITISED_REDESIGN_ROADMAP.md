# 04 — Prioritised Redesign Roadmap (13 Remaining Public Routes)
**Phase 4.0 Read-Only Assessment**  
*Prioritised by student/guardian conversion impact, academic clarity, institutional credibility, and shared-component dependencies—not visual appearance alone.*

---

## Wave 1 — Conversion Funnel & Academic Program Alignment (Critical / High)
*Addresses the primary parent/student decision-to-application journey and brings all program pages to parity with Prototype 3 (`/programs/hsc`).*

| Order | Route | Priority | Complexity | Shared Dependencies & Rationale |
| :-: | :--- | :---: | :---: | :--- |
| **1** | **`/admission`** | **Critical** | Medium | Direct enrollment intake (`AdmissionForm.ts`). Preserve 7-field validation & Google Apps Script submission intact; upgrade stage welcome header and form spacing (`editorial.css`). |
| **2** | **`/programs`** | **High** | Medium | Central track hub (`ProgramsPage.ts`). Needs interactive Track Comparison Matrix before individual sub-pages link cleanly into it. |
| **3** | **`/programs/ssc`** | **High** | Low–Med | Directly reuses Prototype 3 (`/programs/hsc`) editorial template with SSC's 4-subject SVG motif + `/admission?prog=ssc`. |
| **4** | **`/programs/admission`** | **High** | Low–Med | Reuses Prototype 3 template + replaces legacy `renderTenMinuteBridge()` with interactive `renderSystemBridgeExperience()` + `/admission?prog=admission`. |
| **5** | **`/programs/final-sprint`** | **High** | Low | Reuses Prototype 3 template while preserving Achievement Gold `#D69E2E` / `#FEF9EC` exclusivity + `FINAL SPRINT` BN status. |

## Wave 2 — Guardian Trust & Physical Presence (High)
*Addresses parent reassurance, consultation accessibility, and tangible Dhaka campus proof.*

| Order | Route | Priority | Complexity | Shared Dependencies & Rationale |
| :-: | :--- | :---: | :---: | :--- |
| **6** | **`/connect`** | **High** | Med–High | Fixes quote overlap defect; compresses `25` cards (`6,273 px`) into interactive 7-Stage Support Cycle + action-first Booking/WhatsApp + accordions. |
| **7** | **`/locations`** | **High** | Medium | Replaces centered boxes with 2-campus architectural layout (`Uttara` & `Patuatuli`), schematic vector Dhaka locator maps, and `4:3` campus photo slots. |

## Wave 3 — Institutional Credibility, Access & Philosophy (Medium)
*Establishes deep academic authority and ethical differentiation.*

| Order | Route | Priority | Complexity | Shared Dependencies & Rationale |
| :-: | :--- | :---: | :---: | :--- |
| **8** | **`/founder`** | **Medium** | Medium | Fixes `832 px` over-wide prose (`--measure-prose: 680 px`), adds `2014–Present` milestone spine, `4:5` portrait placeholder, and `founder-signature-transparent-candidate-v2.png`. |
| **9** | **`/why-scifinity`** | **Medium** | Medium | Compresses `24` cards (`5,500 px`) into Sticky Left-Rail Editorial Essay + *"Rote vs. SCIFINITY"* hairline ledger + `3:2` notebook slot. |
| **10** | **`/golden-seat`** | **Medium** | Low–Med | Elevates scholarship access into dignified Gold Fellowship Charter (`#FEF9EC` + `#0D1B36`, 80% 3-month criteria ledger). |
| **11** | **`/success`** | **Medium** | Low | Reframes `15` cards into concise `680 px` **Evidence Charter** preserving `StatusBadge.ts` (`COMING_SOON`) honesty. |

## Wave 4 — Open Resources & Partnerships (Low-to-Medium / Low)

| Order | Route | Priority | Complexity | Shared Dependencies & Rationale |
| :-: | :--- | :---: | :---: | :--- |
| **12** | **`/vault`** | **Low–Med** | Low | Enhances `.vault-filter-btn` accessibility (`aria-pressed`), refines resource card taxonomy and `PLANNED` notice. |
| **13** | **`/collaboration`** | **Low** | Med–High | Condenses `28` cards (`6,033 px`, `11,141 px` mobile) into accessible accordions/tabs while preserving `qa-test.ts` Adyanta assertions and framing `adyanta-social-qr.png`. |
