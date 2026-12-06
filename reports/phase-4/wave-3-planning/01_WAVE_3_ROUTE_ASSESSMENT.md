# 01 — Wave 3 Route Assessment

**Date:** 2026-12-06  
**Mode:** READ-ONLY Planning (No source, CSS, asset, config, or Git modifications)  
**Scope:** `/founder`, `/why-scifinity`, `/golden-seat`, `/success`

---

## 1. `/founder` — `src/pages/FounderPage.ts`

### Current Structure & Content Sections
- **Content Source:** `FOUNDER_CONTENT` (`src/content/en/founder.ts`) + `SCIFINITY_OWNER_DATA.founder` (`src/content/placeholders.ts`).
- **Approved Bengali Coverage:** Partial — `BANGLA_CONTENT` (`src/content/bn/index.ts`) contains `meetFounderCta` and `founderQuote`, but `FounderPage.ts` has no `isBn` switching logic (EN-only route, deferred per Phase 3/4 D1).
- **Sections (7):**
  1. Hero with portrait (`/assets/founder-web.jpg`, `4:5` `320×400`), eyebrow (`LEADERSHIP & PEDAGOGY`), name (`RASHED-UZ-ZAMAN NOOR`), headline (`Founder & Mentor`), credentials (`BSc in Electrical and Electronic Engineering (EEE), Islamic University of Technology (IUT)`), mentoring span (`Connected to student mentorship since 2014 (approx. 12 years)`), and signature (`/assets/founder-signature-transparent-candidate-v2.png`).
  2. Approved Statement Block (`APPROVED FOUNDER STATEMENT` quote + signature).
  3. Origin Story (`HOW IT BEGAN` — `The Landlord’s Son and the Question That Started SCIFINITY`, 4 paragraphs).
  4. Philosophy Statement (`MENTORSHIP STATEMENT` — `An Engineering Approach to Human Learning`, 3 dark-card quote blocks).
  5. Subjects Personally Mentored (`General Mathematics`, `Higher Mathematics`, `Physics`, `Chemistry`).
  6. Credibility Standards (`Academic Rigor`, `12 Years of Mentorship`, `Evidence-Based Progress`).
  7. CTA (`Experience the SCIFINITY Teaching Method` → `/system`, `/programs`).

### Measured Metrics & Issues (Phase 4.0 + Code Audit)
- **Metrics:** `4,740.63 px` height (`1440×900`), `7,497.69 px` (`390×844`), `14` cards, `5` badges.
- **Typography & Layout Issues:**
  - Origin story prose container (`.container-prose`) stretches to `832 px`, exceeding the `--measure-prose` (`680 px`) editorial reading measure.
  - Heavy card stacking (`card-elevated`, blurred glow behind portrait, 3 dark glass cards, 4 centered subject cards, 3 left-bordered credibility cards, and a boxed CTA card).
  - Portrait uses passport-style blue-backdrop `/assets/founder-web.jpg` while `founder.jpg` / `founder.png` remain protected master assets.

### Interactions, Restrictions & Redesign Direction
- **Interactions:** Static route with `/system` and `/programs` CTA links (`data-route`).
- **Restrictions:** Preserve approved identity, biography, and factual claims; do not invent credentials or experience; preserve approved founder portrait/signature assets and never replace portrait with AI-generated imagery.
- **Editorial Direction:** Two-column editorial hero with clean `4:5` portrait frame (`founder-web.jpg` or owner-approved replacement), `680 px` prose measure, hairline `2014–Present` origin & philosophy ledger, `4`-column hairline subject matrix, `3`-column credibility ledger, and clean `section-dark` CTA.

---

## 2. `/why-scifinity` — `src/pages/WhyScifinityPage.ts`

### Current Structure & Content Sections
- **Content Source:** `WHY_SCIFINITY_CONTENT` (`src/content/en/why-scifinity.ts`) + `SCIFINITY_OWNER_DATA.founder.signatureImagePath`.
- **Approved Bengali Coverage:** None dedicated (`FounderPage`/`WhyScifinity` share `translationNotice` concept; no `isBn` logic in `WhyScifinityPage.ts`).
- **Sections (9):**
  1. Hero (`ORIGIN & PURPOSE` — `Why Does SCIFINITY Exist?`).
  2. The Beginning (`THE BEGINNING (2014)` — 4 paragraphs + founder signature).
  3. The Problem (`SYSTEMIC CHALLENGES` — 4 diagnostic cards).
  4. What We Believe (`OUR CORE BELIEFS` — 5 belief cards with colored badges).
  5. The Student We Develop (`INTENDED QUALITIES` — 7 checkmark list cards).
  6. What SCIFINITY Is Not (`WHAT WE REFUSE TO BECOME` — 4 dark red-bordered refusal cards).
  7. Parent Expectations & National Reach (`PARENT PARTNERSHIP` & `VISION & REACH` — 2 elevated cards).
  8. Transition CTA (`Explore the Mechanics of Our Teaching System` → `/system`, `/programs`).

### Measured Metrics & Issues (Phase 4.0 + Code Audit)
- **Metrics:** `5,500.93 px` height (`1440×900`), `9,088.24 px` (`390×844`), `24` cards, `6` badges.
- **Typography & Layout Issues:**
  - Card saturation (`24` cards) fragments a cohesive philosophical essay into disconnected tiles.
  - Inline `<p class="text-lead">` hardcodes `"We believe that education must cultivate independent thinkers..."` alongside `c.targetStudent`.

