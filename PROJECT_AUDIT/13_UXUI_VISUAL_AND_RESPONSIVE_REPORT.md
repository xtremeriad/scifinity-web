# 13 — UX/UI Visual & Responsive Analysis Report

**Audit Date:** `2026-12-05`  
**Target:** `http://localhost:4173` (All 17 Routes × 5 Viewports)  
**Evidence Directory:** [uxui-audit-evidence](./uxui-audit-evidence/)

---

## 1. Viewport & Responsive Summary Matrix

| Viewport | Routes Tested | Horizontal Overflow | Header Behaviour | Grid & Card Behaviour |
| :--- | :---: | :--- | :--- | :--- |
| **Desktop Wide (`1440×900`)** | **17 / 17** | **0 routes** (`1425px` inner) | Single row, clean spacing | Clean 2-, 3-, 4-, 5-col grids |
| **Desktop Compact (`1280×800`)** | **2 / 17** (`/`, `/founder`) | **0 routes** (`1265px` inner) | **`Locations` overlaps `EN \| বাংলা` by `15.73px`** (`UXA-003`) | Clean |
| **Tablet (`768×1024`)** | **6 / 17** (`/`, `/system`, `/programs`, `/vault`, `/locations`, `/admission`) | **0 routes** (`753px` inner) | Nav collapses to hamburger (`73px` bar), but drawer broken (`UXA-001`) | Multi-col grids wrap cleanly to 1 col (`705px`) |
| **Mobile Standard (`390×844`)** | **17 / 17** | **17 / 17 routes** (`437px` layout width vs `375px` inner) | `Apply Now` (`x=289..384`) & `#mobileNavToggle` (`x=392..436`) overflow right | Card overflows on `/programs` (`446px`), `/admission` (`463px`), `/connect` (`563px`) |
| **Mobile Compact (`360×800`)** | **8 / 17** (`/`, `/system`, `/programs`, `/founder`, `/vault`, `/locations`, `/admission`, `/privacy`) | **7 / 8 routes** (`/` fits `345px`; other 7 expand to `437px`) | `/` header fits cleanly; other 7 push `Apply Now` & toggle past `360px` | `/programs` (`446px`) & `/admission` (`463px`, inputs `x=81..398`) clip right edge |

*(Note: 11 routes not individually spot-checked at `768×1024` and 9 routes not individually spot-checked at `360×800` are inferred to share the same `437px` global mobile shell overflow observed on all 17 routes at `390×844` and 7 of 8 routes at `360×800`.)*

---

## 2. Route-by-Route Visual & Responsive Observations

