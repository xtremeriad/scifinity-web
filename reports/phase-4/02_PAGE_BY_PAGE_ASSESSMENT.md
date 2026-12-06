# 02 — Page-by-Page Assessment (All 13 Remaining Public Routes)
**Phase 4.0 Read-Only Assessment**  
*Note: `1440×900` and `390×844` were verified live post-Phase 3.2; `1366×768`, `768×1024`, and `360×800` were verified in Phase 1 (95/95 zero overflow) and are marked `NOT RE-VERIFIED POST-PHASE-3.2` on these 13 routes unless tested during Phase 3.2.*

---

## 1. `/admission` (`AdmissionPage.ts` + `AdmissionForm.ts`) — **CRITICAL**
- **Content & Function:** Complete batch placement intake (`ADMISSION_CONTENT` + `BATCHES` + live Google Apps Script submission + honeypot + `0/15 min` live character counter). Interactive empty submit tested cleanly (`6` inline `role="alert"` + `aria-invalid="true"` errors, `0` console errors).
- **Visual & Typography:** Clean `3,225.20 px` (`1440×900`) / `6,177 px` (`390×844`), `9` cards, `6` badges. Form layout works well (`admission__1440x900.png`), though 5-stage header cards + left commitment cards use legacy top-border box styling.
- **Opportunities & Complexity:** **Medium complexity.** Preserve `AdmissionForm.ts` validation/submission logic verbatim; upgrade stage welcome bar to match `/` editorial stepper and polish `:focus-visible` + `.proto-section` rhythm.

## 2. `/programs` (`ProgramsPage.ts`) — **HIGH**
- **Content & Layout:** Hub summarizing all 4 tracks (`SSC`, `HSC`, `Admission`, `FINAL SPRINT`) + `BATCHES` (`3,337.66 px` desktop, `6,623.05 px` mobile, `11` cards, `10` badges).
- **Visual Gaps:** `0` body images or diagrams; repeats legacy card-grid aesthetic; visually disconnected from upgraded `/programs/hsc`.
- **Opportunities & Complexity:** **Medium complexity.** Add interactive Track Comparison Matrix / stage switcher and hairline progression strip matching Prototype 3.

## 3. `/programs/ssc` (`SscProgramPage.ts`) — **HIGH**
- **Content & Layout:** `3,304.13 px` (`1440×900`), `5,978.58 px` (`390×844`), `10` cards, `9` badges. Preserves `SSC_PROGRAM_CONTENT` (4 subjects: General Math, Higher Math, Physics, Chemistry).
- **Opportunities & Complexity:** **Low-to-Medium complexity.** Directly reuse the Prototype 3 (`/programs/hsc`) editorial template + interactive SVG subject blueprint tailored to SSC's 4 subjects + `/admission?prog=ssc` CTAs.

## 4. `/programs/admission` (`AdmissionProgramPage.ts`) — **HIGH**
- **Content & Layout:** `3,614.39 px` (`1440×900`), `5,954.14 px` (`390×844`), `5` cards, `8` badges. Imports legacy `renderTenMinuteBridge()` (`TenMinuteBridge.ts`)!
- **Opportunities & Complexity:** **Low-to-Medium complexity.** Apply Prototype 3 editorial layout + upgrade bridge block to interactive `renderHomeBridgePreview()`/`renderSystemBridgeExperience()` + `/admission?prog=admission` CTAs.

## 5. `/programs/final-sprint` (`FinalSprintPage.ts`) — **HIGH**
- **Content & Layout:** Compact `1,970.63 px` (`1440×900`), `4,046.71 px` (`390×844`), `5` cards, `6` badges. Uses Gold `#D69E2E` accent.
- **Opportunities & Complexity:** **Low complexity.** Align with Prototype 3 editorial layout while preserving Achievement Gold exclusivity (`#FEF9EC` + `#854D0E` accessible contrast) and keeping BN label unresolved per Owner Decision D1.

## 6. `/connect` (`ConnectPage.ts`) — **HIGH**
- **Content & Layout:** `6,273.49 px` (`1440×900`), `10,651.91 px` (`390×844`), `25` cards, `15` badges.
- **Visual Defect Observed:** Previously identified quote highlight-bar overlap behind `"Talk to us about your problems. Don't be afraid."` + booking/WhatsApp actions buried far below 25 cards (`connect__1440x900.png` shows legacy centered hero box).
- **Opportunities & Complexity:** **Medium-to-High complexity.** Condense `25` cards into a calm Consultation Studio: fix quote overlap via borderless pull-quote, convert 7-Stage Support Cycle into interactive stepper, elevate Booking/WhatsApp + Uttara/Patuatuli hub split, and use accessible accordions for *"What SCIFINITY May Do"*.

