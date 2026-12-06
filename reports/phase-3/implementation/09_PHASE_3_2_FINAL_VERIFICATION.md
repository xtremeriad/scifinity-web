# Phase 3.2 — Read-Only Final Verification Report
**Verification Mode:** Strictly Read-Only (`0` files edited in `src/`, CSS, HTML, config, or `public/assets/`; `0` Git or deploy actions).

---

## 1. Source & Approval Status of Bengali Label `রিসোর্স`
- **Codebase Provenance:** Verified via UTF-8 search across `src/` that **`রিসোর্স`** originates from the existing **pre-Phase 3 `Footer.ts`** column title (`src/components/global/Footer.ts`, line 81: `<h3 class="footer-col-title">${isBn ? 'রিসোর্স' : 'Resources'}</h3>`).
- **Presence in Content Dictionaries:** **`রিসোর্স`** does **not** appear in `src/content/site-config.ts` (`NAVIGATION_ITEMS` uses `The Vault` / `দ্য ভল্ট` and `Collaboration` / `সহযোগিতা` individually) or `src/content/bn/index.ts`.
- **Approval Status & Final Owner Decision:**
  - **Owner Decision Recorded:** The navigation dropdown label **must remain `Resources` in both English and Bengali modes**. Do **not** use `রিসোর্স` as the navigation dropdown label.
  - *(Note: No application source files were edited during this documentation-only closure; replacing `'রিসোর্স'` with `'Resources'` in `Header.ts` / `MobileNav.ts` is queued as a trivial approved label alignment for the next authorised code edit.)*

---

## 2. Legal Routes Exposure & Containment Check (`/legal`, `/privacy`, `/terms`) — PASS
- **Shell Search (`Header.ts`, `MobileNav.ts`, `Footer.ts`):** `0` occurrences of `/legal`, `/privacy`, or `/terms`.
- **Sitemap & QA Check:** `git diff --stat public/` is empty (`sitemap.xml` untouched); automated QA verified `Footer does not expose Privacy, Terms, or Legal links while preserving copyright` and `sitemap.xml excludes redirect, unresolved legal routes, and non-existent /about`.
- **Route Behaviour:** Direct navigation to `/legal`, `/privacy`, and `/terms` renders consistently inside the global chrome without exposing any links to those deferred routes in header, mobile drawer, footer, or sitemap. Their deferred status remains **100% preserved**.

---

## 3. Navigation Destinations & Query Parameter Preservation — PASS
Verified `Header.ts` and `MobileNav.ts` preserve all `16` non-legal public destinations:
- **Direct Links (`4`):** `/` (`Home`), `/system` (`Our System`), `/connect` (`SCIFINITY Connect`), and global CTA `/admission` (`Apply Now` / `Apply for Admission`).
- **About Dropdown (`4`):** `/why-scifinity`, `/founder`, `/success`, `/locations`.
- **Programs Dropdown (`6`):** `/programs`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/programs/final-sprint`, `/golden-seat`.
- **Resources Dropdown (`2`):** `/vault`, `/collaboration`.
- **Redirects & Query Parameters:** `Router` (`src/router/index.ts`) retains `REDIRECT_MAP['/programs/admission-test'] = '/programs/admission'` unchanged, and `/programs/hsc` Section 4 CTA was verified navigating to `/admission?prog=hsc`.

---

## 4. Approved Copy & Footer Content Integrity — PASS
- Confirmed via `git diff --stat src/content/ public/`: **zero bytes modified** in `src/content/` or `public/`.
- Confirmed `Footer.ts` preserves all existing links, Dhaka campus names/addresses, phone (`01711-997941`), WhatsApp, email (`team.scifinity@gmail.com`), Facebook/Instagram links, copyright (`© 2014–2026 SCIFINITY. All rights reserved. Precision with Curiosity.`), and independent Adyanta separation notice verbatim.

---

## 5. Final Owner Decisions & Phase 3.2 Closure Status
1. **Owner Decision — Navigation Dropdown Label (`Resources`):** Keep **`Resources`** in both English and Bengali modes; do **not** use `রিসোর্স` as the navigation dropdown label.
2. **Owner Decision — Global QR Presentation:** Retain `.proto-qr-frame` across all `19` routes, including the accompanying text `"Scan to access official channels & updates."`.
3. **Runtime `prefers-reduced-motion: reduce` Emulation (`NOT VERIFIED`):** Remains **`NOT VERIFIED`** due to `webview_browser` API limitations (`page.emulateMedia()` unsupported); do not claim runtime reduced-motion testing passed.
4. **Formal Phase Status:** **Phase 3.2 is FORMALLY CLOSED** (documentation-only closure; zero source, CSS, HTML, config, asset, or Git modifications occurred).