| Route | Desktop (`1440×900`) | Mobile (`390×844` / `360×800`) | Evidence Screenshots |
| :--- | :--- | :--- | :--- |
| **`/`** | Strong split hero, orbital graphic, 5-card highlight row; `40×40` logo tagline illegible. | `390px`: `437px` overflow + broken drawer; `360px`: fits `345px` cleanly. | [home-1440x900-desktop.png](./uxui-audit-evidence/home-1440x900-desktop.png), [home-1280x800-header-overlap.png](./uxui-audit-evidence/home-1280x800-header-overlap.png), [home-768x1024-tablet.png](./uxui-audit-evidence/home-768x1024-tablet.png), [home-390x844-mobile.png](./uxui-audit-evidence/home-390x844-mobile.png), [home-360x800-compact-mobile.png](./uxui-audit-evidence/home-360x800-compact-mobile.png) |
| **`/why-scifinity`** | Clean prose width; `founder-signature.png` (`142.5×38`) renders. | `437px` layout overflow; 4 header targets `< 44px`. | — |
| **`/system`** | Dotted hero + 2-col `Mechanism 01/02` cards with colored top borders. | `437px` overflow + `<svg height="auto">` console error. | [system-1440x900-desktop.png](./uxui-audit-evidence/system-1440x900-desktop.png), [system-390x844-mobile.png](./uxui-audit-evidence/system-390x844-mobile.png) |
| **`/programs`** | Clean 4-col program card grid. | **Cards overflow to `446px`** due to long pill badge `"Engineering (BUET/CKRUET) & University A-Unit Aspirants"`. | [programs-1440x900-desktop.png](./uxui-audit-evidence/programs-1440x900-desktop.png), [programs-390x844-mobile-overflow.png](./uxui-audit-evidence/programs-390x844-mobile-overflow.png) |
| **`/programs/ssc`** | Clean curriculum layout. | `437px` overflow + visible `"[CURRENT CLASS SCHEDULE REQUIRED]"` tag. | — |
| **`/programs/hsc`** | Clean curriculum layout. | `437px` overflow + visible `"[CURRENT CLASS SCHEDULE REQUIRED]"` tag. | — |
| **`/programs/admission`** | Clean curriculum + `TenMinuteBridge`. | `437px` overflow + visible `"[PLANNED]"` badge. | — |
| **`/founder`** | Two-col hero; `founder-signature.png` shows visible white/tinted box on hero gradient (`UXA-009`). | `437px` overflow; portrait and text stack cleanly otherwise. | [founder-1440x900-desktop.png](./uxui-audit-evidence/founder-1440x900-desktop.png), [founder-390x844-mobile.png](./uxui-audit-evidence/founder-390x844-mobile.png) |
| **`/success`** | Ethical `COMING_SOON` framing. | `437px` overflow + visible `"[PLACEHOLDER]"` label in Integrity Policy card. | — |
| **`/golden-seat`** | Distinct gold card hierarchy. | `437px` overflow + 6 non-footer targets `< 44px`. | — |
| **`/vault`** | Centered hero, 6 filter buttons in 1 row, 3-col grid. | `437px` overflow + `"[PLANNED]"` badge + 6 filter buttons (`h=34.2px`). | [vault-1440x900-desktop.png](./uxui-audit-evidence/vault-1440x900-desktop.png), [vault-390x844-mobile.png](./uxui-audit-evidence/vault-390x844-mobile.png) |
| **`/collaboration`** | 3-col pathway cards; `adyanta-social-qr.png` (`140×140`). | `437px` overflow + 7 non-footer targets `< 44px`. | [collaboration-1440x900-desktop.png](./uxui-audit-evidence/collaboration-1440x900-desktop.png) |
| **`/connect`** | Clean consultation layout. | **Worst card overflow**: `"Book a Consultation"` card spans `547px` (`right=563px`, `+173px` past `390px` viewport). | — |
| **`/locations`** | Clean 4-col standards grid + dual campus cards. | `437px` overflow; batch times differ from `BATCHES` (`ISS-005`). | [locations-1440x900-desktop.png](./uxui-audit-evidence/locations-1440x900-desktop.png), [locations-390x844-mobile.png](./uxui-audit-evidence/locations-390x844-mobile.png) |
| **`/admission`** | Clean hero + elevated card + 2-col form. | **Cards overflow to `447px` (`right=463px`)**; at `360px`, inputs span `x=81..398` (clipped). | [admission-1440x900-desktop.png](./uxui-audit-evidence/admission-1440x900-desktop.png), [admission-768x1024-tablet.png](./uxui-audit-evidence/admission-768x1024-tablet.png), [admission-390x844-mobile-overflow.png](./uxui-audit-evidence/admission-390x844-mobile-overflow.png), [admission-360x800-compact-mobile.png](./uxui-audit-evidence/admission-360x800-compact-mobile.png) |
| **`/privacy`** | Clean prose container. | `437px` overflow + visible `"[INSERT DATE]"` placeholder. | — |
| **`/terms`** | Clean prose container. | `437px` overflow + visible `"[INSERT DATE]"` placeholder. | — |

---

## 3. Root-Cause Visual & CSS Observations (Source-Code Verified)

1. **Header Overflow (`1221–1360px`):** [src/styles/components.css:454–468](file:///D:/SCIFINITY%20Website%20-%20Local%20Folder/src/styles/components.css#L454-L468) keeps all 11 `.nav-desktop` links visible down to `1221px`, causing `Locations` to collide with `.header-actions` at `1280×800`.
2. **Global Mobile `437px` Floor:** `Footer.ts:105–107` applies `white-space: nowrap` to phone, WhatsApp, and email (`✉️ team.scifinity@gmail.com`) inside `.footer-top-grid`, and `components.css` / `layout.css` grid/flex items lack `min-width: 0` or `overflow-wrap: anywhere` on long badges/cards.
3. **Brand Visual Polish (`DEC-004` Compatible):** SCIFINITY's V2.0 palette (`#16366B` Navy, `#087E8B` Teal, `#6C3FD1` Purple, `#D69E2E` Gold) and card-top accent borders establish a strong, distinctive STEM identity. Only the `40×40` header logo legibility and `founder-signature.png` white-box background detract from visual polish.
