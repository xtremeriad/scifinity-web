# 01 — Remaining 13 Canonical Public Routes Inventory
**Phase 4.0 Read-Only Assessment**  
**In Scope (`13` routes):** `/why-scifinity`, `/programs`, `/programs/ssc`, `/programs/admission`, `/programs/final-sprint`, `/founder`, `/success`, `/golden-seat`, `/vault`, `/collaboration`, `/connect`, `/locations`, `/admission`.  
**Excluded (`6` routes):** `/` (Prototype 1/4), `/system` (Prototype 2), `/programs/hsc` (Prototype 3), and deferred legal routes (`/legal`, `/privacy`, `/terms`).

---

## 1. Live Post-Phase-3.2 Inventory (`1440×900` & `390×844`, `http://localhost:4173`)

| # | Route | Controller File | `1440×900` Height (`px`) | `390×844` Height (`px`) | Cards | Badges | Overflow (`1440`/`390`) | Bilingual (`store.language`) |
| :-: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | `/why-scifinity` | `WhyScifinityPage.ts` | `5,500.93` | `9,088.24` | `24` | `6` | `0px` / `0px` | None (EN only) |
| **2** | `/programs` | `ProgramsPage.ts` | `3,337.66` | `6,623.05` | `11` | `10` | `0px` / `0px` | None (EN only) |
| **3** | `/programs/ssc` | `SscProgramPage.ts` | `3,304.13` | `5,978.58` | `10` | `9` | `0px` / `0px` | None (EN only) |
| **4** | `/programs/admission` | `AdmissionProgramPage.ts` | `3,614.39` | `5,954.14` | `5` | `8` | `0px` / `0px` | None (EN only) |
| **5** | `/programs/final-sprint` | `FinalSprintPage.ts` | `1,970.63` | `4,046.71` | `5` | `6` | `0px` / `0px` | None (EN only) |
| **6** | `/founder` | `FounderPage.ts` | `4,740.63` | `7,497.69` | `14` | `5` | `0px` / `0px` | None (EN only) |
| **7** | `/success` | `SuccessPage.ts` | `3,923.55` | `7,201.55` | `15` | `12` | `0px` / `0px` | None (EN only) |
| **8** | `/golden-seat` | `GoldenSeatPage.ts` | `3,949.96` | `6,632.75` | `10` | `3` | `0px` / `0px` | None (EN only) |
| **9** | `/vault` | `VaultPage.ts` | `2,811.70` | `5,525.41` | `7` | `7` | `0px` / `0px` | None (EN only) |
| **10** | `/collaboration` | `CollaborationPage.ts` | `6,033.21` | `11,140.95` | `28` | `8` | `0px` / `0px` | Partial (`isBn`) |
| **11** | `/connect` | `ConnectPage.ts` | `6,273.49` | `10,651.91` | `25` | `15` | `0px` / `0px` | None (EN only) |
| **12** | `/locations` | `LocationsPage.ts` | `3,441.80` | `6,597.95` | `11` | `0` | `0px` / `0px` | None (EN only) |
| **13** | `/admission` | `AdmissionPage.ts` + `AdmissionForm.ts` | `3,225.20` | `6,177.00` | `9` | `6` | `0px` / `0px` | None (EN only) |

---

## 2. Shell Consistency & Asset Snapshot
- All `13` routes now inherit the unified Phase 3.2 grouped navigation (`Header.ts`, `MobileNav.ts`) and stacked `.proto-footer` + `.proto-qr-frame` (`Footer.ts`), returning `HTTP 200` and `0` failed network requests.
- **Total Card Burden Across Remaining 13 Routes:** **`174` cards** and **`95` pill badges** (heaviest concentration on `/collaboration` `28`, `/connect` `25`, `/why-scifinity` `24`, `/success` `15`, `/founder` `14`).
- **Imagery Scarcity:** Only `/founder` (`founder-web.jpg` + signature assets) and `/collaboration` (`adyanta-social-qr.png`) contain body images (`img` count `3–5` including header/footer shell); the other `11` routes contain `0` body photography or custom diagrams (`img=2` in DOM = footer logo + QR only).
