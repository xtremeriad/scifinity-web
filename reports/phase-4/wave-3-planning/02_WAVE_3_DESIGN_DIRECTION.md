# 02 — Wave 3 Design Direction

**Date:** 2026-12-06  
**Mode:** READ-ONLY Planning  
**Governing Standard:** Phase 3 Master Visual Identity, Typography & Layout System, Wave 1 & Wave 2 Editorial Patterns

---

## 1. Unified Editorial Architecture

All four Wave 3 routes establish **institutional credibility, philosophy, and scholarship integrity**. Rather than presenting long stacks of boxed cards and colored pill badges, Wave 3 will apply the same disciplined editorial grammar proven in Phase 3 (`/`, `/system`, `/programs/hsc`), Wave 1 (`/admission`, `/programs*`), and Wave 2 (`/connect`, `/locations`):

- **Scoped Root Wrappers (`src/styles/wave3.css`):**
  - `/founder` → `<main id="main-content" class="proto-founder">`
  - `/why-scifinity` → `<main id="main-content" class="proto-why">`
  - `/golden-seat` → `<main id="main-content" class="proto-golden-seat">`
  - `/success` → `<main id="main-content" class="proto-success">`
- **Typography & Measure:**
  - Enforce `--measure-prose: 680px` on long-form narrative prose (fixing `/founder`'s `832 px` line length).
  - Replace repeated `badge-*` pills with clean uppercase `.text-label` kickers and `.tabular-nums` indices (`01`, `02`, `03`…).
- **Surface Alternation:**
  - Alternate crisp white (`#FFFFFF`), warm paper (`#FAFBFD`), and obsidian dark (`section-dark`) bands separated by `1px solid var(--color-border)` hairlines instead of heavy drop-shadow boxes.
  - Reserve **Achievement Gold** (`--color-gold-subtle` `#FEF9E8`, `--color-gold-border` `#F6D88B`, `--color-gold-dark` `#975A16`) exclusively for `/golden-seat` alongside accessible dark ink (`#172033`).

---

## 2. Route-by-Route Editorial Direction

### `/founder` — Editorial Leadership Dossier
- **Hero:** 2-column asymmetric split with authentic `4:5` portrait frame (clean border, zero blurred purple/blue halo) + credentials, `2014` mentoring span, and transparent founder signature (`founder-signature-transparent-candidate-v2.png`).
- **Approved Statement:** Full-width centered editorial blockquote (`max-width: 720px`) with top/bottom hairlines and founder signature.
- **Origin Story:** `680 px` constrained narrative column with left hairline accent (`border-left: 2px solid var(--color-navy)`).
- **Mentorship Statement:** High-contrast dark band (`section-dark`) with clean typographic quote list (replacing 3 glass cards).
- **Subjects & Credibility:** 4-column hairline subject strip (`General Mathematics`, `Higher Mathematics`, `Physics`, `Chemistry`) + 3-column credibility ledger.

### `/why-scifinity` — Sticky-Rail Philosophical Essay
- **Hero:** Clean editorial hero (`ORIGIN & PURPOSE`).
- **The Beginning (2014):** `680 px` narrative block with founder signature footer.
- **Systemic Challenges & Core Beliefs:** 2×2 hairline diagnostic grid + sticky left-rail `5`-item belief ledger (optional `IntersectionObserver` chapter highlight matching `/system`).
- **Target Student & Anti-Vision:** Asymmetric 2-column qualities list + high-contrast dark band (`WHAT WE REFUSE TO BECOME`) with 4 crisp refusal statements.
- **Partnership & National Reach:** Clean 2-column hairline split + editorial CTA.

### `/golden-seat` — Gold Fellowship Charter
- **Hero:** Warm gold radial wash (`#FFFDF8` → `#FEF9E8`) with accessible dark headline and dual CTAs (`Apply for the Golden Seat →` and `Nominate a Peer`).
- **Eligibility & Mindset:** 2×2 hairline gold-accented criteria ledger (`01`–`04`).
- **Two Pathways:** Side-by-side `01 Direct Student Application` vs. `02 Batch Peer Nomination` diptych preserving `/admission?type=golden-seat` and `/admission?type=nomination`.
- **Schedule, Evaluation & Coverage:** 3-column hairline strip (`Application Windows`, `Founder Evaluation`, `Coverage Scope`).
- **Continuation Charter:** Crisp gold-bordered policy ledger detailing the 80% 3-month examination rule and conduct standards.

### `/success` — SCIFINITY Evidence Charter
- **Hero:** Clean editorial hero (`Success Is More Than a Number.`).
- **Six Dimensions of Mastery:** Unified `3×2` hairline matrix (`01`–`06`), eliminating 6 separate colored badge cards.
- **Evidence Framework:** 5-step horizontal/vertical documentation ledger (`01` Starting Point → `05` The Outcome).
- **Institutional Integrity Charter:** Clean bordered callout preserving `renderStatusBadge(c.verificationNotice.status)` (`[PLACEHOLDER]`), `SCIFINITY_OWNER_DATA.evidence.status = 'COMING_SOON'`, and zero-fabrication policy, with an honest placeholder notice for future verified case studies.
- **Guardian Perspective:** 3-column hairline observation strip + dark CTA.

---

## 3. Accessibility & Motion Rules
- Every `.proto-*` scope includes `:focus-visible` (`2px solid var(--color-teal)`) and `@media (prefers-reduced-motion: reduce)` transitions/animations disabled.
- Zero horizontal overflow at `1440×900` and `390×844`.
