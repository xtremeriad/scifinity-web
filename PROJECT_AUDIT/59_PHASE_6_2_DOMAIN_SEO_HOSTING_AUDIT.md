# SCIFINITY — Phase 6.2 Domain, SEO & Hosting Readiness Audit

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **STRICT READ-ONLY AUDIT — ZERO FILES MODIFIED**  
**Confirmed Current Production Domain:** `https://scifinity.vercel.app` *(migration to `scifinity.edu.bd` explicitly out of scope)*

---

## 1. Executive Findings

- **Critical Blocker (`SEO-62-001`):** No `vercel.json` (or other hosting rewrite config) exists in the workspace root. On Vercel, direct navigation or browser refresh on any of the `18` nested routes (e.g., `/admission`, `/founder`, `/programs/ssc`) or `/programs/admission-test` will return HTTP `404` unless an SPA rewrite (`/* -> /index.html`) is configured.
- **High-Severity Domain & Sitemap Gaps (`SEO-62-002`, `SEO-62-003`):** `public/robots.txt:4` and `public/sitemap.xml:4-64` hardcode `https://scifinity.edu.bd/` instead of the confirmed `https://scifinity.vercel.app`, and `sitemap.xml` lists only `13` of the `19` canonical routes (missing `/collaboration`, `/connect`, `/programs/final-sprint`, `/privacy`, `/terms`, `/legal`).
- **High-Severity Social & Crawler Metadata Gap (`SEO-62-004`):** `index.html` lacks `og:image`, `og:url`, `twitter:card`, `<link rel="canonical">`, and `<link rel="icon">`. `src/utils/seo.ts` updates `title`, `description`, `og:title`, `og:description`, and `canonical` **client-side only** — social-sharing crawlers that do not execute JavaScript will receive only the static `/` tags from `index.html` on every URL.

---

## 2. Domain & Canonical URL Audit

- **Confirmed Domain:** `https://scifinity.vercel.app` (zero occurrences in `src/`, `index.html`, or `public/`).
- **`scifinity.edu.bd` References Found:** `public/robots.txt:4` (`Sitemap: https://scifinity.edu.bd/sitemap.xml`) and `public/sitemap.xml:4-64` (all `13` `<loc>` entries). Zero references in `src/` or `index.html`.
- **Other Absolute `https://` URLs in `src/` & `index.html`:** Google Fonts (`index.html:18-20`), WhatsApp `wa.me` (`Footer.ts:110`, `CollaborationPage.ts`, `ConnectPage.ts`, `PrivacyPage.ts`, `TermsPage.ts`), Facebook/Instagram (`placeholders.ts:172-173`), and Google Apps Script endpoint (`placeholders.ts:224`).
- **Client-Side Canonical Generation (`src/utils/seo.ts:30-37`):** Dynamically creates/updates `<link rel="canonical">` to `window.location.href.split('?')[0]` (correctly stripping `?cat=`, `?prog=`, `?loc=`, `?type=` query parameters). Because `REDIRECT_MAP['/programs/admission-test']` (`src/router/index.ts:139-141, 201-203`) runs `history.replaceState` before `commitRouteRender()`, `/programs/admission-test` canonicalizes to `/programs/admission`.

---

## 3. Sitemap Coverage Table (`public/sitemap.xml`)

- **Total Canonical Routes (`src/router/index.ts:41-137`):** `19`
- **Total `sitemap.xml` Entries:** `13` (all using `https://scifinity.edu.bd/...`, wrong domain vs `https://scifinity.vercel.app`)
- **Redirect Route `/programs/admission-test`:** Correctly **excluded** from `sitemap.xml`.