## 7. `/locations` (`LocationsPage.ts`) — **HIGH**
- **Content & Layout:** `3,441.80 px` (`1440×900`), `6,597.95 px` (`390×844`), `11` cards, `0` badges. Displays Uttara Sector 9 & Patuatuli Lane schedules (`Sat/Mon/Wed` vs. `Sun/Tue/Thu`) + `BATCHES` timings.
- **Visual Gaps:** Zero campus photography (`DEV PLACEHOLDER • 4:3` slots needed) and zero schematic locator maps; `4/5` centered sections.
- **Opportunities & Complexity:** **Medium complexity.** Replace centered boxes with asymmetric 2-campus architectural showcase, schematic vector Dhaka locator maps (`Uttara` & `Patuatuli`), and `4:3` genuine campus photo placeholders.

## 8. `/founder` (`FounderPage.ts`) — **MEDIUM**
- **Content & Layout:** `4,740.63 px` (`1440×900`), `7,497.69 px` (`390×844`), `14` cards, `5` badges.
- **Measured Defects:** Prose container stretches to **`832 px`** width (exceeding `640–680 px` optimal reading measure); renders passport-style blue-backdrop `founder-web.jpg`.
- **Opportunities & Complexity:** **Medium complexity.** Enforce `--measure-prose` (`680 px`), convert biography & `2014–Present` milestones into a hairline vertical timeline, integrate `[DEV PLACEHOLDER • 4:5]` editorial portrait frame + `founder-signature-transparent-candidate-v2.png`.

## 9. `/why-scifinity` (`WhyScifinityPage.ts`) — **MEDIUM**
- **Content & Layout:** `5,500.93 px` (`1440×900`), `9,088.24 px` (`390×844`), `24` cards, `6` badges.
- **Opportunities & Complexity:** **Medium complexity.** Replace `24` cards with Sticky Left-Rail Editorial Narrative (`IntersectionObserver` chapter tracker matching `/system`), hairline *"Rote Coaching vs. SCIFINITY"* contrast ledger, and `DEV PLACEHOLDER • 3:2` notebook slot.

## 10. `/golden-seat` (`GoldenSeatPage.ts`) — **MEDIUM**
- **Content & Layout:** `3,949.96 px` (`1440×900`), `6,632.75 px` (`390×844`), `10` cards, `3` badges. Warm Gold `#D69E2E` theme.
- **Opportunities & Complexity:** **Low-to-Medium complexity.** Elevate into a dignified Fellowship Charter (`#FEF9EC` + `#0D1B36` contrast, `#854D0E` accessible labels, hairline eligibility ledger for 80% 3-month rule, crisp Direct Application vs. Peer Nomination diptych).

## 11. `/success` (`SuccessPage.ts`) — **MEDIUM**
- **Content & Layout:** `3,923.55 px` (`1440×900`), `7,201.55 px` (`390×844`), `15` cards, `12` badges. Uses `StatusBadge.ts` (`COMING_SOON`).
- **Opportunities & Complexity:** **Low complexity.** Reframe `15` cards into a clean `680 px` **SCIFINITY Evidence Charter** preserving the honest `COMING_SOON` status and refusal to fabricate metrics.

## 12. `/vault` (`VaultPage.ts`) — **LOW-TO-MEDIUM**
- **Content & Layout:** `2,811.70 px` (`1440×900`), `5,525.41 px` (`390×844`), `7` cards, `7` badges. Functional `.vault-filter-btn` filtering verified (`7` → `2` cards on `"Study Tips"`, `0` errors).
- **Opportunities & Complexity:** **Low complexity.** Upgrade filter bar focus/ARIA states (`aria-pressed`), polish resource card typography and `PLANNED` roadmap notice cleanly.

## 13. `/collaboration` (`CollaborationPage.ts`) — **LOW**
- **Content & Layout:** `6,033.21 px` (`1440×900`), `11,140.95 px` (`390×844`), `28` cards, `8` badges. Only remaining page with partial `isBn` logic; includes `adyanta-social-qr.png` (`314.6 KB`).
- **Opportunities & Complexity:** **Medium-to-High complexity.** Condense `28` cards into accessible accordions/tabs (`Student Creative Roles`, `Institutional Outreach`), frame `adyanta-social-qr.png` cleanly, and preserve Adyanta independent separation notice verbatim.
