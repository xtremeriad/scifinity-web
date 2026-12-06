# 04 — Wave 3 Implementation Plan

**Date:** 2026-12-06  
**Mode:** READ-ONLY Planning (Implementation NOT started)  
**Scope:** `/founder`, `/why-scifinity`, `/golden-seat`, `/success`

---

## 1. Expected Files to Create / Modify (Upon Owner Authorization)

| File | Action | Purpose |
| :--- | :--- | :--- |
| `src/styles/wave3.css` | Create | Dedicated scoped Wave 3 editorial styles (`.proto-founder`, `.proto-why`, `.proto-golden-seat`, `.proto-success`) |
| `src/styles/main.css` | Modify (`+1/-0`) | Import `./wave3.css` |
| `src/pages/FounderPage.ts` | Modify | Editorial Leadership Dossier layout |
| `src/pages/WhyScifinityPage.ts` | Modify | Sticky-Rail Editorial Essay & Anti-Vision layout |
| `src/pages/GoldenSeatPage.ts` | Modify | Gold Fellowship Charter layout |
| `src/pages/SuccessPage.ts` | Modify | Evidence Charter preserving `COMING_SOON` / `[PLACEHOLDER]` honesty |
| `src/router/index.ts` | Optional Modify | Only if `/why-scifinity` adds an `IntersectionObserver` chapter tracker with `onMount` cleanup (see Decision `W3-D2`) |

**Files strictly untouched:** `src/content/**`, `src/styles/editorial.css`, `src/styles/wave2.css`, `public/assets/**`, `src/components/functional/AdmissionForm.ts`, `src/components/global/StatusBadge.ts`, legal routes, Wave 4 routes (`/vault`, `/collaboration`).

---

## 2. Sequenced Route-Level Tasks

### Task 1 — Wave 3 Stylesheet (`src/styles/wave3.css` + `src/styles/main.css`)
- Author scoped layout primitives (`.proto-w3-hero`, `.proto-w3-prose`, `.proto-w3-ledger`, `.proto-w3-matrix`, `.proto-w3-charter`) and route-specific rules for `.proto-founder`, `.proto-why`, `.proto-golden-seat`, and `.proto-success`.
- Include `:focus-visible` and `@media (prefers-reduced-motion: reduce)` rules.

### Task 2 — `/founder` (`src/pages/FounderPage.ts`)
- Dependency: Task 1.
- Refactor into editorial 2-column hero (`4:5` portrait frame for `portraitImagePath`, clean credentials + `signatureImagePath`), centered `720 px` Approved Statement blockquote, `680 px` (`--measure-prose`) Origin Story column, dark `section-dark` Mentorship Statement quote list, `4`-column Subject ledger, `3`-column Credibility strip, and `section-dark` CTA.

### Task 3 — `/why-scifinity` (`src/pages/WhyScifinityPage.ts`)
- Dependency: Task 1 (and `src/router/index.ts` only if `W3-D2` approves `IntersectionObserver` tracker).
- Refactor `24` cards into `680 px` Beginning narrative with signature, `2×2` hairline Systemic Challenges grid, sticky left-rail `5`-item Beliefs ledger, `2`-column Intended Qualities split, high-contrast dark Anti-Vision refusal ledger, `2`-column Partnership/Reach split, and editorial CTA.

### Task 4 — `/golden-seat` (`src/pages/GoldenSeatPage.ts`)
- Dependency: Task 1.
- Refactor `10` cards into warm gold editorial hero (`Apply for the Golden Seat →` + `Nominate a Peer`), `2×2` hairline gold Eligibility ledger, `2`-column Pathway Diptych (`01` Direct vs `02` Peer Nomination), `3`-column Schedule/Evaluation/Coverage strip, Gold Continuation Charter (`80%` 3-month criteria), and dark CTA.

### Task 5 — `/success` (`src/pages/SuccessPage.ts`)
- Dependency: Task 1 (`StatusBadge.ts` preserved).
- Refactor `15` cards into editorial hero, `3×2` hairline Six Dimensions of Mastery matrix, `5`-step Evidence Framework ledger, Institutional Integrity Charter preserving `renderStatusBadge(c.verificationNotice.status)` (`[PLACEHOLDER]`) and `COMING_SOON` honesty, `3`-column Guardian Perspective strip, and dark CTA.

---

## 3. Verification Requirements (Post-Implementation)

1. `npx tsc --noEmit` (`0` errors).
2. `npm run build` (clean production bundle).
3. `npx tsx src/qa-test.ts` (all `135` assertions passing).
4. Browser verification at `1440×900` and `390×844` for `/founder`, `/why-scifinity`, `/golden-seat`, `/success` (`HTTP 200`, `0` console/page errors, `0 px` horizontal overflow, sequential full-page screenshot captures).
5. Regression checks at `1440×900` on Phase 3 (`/`, `/system`, `/programs/hsc`), Wave 1 (`/admission`, `/programs*`), and Wave 2 (`/connect`, `/locations`).
6. SHA-256 verification of all `5` protected assets.
7. Explicit disclosure of any unverified items (e.g., live admission POST, runtime `prefers-reduced-motion: reduce` emulation).