| Canonical Route | In `sitemap.xml`? | Domain Match (`scifinity.vercel.app`)? | Status |
| :--- | :---: | :---: | :--- |
| `/` | Yes (`L4`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/why-scifinity` | Yes (`L9`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/system` | Yes (`L14`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/programs` | Yes (`L19`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/programs/ssc` | Yes (`L24`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/programs/hsc` | Yes (`L29`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/programs/admission` | Yes (`L34`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/programs/final-sprint` | **No** | — | **Missing** |
| `/founder` | Yes (`L39`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/success` | Yes (`L44`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/golden-seat` | Yes (`L49`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/vault` | Yes (`L54`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/collaboration` | **No** | — | **Missing** |
| `/connect` | **No** | — | **Missing** |
| `/locations` | Yes (`L59`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/admission` | Yes (`L64`) | No (`scifinity.edu.bd`) | Wrong domain |
| `/privacy` | **No** | — | **Missing** |
| `/terms` | **No** | — | **Missing** |
| `/legal` | **No** | — | **Missing** |

---

## 4. `robots.txt` Audit (`public/robots.txt:1-4`)

- **Syntax (`L1-2`):** `User-agent: *` and `Allow: /` are syntactically valid and do **not** block any public routes or `/assets/*`.
- **Sitemap Line (`L4`):** `Sitemap: https://scifinity.edu.bd/sitemap.xml` points to the unmigrated domain rather than `https://scifinity.vercel.app/sitemap.xml`.

---

## 5. Metadata & Social-Sharing Audit (`index.html` vs. `src/utils/seo.ts`)

| Tag | In Initial `index.html`? | Updated by `seo.ts` (Client JS)? | Assessment |
| :--- | :---: | :---: | :--- |
| `<title>` | Yes (`L7`) | Yes (`L8`) | Static fallback present; per-route title requires JS execution. |
| `<meta name="description">` | Yes (`L8`) | Yes (`L11-17`) | Static fallback present; per-route description requires JS execution. |
| `<meta property="og:title">` | Yes (`L12`) | Yes (`L20-23`) | Non-JS social crawlers see only `/` title on all routes. |
| `<meta property="og:description">` | Yes (`L13`) | Yes (`L25-28`) | Non-JS social crawlers see only `/` description on all routes. |
| `<meta property="og:image">` | **No** | **No** | Missing globally (no preview image on WhatsApp/Facebook/LinkedIn). |
| `<meta property="og:url">` | **No** | **No** | Missing globally. |
| `<meta name="twitter:card">` | **No** | **No** | Missing globally. |
| `<link rel="canonical">` | **No** | Yes (`L31-37`) | Absent in initial HTML; set dynamically after JS boots. |
| `<link rel="icon">` | **No** | **No** | Missing; causes `/favicon.ico` `404` on preview. |

- **Non-JS Crawler Impact:** Crawlers that do not execute JavaScript (e.g., WhatsApp, Facebook, X/Twitter link scrapers) cannot read `seo.ts` updates and will render the static `/` `og:title`/`og:description` without an `og:image` thumbnail.

---

## 6. Vercel Hosting & SPA Routing Audit

- **`vercel.json` / Other Hosting Configs:** Neither `vercel.json` nor `firebase.json` exists in the workspace root.
- **Nested Route Refresh Risk:** Without `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` in `vercel.json` (or platform-side override), direct loads/refreshes of nested routes (e.g., `/founder`, `/admission`, `/programs/final-sprint`) will `404` on Vercel.
- **Vite Output Compatibility:** `npm run build` outputs `dist/index.html`, `dist/robots.txt`, `dist/sitemap.xml`, and `dist/assets/*` (verified `Test-Path dist\robots.txt` & `dist\sitemap.xml` = `True`), which matches Vercel's standard Vite (`dist/`) static output directory.
- **Unverified Production Behavior:** Actual live Vercel project configuration, `Cache-Control` headers on `/assets/*`, and HTTPS/TLS behavior on `https://scifinity.vercel.app` are **UNVERIFIED** locally.

---

## 7. Route & Language Coverage

- **All `19` Canonical Routes:** Every entry in `ROUTE_MAP` (`src/router/index.ts:41-137`) defines a unique `title` and `description`.
- **Redirect (`/programs/admission-test`):** Uses `history.replaceState` before rendering `/programs/admission`, avoiding duplicate canonical URLs.
- **EN / BN Metadata Behavior:** `<html lang="en">` (`index.html:2`, `store.ts:19`), `<title>`, and `<meta>` descriptions remain English in both EN and BN modes. Because `15` inner routes are English-only and Bangla launch is `LATER` (`DEC-005`), keeping English `<html lang="en">` and English metadata avoids mislabeling English content as Bangla.

---

## 8. Risk Register & Recommended Remediation Sequence

| Finding ID | Severity | File & Line | Observed Behavior & Impact | Recommended Correction |
| :--- | :---: | :--- | :--- | :--- |
| **`SEO-62-001`** | **CRITICAL** | Root (`vercel.json` missing) | No SPA rewrite rule; nested route direct loads/refreshes will `404` on Vercel. | Create `vercel.json` with `/(.*) -> /index.html` rewrite (excluding `/assets/*` or standard Vercel filesystem-first handling). |
| **`SEO-62-002`** | **HIGH** | `public/robots.txt:4`, `public/sitemap.xml:4-64` | Hardcodes `https://scifinity.edu.bd/` instead of `https://scifinity.vercel.app`. | Update all `robots.txt` & `sitemap.xml` URLs to `https://scifinity.vercel.app`. |
| **`SEO-62-003`** | **HIGH** | `public/sitemap.xml:1-68` | Missing `6` canonical routes (`/collaboration`, `/connect`, `/programs/final-sprint`, `/privacy`, `/terms`, `/legal`). | Add all `6` missing canonical routes (total `19`; keep `/programs/admission-test` excluded). |
| **`SEO-62-004`** | **HIGH** | `index.html:1-28`, `src/utils/seo.ts` | Missing `og:image`, `og:url`, `twitter:card`, `<link rel="icon">`, initial `canonical`; non-JS crawlers see only `/` OG tags. | Add `<link rel="icon">`, `og:image` (using existing `/assets/scifinity-logo-web.webp` or approved PNG), `og:url`, `twitter:card` in `index.html` + `og:url` update in `seo.ts`. |
| **`SEO-62-005`** | **MEDIUM** | `src/utils/seo.ts:31-37` | No initial `<link rel="canonical">` in `index.html` and no trailing-slash normalization. | Add base canonical in `index.html` and normalize trailing slashes in `seo.ts`. |
| **`SEO-62-006`** | **LOW** | `src/router/index.ts:3`, `src/qa-test.ts:25-41` | Comment says `"13 canonical routes"`; `qa-test.ts` `CANONICAL_ROUTES` lists `15`. | Optional documentation/test alignment. |
| **`SEO-62-007`** | **UNVERIFIED** | Live `https://scifinity.vercel.app` | Live Vercel project settings, headers, and external crawler fetches not tested locally. | Verify on Vercel preview/production after Package 6.2 implementation. |

**Recommended Sequence:** Implement **`SEO-62-001`–`SEO-62-005`** together as **Package 6.2**, then verify on a Vercel staging preview (`Package 6.3`).
