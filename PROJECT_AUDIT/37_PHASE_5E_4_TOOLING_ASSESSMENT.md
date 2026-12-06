# SCIFINITY — Stage 5E-4-0: Accessibility and Performance Tooling Assessment

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Authorization:** **READ-ONLY INVESTIGATION ONLY** (no source edits, no package installs, no configuration or Git changes)

---

## 1. Executive Findings

- **Runtime & Build:** Node.js `v26.13.1`, npm `11.20.0`, Windows `NT 10.0.26300.0` (`X64`), TypeScript `5.9.3`, Vite `5.4.21`. `npm run build` and `node --experimental-strip-types src/qa-test.ts` (`116/116`) run locally without additional dependencies.
- **Browsers Found:** Google Chrome `v158.0.8127.108` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) and Microsoft Edge `v158.0.4370.61` (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`) are installed locally (not on `PATH`).
- **Automated Audit CLIs Missing:** `lighthouse` CLI, `axe-core`, `axe DevTools` CLI, `pa11y`, `playwright`, `puppeteer`, and `web-vitals` are **not installed** locally or globally.
- **Screen Readers:** NVDA and JAWS are **not installed**. Windows Narrator `v10.0.26100.10075` (`C:\WINDOWS\System32\Narrator.exe`) is present on the OS, requiring an interactive human desktop/audio session.

---

## 2. Environment Inventory

### A. Runtime & Scripts
- **Node.js / npm:** `v26.13.1` / `11.20.0`
- **OS / Architecture:** `Microsoft Windows NT 10.0.26300.0` (`X64`)
- **`package.json` Scripts:** `dev` (`vite`), `build` (`tsc && vite build`), `preview` (`vite preview`)
- **`package.json` Dependencies:** `devDependencies` only — `typescript: ^5.4.5` (resolved `5.9.3`), `vite: ^5.2.11` (resolved `5.4.21`). Zero runtime dependencies.
- **Existing QA Script:** `src/qa-test.ts` (`116` automated content, routing, and validation checks).
- **Existing Build Output (`dist/`):** `index.html` (`1,464` B), `index-3S_-BzH8.css` (`29,251` B), `index-D5u4DunD.js` (`285,655` B), plus `public/assets/*` (including `scifinity-logo.png` `20,738,057` B protected by `DEC-003`).

### B. Browser Environment
- **Google Chrome:** `v158.0.8127.108` (supports DevTools Lighthouse/Performance/Network/Accessibility Tree and headless `--remote-debugging-port` against `http://localhost:4173`).
- **Microsoft Edge:** `v158.0.4370.61`.
- **Built-in Agent Browser (`webview_browser`):** Can inspect live rendered DOM, bounding boxes, ARIA attributes, keyboard focus, network status, and console errors against `vite preview`; **limitations:** `page.evaluate()` and `page.route()` are disabled, and it requires an open Hub window.
- **Playwright / Puppeteer (`node_modules`):** Not installed.

---

## 3. Tool Feasibility Matrix (Accessibility & Performance)

| Tool | Installed | Version | Can run here? | Useful output | Limitation |
|---|---|---|---|---|---|
| **Lighthouse (CLI)** | **No** (`Not available`) | Not available | Only if authorized via `npx`/install or manual Chrome DevTools | JSON/HTML Accessibility, Performance, SEO, Best Practices scores & CWV lab metrics | Not installed in `node_modules` or global npm |
| **Chrome DevTools Lighthouse** | **Yes** (via Chrome) | Chrome `v158.0.8127.108` | Manual / CDP-driven against `vite preview` | Full lab Lighthouse report, Performance trace, Network waterfall, Accessibility Tree | Manual UI or requires CDP script + authorization if external package used |
| **axe-core** | **No** (`Not available`) | Not available | Only if authorized (`npm` / temporary `npx` or local runner) | Machine-readable WCAG 2.x rule violations (contrast, ARIA, labels, landmarks) | Not installed; cannot run without owner-authorized package/script |
| **axe DevTools** | **No** (`Not available`) | Not available | No | Browser extension audit | Not installed / extension presence unverified |
| **pa11y** | **No** (`Not available`) | Not available | Only if authorized via `npx`/install | Automated HTML_CodeSniffer / axe WCAG report | Not installed |
| **Chrome / Chromium** | **Yes** (Chrome + Edge) | Chrome `158.0.8127.108`, Edge `158.0.4370.61` | Yes (full path; not on `PATH`) | Headless rendering, DevTools Performance/Network/A11y Tree | Requires CDP driver or manual DevTools for automated traces |
| **Browser automation (`webview_browser`)** | **Yes** (built-in) | Agent host built-in | Yes (when Hub window open) | DOM/ARIA checks, keyboard Tab/Escape, overflow, screenshots, HTTP status, console errors | `page.evaluate()` and `page.route()` disabled; cannot inject `axe-core` or compute CSS contrast directly |
| **Screen reader** | **Windows Narrator only** (NVDA/JAWS: No) | Narrator `10.0.26100.10075` | Manual human desktop session only | Real speech/focus announcement verification | Cannot be automated headlessly; NVDA/JAWS not installed |
| **Web Vitals measurement** | **No CLI/lib** (`web-vitals` not installed) | Not available | Manual via Chrome DevTools Performance or temporary CDP/Lighthouse | Lab LCP, CLS, FCP, TBT, INP | Local lab data only; **no CrUX/RUM field data exists** |

---

## 4. Screen-Reader Availability & Testing Distinction

- **NVDA / JAWS / VoiceOver:** Not available (`NVDA` absent from `Program Files`; `VoiceOver` is macOS-only).
- **Windows Narrator:** Present (`C:\WINDOWS\System32\Narrator.exe`), usable only by a human operator in an interactive desktop session.
- **Strict Classification:**
  1. **Automated accessibility checks (`axe-core` / `pa11y` / Lighthouse):** Catch programmatic WCAG patterns (~30–50% of issues); currently unavailable without install/execution authorization.
  2. **Keyboard interaction testing (`Tab` / `Enter` / `Space` / `Escape`):** Available now via `webview_browser` or Chrome.
  3. **Accessibility-tree inspection:** Available manually in Chrome DevTools Accessibility pane.
  4. **Actual screen-reader testing:** Requires human operation with Windows Narrator (or owner-installed NVDA); cannot be claimed from ARIA/DOM checks alone.

---

## 5. Review of Previous Audit Limitations (Reconciled)

1. **Potentially Resolved (Pending Automated Scanner Confirmation):**
   - `A11Y-001`–`A11Y-004` (Phase 5D-1), `lang="bn"` on toggle & `#charCount` `aria-describedby` + mocked `#resetFormBtn` (Stage 5E-1), `A11Y-005` & `A11Y-006` (Stage 5E-2), `/programs/admission-test` / `/programs/final-sprint` / `/legal` routing (Stage 5E-3), and `UXA-009A` / `UXA-009B` (Phase 5C-2).
2. **Still Unverified:** Automated `axe-core` contrast/WCAG rule scan across all routes, lab Lighthouse scores, Core Web Vitals (LCP/CLS/INP/FCP/TBT) traces, and actual screen-reader speech announcements.
3. **Owner-Gated (Must NOT Be Changed During Audit):** `DEC-001`–`DEC-007` (including `20.74 MB` `scifinity-logo.png` under `DEC-003`), `ISS-003` (live GAS `POST`), `ISS-006` (`sitemap.xml` / `robots.txt` domain), and `[INSERT DATE]` / `COMING_SOON` / `[PLANNED]` markers.

---

## 6. Recommended Toolchain (Three-Tier Strategy)

- **Tier 1 — Available Now (Zero Installs / Zero Config Changes):**
  - `npm run build` + `qa-test.ts` (`116/116`), `dist/` bundle/asset size audit, and `webview_browser` DOM/ARIA/keyboard/responsive/network checks.
  - *Limitation:* Cannot inject `axe-core` or capture Chrome DevTools Performance traces/CWV.
- **Tier 2 — Requires Owner Authorization:**
  - Temporarily execute `lighthouse` and `axe-core` (e.g., via `npx` or temporary scratch runner outside `package.json` using the already-installed Chrome `v158.0.8127.108`) against `vite preview` (`http://localhost:4173`), **without** modifying `package.json`, `package-lock.json`, or `src/`.
  - *Value:* Produces machine-readable JSON/HTML WCAG & Lighthouse lab Performance/CWV reports across all routes.
- **Tier 3 — Manual Testing:**
  - Human operator running Windows Narrator (`Narrator.exe`) or NVDA + Chrome DevTools Accessibility Tree / Performance panel on representative desktop & mobile viewports.

---

## 7. Proposed Stage 5E-4 Audit Plan (Pending Authorization)

- **Routes Covered (`19` canonical/active + `1` redirect = `20` URLs):**
  - Existing `17`: `/`, `/why-scifinity`, `/system`, `/programs`, `/programs/ssc`, `/programs/hsc`, `/programs/admission`, `/founder`, `/success`, `/golden-seat`, `/vault`, `/collaboration`, `/connect`, `/locations`, `/admission`, `/privacy`, `/terms`
  - Stage 5E-3 routes: `/programs/admission-test` (redirect), `/programs/final-sprint`, `/legal`
- **Viewports:** Desktop (`1440×900`, `1280×800`) and Mobile (`390×844`, `360×800`), plus `768×1024` for responsive checks.
- **Accessibility Checks:** Automated `axe-core` / Lighthouse WCAG scan (if Tier 2 authorized), keyboard `Tab`/`Escape`/`Enter`/`Space`, form errors & `#charCount`, heading hierarchy & landmarks, `lang` attributes (EN & BN), contrast, touch targets (`>= 44×44` px non-header), `prefers-reduced-motion`, and manual Narrator checklist (Tier 3).
- **Performance Checks (Local Lab Only — No Field CrUX/RUM Claims):** Lighthouse lab Performance score, LCP, CLS, FCP, TBT, INP (if measurable via interaction trace), request count, JS/CSS transfer sizes, and image payloads (noting `scifinity-logo.png` remains protected by `DEC-003`).

---

## 8. Required Owner Decisions / Permissions

1. **Authorize Tier 2 Execution:** Approve running `lighthouse` and `@axe-core/cli` (or `axe-core` via Node+CDP against local Chrome `v158.0.8127.108`) via temporary `npx`/scratch execution **without** modifying `package.json` or `package-lock.json`.
2. **Manual Screen-Reader Sign-off (Tier 3):** Confirm whether an owner/operator will run Windows Narrator (or install NVDA externally) for speech verification, or accept documenting screen-reader testing as a retained manual limitation.

---

## 9. Scope-Integrity Confirmation

- Confirmed via `git status --short`: zero production source files, `package.json`, lockfiles, CSS, assets, configuration, or Git history were modified, and zero packages/tools were installed. Only `PROJECT_AUDIT/37_PHASE_5E_4_TOOLING_ASSESSMENT.md` was created.
