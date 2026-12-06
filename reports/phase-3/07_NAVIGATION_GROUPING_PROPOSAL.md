# 07 — Navigation Grouping Proposal (For Separate Owner Approval)
**Status:** Proposal Only — Do **NOT** implement yet.  
**Verified Against:** `src/content/site-config.ts`, `src/components/global/Header.ts`, `src/components/global/MobileNav.ts`, `src/components/global/Footer.ts`, `src/router/index.ts`.

---

## 1. Verified Source Navigation Inventory

### A. Existing `NAVIGATION_ITEMS` (`src/content/site-config.ts`, Lines 41–53)
In exact top-level source order (`11` items):

| Order | `id` | `labelEn` | `labelBn` | `route` | `category` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `home` | `Home` | `হোম` | `/` | `WHY` |
| 2 | `why` | `Why SCIFINITY` | `কেন সাইফিনিটি` | `/why-scifinity` | `WHY` |
| 3 | `system` | `Our System` | `আমাদের পদ্ধতি` | `/system` | `HOW` |
| 4 | `programs` | `Programs` | `প্রোগ্রামসমূহ` | `/programs` | `WHAT` |
| 5 | `founder` | `Founder & Mentor` | `প্রতিষ্ঠাতা ও মেন্টর` | `/founder` | `WHO` |
| 6 | `success` | `Success & Stories` | `সাফল্য ও গল্প` | `/success` | `EVIDENCE` |
| 7 | `golden-seat` | `The Golden Seat` | `দ্য গোল্ডেন সিট` | `/golden-seat` | `OPPORTUNITY` |
| 8 | `vault` | `The Vault` | `দ্য ভল্ট` | `/vault` | `RESOURCES` |
| 9 | `collaboration` | `Collaboration` | `সহযোগিতা` | `/collaboration` | `WHAT` |
| 10 | `connect` | `SCIFINITY Connect` | `সাইফিনিটি কানেক্ট` | `/connect` | `WHAT` |
| 11 | `locations` | `Locations` | `লোকেশনসমূহ` | `/locations` | `WHERE` |

### B. Global Header & Drawer Controls (`Header.ts` & `MobileNav.ts`)
- **Language Switcher:** `EN` (`data-lang="en"`) | `বাংলা` (`data-lang="bn"`)
- **Global Primary CTA (`/admission`):**
  - Desktop Header (`Header.ts`): `Apply Now` (EN) / `ভর্তি আবেদন` (BN)
  - Mobile Drawer (`MobileNav.ts`): `Apply for Admission` (EN) / `ভর্তি আবেদন করুন` (BN)

---

## 2. Route Count Reconciliation (`11` Top-Level vs. `15` Unique Nav Destinations)

1. **Why the source has `11` top-level items:** `NAVIGATION_ITEMS` currently lists **11** flat routes in the desktop header (`/` through `/locations`). It omits the 4 specialized program detail routes (`/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/programs/final-sprint`), which exist in `ROUTE_MAP` (`src/router/index.ts`) and in `Footer.ts`.
2. **Why the grouped navigation map has `15` unique nav destinations:** Surfacing those **4** existing program routes inside the **Programs** dropdown alongside all **11** items from `NAVIGATION_ITEMS` yields **`11 + 4 = 15`** unique destinations inside the `<nav>` menus.
3. **Total Header Destinations (`16`):** Counting the separate global CTA button (`/admission`) brings total unique header-reachable routes to **`16`** (all existing canonical routes on the site). Zero routes are invented, renamed, or removed.

---

## 3. Proposed Desktop Header Map (`6` Top-Level Slots + Language + CTA)