### Interactions, Restrictions & Redesign Direction
- **Interactions:** Static route; candidate for sticky left-rail `IntersectionObserver` chapter indicator (matching `/system`, with `onMount` cleanup) or clean sticky editorial rail without mandatory JS.
- **Restrictions:** Preserve approved philosophy, educational principles, and factual claims verbatim; do not invent statistics, outcomes, or testimonials.
- **Editorial Direction:** Sticky left-rail editorial essay (`680 px` prose measure), hairline `2×2` diagnostic grid, `5`-row belief ledger, clean `7`-item intended-qualities list, high-contrast obsidian anti-vision ledger, and `2`-column partnership/reach split.

---

## 3. `/golden-seat` — `src/pages/GoldenSeatPage.ts`

### Current Structure & Content Sections
- **Content Source:** `GOLDEN_SEAT_CONTENT` (`src/content/en/golden-seat.ts`) + `SCIFINITY_OWNER_DATA.goldenSeat`.
- **Approved Bengali Coverage:** `BANGLA_CONTENT` has `exploreGoldenSeatCta` (`গোল্ডেন সিট জানুন`); `GoldenSeatPage.ts` is EN-only (no `isBn` logic).
- **Sections (6):**
  1. Hero (`COMMUNITY & ACCESS INITIATIVE` — `The Golden Seat — An Opportunity to Learn.`, CTAs to `/admission?type=golden-seat` and `/admission?type=nomination`).
  2. Eligibility & Mindset (`The Right Mindset Matters Most` — 4 gold cards: `Genuine Financial Need`, `Uncompromising Ambition`, `Academic Discipline`, `Readiness for Struggle`).
  3. Two Pathways to Apply (`Direct Student Application` & `Batch Peer Nomination`).
  4. Application Schedule & Evaluation (`Application Windows`, `Founder Evaluation`, `Coverage Scope` — 100% tuition coverage, one seat per batch).
  5. Accountability & Approved Continuation Criteria (`80%` marks in first exam held 3 months after receiving seat, conduct/discipline).
  6. Dark CTA (`Apply for Golden Seat` → `/admission?type=golden-seat`, `/system`).

### Measured Metrics & Issues (Phase 4.0 + Code Audit)
- **Metrics:** `3,949.96 px` height (`1440×900`), `6,632.75 px` (`390×844`), `10` cards, `3` badges.
- **Typography & Layout Issues:**
  - Uses `#7A2E0E` / `#D97706` inline colors inside a warm gold card (`Approved Policy` tag + repeated card chrome).
  - `10` cards make a dignified fellowship policy feel fragmented.

### Interactions, Restrictions & Redesign Direction
- **Interactions:** Routing links `/admission?type=golden-seat`, `/admission?type=nomination`, `/system`.
- **Restrictions:** Preserve one-scholarship-per-batch principle, 100% tuition coverage scope, selection/evaluation process, and 80% 3-month continuation policy; do not invent deadlines, award amounts, or extra eligibility rules.
- **Editorial Direction:** Dignified Gold Fellowship Charter (`--color-gold-subtle` + `--color-ink` / `--color-gold-dark` accessible contrast), 4-cell eligibility ledger, 2-column Pathway Diptych (`01` Direct vs `02` Peer Nomination), 3-column schedule/evaluation/coverage strip, and crisp continuation charter.

---

## 4. `/success` — `src/pages/SuccessPage.ts`

### Current Structure & Content Sections
- **Content Source:** `SUCCESS_CONTENT` (`src/content/en/success.ts`) + `SCIFINITY_OWNER_DATA.evidence`.
- **Approved Bengali Coverage:** None; EN-only.
- **Sections (6):**
  1. Hero (`EVIDENCE & OUTCOMES` — `Success Is More Than a Number.`).
  2. Six Dimensions of Real Student Mastery (`Conceptual Understanding` through `Long-Term Independence`).
  3. Evidence Framework (`How We Document Student Transformation` — 5 steps `01`–`05`).
  4. Verified Stories Notice & Integrity Policy (`Strict Evidence Verification in Progress` + `renderStatusBadge(c.verificationNotice.status)` which renders `[PLACEHOLDER]`, paired with `SCIFINITY_OWNER_DATA.evidence.status === 'COMING_SOON'`).
  5. Guardian Perspective (`Reduced Exam Anxiety`, `Enthusiastic Explanation`, `Ownership of Work`).
  6. Dark CTA (`Apply for Admission`, `Explore Programs`).

### Measured Metrics & Issues (Phase 4.0 + Code Audit)
- **Metrics:** `3,923.55 px` height (`1440×900`), `7,201.55 px` (`390×844`), `15` cards, `12` badges.
- **Typography & Layout Issues:**
  - `15` cards and `12` colored badges (`Dimension 01–06`, `Step 01–05`, `[PLACEHOLDER]`) create heavy visual noise around an honest `COMING_SOON` evidence page.

### Interactions, Restrictions & Redesign Direction
- **Interactions:** Static route with `/admission` and `/programs` CTA links.
- **Restrictions:** Never fabricate student testimonials, results, scores, photographs, or stories; preserve `StatusBadge.ts` / `verificationNotice.status = 'PLACEHOLDER'` and `SCIFINITY_OWNER_DATA.evidence.status = 'COMING_SOON'`; clearly mark evidence gallery/case-study slots as honest placeholders.
- **Editorial Direction:** Concise **SCIFINITY Evidence Charter** (`680 px` editorial prose intro + `3×2` hairline mastery dimensions matrix + `5`-step horizontal/vertical documentation ledger + dignified `COMING_SOON` / `[PLACEHOLDER]` integrity charter + `3`-column guardian perspective strip).
