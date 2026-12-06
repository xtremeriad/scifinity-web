# 03 — Wave 3 Shared Components & Dependencies

**Date:** 2026-12-06  
**Mode:** READ-ONLY Planning  

---

## 1. Dependency Matrix for Wave 3 Routes

| Dependency | Used By | Current Role | Wave 3 Action |
| :--- | :--- | :--- | :--- |
| `src/styles/main.css` | All routes | Master CSS entry point | Add `@import './wave3.css';` only after Wave 3 CSS is authored. |
| `src/styles/tokens.css` | All routes | Brand palette (`--color-navy`, `--color-teal`, `--color-gold-*`, `--color-ink`, `--color-border`) | Read-only; reuse existing tokens without modification. |
| `src/styles/editorial.css` | Phase 3 & Wave 1 | Houses `.proto-section`, `--measure-prose`, `.section-dark`, Phase 3/Wave 1 rules | **Do not modify** Phase 3 or Wave 1 styles unnecessarily; keep Wave 3 rules isolated in `src/styles/wave3.css`. |
| `src/styles/wave2.css` | Wave 2 (`/connect`, `/locations`) | Houses `.proto-connect`, `.proto-locations` | **Do not modify.** |
| `src/content/placeholders.ts` | `/founder`, `/why-scifinity`, `/golden-seat`, `/success` | Single source of truth for founder portrait/signature paths, Golden Seat continuation rules, and `evidence.status: 'COMING_SOON'` | Read-only. Preserve exact values. |
| `src/content/en/*.ts` | Wave 3 routes | `founder.ts`, `why-scifinity.ts`, `golden-seat.ts`, `success.ts` | **Read-only.** Zero copy edits, paraphrasing, or translations. |
| `src/components/global/StatusBadge.ts` | `/success` | Renders `[PLACEHOLDER]` for `verificationNotice.status` | Read-only; keep `renderStatusBadge(c.verificationNotice.status)` intact on `/success`. |
| `src/router/index.ts` | All routes | Client-side routing + `onMount` lifecycle cleanup | Keep routing intact; only add `onMount` cleanup if `/why-scifinity` uses an optional `IntersectionObserver` chapter tracker. |

---

## 2. Protected & Referenced Assets

| Asset Path | Route(s) | Protection / Status |
| :--- | :--- | :--- |
| `public/assets/founder.jpg` | Master protected asset | **Protected SHA-256** (`717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978`) |
| `public/assets/founder.png` | Master protected asset | **Protected SHA-256** (`717D1A3BB6F7133EF1A7409032820FECCDB65A7BB70D7AF93DEFC2D66D4F5978`) |
| `public/assets/scifinity-logo.png` | Global | **Protected SHA-256** (`BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7`) |
| `public/assets/scifinity-logo-web.webp` | Global | **Protected SHA-256** (`03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310`) |
| `public/assets/scifinity-logo-dark-web.webp` | Global | **Protected SHA-256** (`82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE`) |
| `public/assets/founder-web.jpg` | `/founder` | Active web portrait (`90,948` bytes). Preserve unless owner supplies a new authentic photograph (Decision `W3-D1`). |
| `public/assets/founder-signature-transparent-candidate-v2.png` | `/founder`, `/why-scifinity` | Active transparent signature (`104,131` bytes). Preserve verbatim. |

---

## 3. Automated QA Coupling (`src/qa-test.ts`)

Wave 3 implementations **must** preserve every `qa-test.ts` assertion:
- **Founder:** `SITE_CONFIG.foundedYear === 2014`, `FOUNDER_CONTENT.hero.name === 'RASHED-UZ-ZAMAN NOOR'`, `SITE_CONFIG.founder.degreeEn.includes('Islamic University of Technology (IUT)')`, `FOUNDER_CONTENT.approvedStatement.quote.includes('discipline, integrity, and dedication to remain there')`.
- **Success:** `SUCCESS_CONTENT.verificationNotice.status === 'PLACEHOLDER'` / `SCIFINITY_OWNER_DATA.evidence.status === 'COMING_SOON'`.
- **Navigation & Links:** `/admission?type=golden-seat`, `/admission?type=nomination`, `/admission`, `/system`, `/programs` (`data-route` preserved).