| Slot | Label (EN) | Label (BN) | Type / Route | Sub-Items (Exact Order & Verified Labels) |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Home** | `হোম` | Direct link `/` | — |
| **2** | **About ▾** *(Finalised label)* | `আমাদের সম্পর্কে ▾` | Dropdown | 1. **Why SCIFINITY** (`কেন সাইফিনিটি`) → `/why-scifinity`<br>2. **Founder & Mentor** (`প্রতিষ্ঠাতা ও মেন্টর`) → `/founder`<br>3. **Success & Stories** (`সাফল্য ও গল্প`) → `/success`<br>4. **Locations** (`লোকেশনসমূহ`) → `/locations` |
| **3** | **Our System** | `আমাদের পদ্ধতি` | Direct link `/system` | — |
| **4** | **Programs ▾** | `প্রোগ্রামসমূহ ▾` | Dropdown | 1. **Programs Overview** (`প্রোগ্রামসমূহ`) → `/programs` *(retains approved label)*<br>2. **SSC Batch** (`এসএসসি প্রোগ্রাম`) → `/programs/ssc` *(from `Footer.ts`)*<br>3. **HSC Batch** (`এইচএসসি প্রোগ্রাম`) → `/programs/hsc` *(from `Footer.ts`)*<br>4. **Admission Batch** (`অ্যাডমিশন টেস্ট`) → `/programs/admission` *(from `Footer.ts`)*<br>5. **FINAL SPRINT Batch** (`[BN Pending Owner Approval]`) → `/programs/final-sprint`<br>6. **The Golden Seat** (`দ্য গোল্ডেন সিট`) → `/golden-seat` |
| **5** | **Resources ▾** | `রিসোর্স ▾` | Dropdown | 1. **The Vault** (`দ্য ভল্ট`) → `/vault`<br>2. **Collaboration** (`সহযোগিতা`) → `/collaboration` |
| **6** | **SCIFINITY Connect** | `সাইফিনিটি কানেক্ট` | Direct link `/connect` | — |
| *CTA* | **Apply Now** | `ভর্তি আবেদন` | Primary Button `/admission` | Separate persistent action button |

*(Note: Because `/programs/final-sprint` has no approved Bangla translation in `src/`, its Bangla label is flagged as pending owner approval rather than auto-translated.)*

---

## 4. Desktop Dropdown Interaction & Keyboard Accessibility

- **Hover & Click Parity:** Opens on pointer hover (`120ms` intent delay, `150ms` close grace) **and** on explicit click/`Enter`/`Space` of `<button type="button" aria-expanded="false" aria-controls="...">` so touch-screen laptops and keyboard users have full control.
- **Keyboard Navigation:**
  - `ArrowDown` / `ArrowUp`: Moves focus cleanly across dropdown menu items.
  - `Escape`: Immediately closes the open dropdown and restores focus to its parent trigger `<button>`.
  - `Tab`: Naturally exits the open menu and closes it when focus leaves the dropdown container.
- **Active Route Highlighting:** Parent dropdown trigger highlights `.active` whenever `currentRoute` equals any nested child route (including `/programs/*` or `/golden-seat`).

---

## 5. Proposed Mobile Navigation Drawer (`≤ 1024px`)

1. **Matching Information Hierarchy:** Mirrors the exact 6-slot desktop structure (`Home`, `About`, `Our System`, `Programs`, `Resources`, `SCIFINITY Connect`) plus persistent utilities.
2. **Programs & Golden Seat Visibility:** Within the **Programs** group, **The Golden Seat** (`দ্য গোল্ডেন সিট`) is rendered as a clearly distinguishable, highlighted destination (subtle warm gold accent border/badge) so scholarship access is immediately visible without extra hunting. (Option for owner: **Programs** group expanded by default inside the drawer, or clearly badged trigger.)
3. **Expand / Collapse Behaviour:** Group headers (**About**, **Programs**, **Resources**) act as accessible accordion toggles (`<button aria-expanded="true|false" aria-controls="...">`); tapping toggles vertical reveal (`220ms --ease-state`, instant under `prefers-reduced-motion`).
4. **Touch Targets (`≥ 48px`):** Every top-level link, group toggle button, and nested sub-item enforces `min-height: 48px` with comfortable `12px 16px` padding.
5. **Keyboard & Screen-Reader Accessibility:** Drawer container maintains `role="dialog"`, `aria-modal="true"`, `aria-label="Mobile Navigation"`, focus trapping while open, `Escape` to close, and focus restoration to `#mobileNavToggle` on close.
6. **Persistent Utilities & Non-Obscured Scrolling:**
   - The scrollable `<nav>` list occupies a flexible scrollable region (`flex: 1 1 auto; overflow-y: auto; padding-bottom: 24px`) **above** a fixed/sticky bottom footer block housing the `EN / বাংলা` switcher and full-width `Apply for Admission` (`/admission`) CTA—preventing the sticky CTA from ever overlapping or obscuring the last navigation link (`SCIFINITY Connect` or `Locations`).
7. **Auto-Close on Route Selection:** Clicking/tapping any navigation link inside the drawer closes `#mobileDrawer` (`isMobileNavOpen = false`), unlocks body scroll, updates `aria-expanded="false"`, and transitions cleanly to the target route.
