# 05 — Project Readiness & Next Steps

> **Readiness Gate Notice:** Discovery and audit are **sufficiently complete to proceed to design research**. However, **production certification and implementation readiness remain separate gates** due to unresolved functional defects (`ISS-001`, `ISS-002`, `ISS-004`), unverified external services (`ISS-003`, `ISS-011`), and pending implementation authorizations.

---

## 1. Epistemic Evidence Summary

### A. Verified Facts (Local Tooling, Build & File System)
- `npm run build` (`tsc && vite build`) passes (`0` errors, `51` modules, `276ms`; `dist/index.html` `1.46 kB`, CSS `26.88 kB`, JS `272.82 kB`).
- `node --experimental-strip-types src/qa-test.ts` passes `116 / 116` assertions on local content/validation.
- Items 1–3 local changes are intact and unstaged (`validation.ts`, `placeholders.ts`, `HomePage.ts`, `founder-web.jpg`, `scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`).
- `public/assets/scifinity-logo.png` (`20,738,057` B), `PROJECT_HANDOVER.md`, `pre-design-content-frozen` (`4481d42`), and `scifinity-web-BACKUP-CONTENT-FROZEN` are untouched.

### B. Code-Inspection Findings
- **Mobile Drawer Root Cause (`ISS-001`)**: `Router.render()` replaces `#app` `innerHTML` on `store.notify()` before `mobileToggle` toggles `.open` on the stale detached `#mobileDrawer` ref; `aria-expanded` stays `"false"`.
- **False Success UI (`ISS-002`)**: `src/router/index.ts:390–406` ignores `result.success === false` from `submitAdmissionApplication()` and displays `#formSuccessState`.
- **Char Counter Mismatch (`ISS-010`)**: `AdmissionForm.ts` / `router/index.ts` display `/ 250 min` and turn green at `>= 25`, while `validation.ts` enforces `>= 15`.
- **SEO & Localization (`ISS-006`, `ISS-009`)**: `sitemap.xml` omits `/collaboration`, `/connect`, `/privacy`, `/terms`; 15 of 17 pages are English-only; `Footer.ts` uses a CSS `S` badge rather than an image logo.
- **Accessibility CSS**: `:focus-visible` (`reset.css:68`) and `@media (prefers-reduced-motion: reduce)` (`reset.css:73`, `components.css:742`) are implemented.

### C. Browser-Tested Findings (`http://localhost:4173/`)
- **Desktop (`1280×800`) on `/` & `/founder`**: `8` initial requests (`200 OK`, `246.2 KB` total images on `/`), `:focus-visible` verified across 5 `Tab` presses, `0` console/network errors, **but `"Locations"` overlaps `"EN | বাংলা"` by ~16px (`ISS-004`)**.
- **Mobile (`390×844`) on `/`**: Header logo (`40×40`) renders cleanly, **but `#mobileNavToggle` fails to open `#mobileDrawer` (`ISS-001`)**.
- **Interactive Filter (`/vault`)**: `"Physics Tips"` filter cleanly narrows 6 cards to 2 cards client-side.

### D. External Observations & Unverified Metrics
- **Google Apps Script Endpoint (`ISS-003`)**: Returned **HTTP `403`** during Node QA; live browser form delivery is **unverified** (not submitted).
- **Lighthouse / Core Web Vitals (`ISS-011`)**: Desktop & mobile Lighthouse scores, LCP, CLS, and INP are **unverified** (`lighthouse` CLI absent; `page.evaluate` unsupported).
- **Vercel / Firebase / GitHub**: Live production deployment, custom domain (`scifinity.vercel.app` vs `scifinity.edu.bd`), Firebase Console state, and GitHub PRs remain **unverified externally**.

---

## 2. Decision & Authorization Classification

### A. Decisions Already Settled
- **Batch Schedule Values (`DEC-001`)**: Owner-approved as `Dawn: 7:00–8:30 AM`, `Zenith: 8:45–10:15 AM`, `Prime: 3:30–5:00 PM`, `Vesper: 5:15–6:45 PM`.
- **Design Direction (`DEC-004`)**: The established SCIFINITY visual direction is the **approved foundation**—to be evolved and refined (improving layout, visual hierarchy, typography, components, responsiveness, and interaction design) without replacing the brand identity.
- **Gated Content & Deferred Scope (`DEC-005`, `DEC-006`)**: Keep `COMING_SOON` and `LATER` placeholders gated; keep Firebase/CMS/admin integration deferred (do not merge divergent branch work).
- **Master Logo Retention (`DEC-003`)**: Deleting `public/assets/scifinity-logo.png` is not a prerequisite for discovery closure or design research.

### B. Decisions Pending External Verification
- **Canonical Production Domain (`DEC-002`)**: Retain `https://scifinity.vercel.app` as the known historical production URL; final canonical domain awaits verification of actual Vercel deployment and custom-domain configuration (`scifinity.edu.bd`).
- **Live Admission Delivery (`ISS-003`)**: Verify Google Apps Script Web App behavior in a live browser/deployment context.

### C. Decisions Requiring Future Owner Input
- **Legal Effective Dates (`DEC-005`)**: Supply `effectiveDate` for `/privacy` and `/terms`.
- **Future Content Releases (`DEC-005`)**: Future sign-off for `evidence` (`/success`), `bn` translations, and `PLANNED` Vault items.

### D. Implementation Actions Requiring Separate Authorization
- Updating website content and `qa-test.ts` to the owner-approved batch schedule (`DEC-001`).
- Fixing `ISS-001` (mobile drawer), `ISS-002` (admission false success UI), `ISS-004` (`1280px` header overlap), and `ISS-010` (char counter).
- Any visual redesign implementation (must follow an approved redesign proposal).
- Deleting `public/assets/scifinity-logo.png` (`DEC-003`) or updating `robots.txt` / `sitemap.xml` (`DEC-002`).
- Git staging, committing, pushing, merging, or branch changes (`DEC-007`).

---

## 3. Recommended Next Steps

1. **Proceed to Design Research & Redesign Proposal** (`DEC-004`): Prepare a comprehensive visual and interaction refinement proposal grounded in the established SCIFINITY visual direction and these audit findings (`ISS-001`, `ISS-004`, `ISS-008`).
2. **External Verification (Separate Task)**: Verify Vercel deployment/domain configuration (`DEC-002`) and Google Apps Script endpoint permissions (`ISS-003`).
3. **Await Explicit Authorization** before any code, content, QA, asset-deletion, or Git operations.
