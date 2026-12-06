# 08 — Bengali Translation Inventory
**Governance Rule (Decision D1):** Full Bengali parity is **deferred**. Do **not** auto-translate English copy, invent Bangla strings, or alter existing language-toggle mechanics. Prototypes use **only** approved strings already present in `src/content/bn/index.ts`, `src/content/site-config.ts`, and `src/pages/CollaborationPage.ts`.

---

## 1. Current Verified Coverage Audit

| Layer / File | `store.language === 'bn'` Support | Approved Existing Bangla Strings | Untranslated / Missing Scope |
| :--- | :---: | :--- | :--- |
| **Global Shell** (`Header.ts`, `Footer.ts`, `MobileNav.ts`, `site-config.ts`) | **Yes (Partial/High)** | Nav labels (`NAVIGATION_ITEMS`), `Apply Now`, tagline, footer headings/links, Adyanta notice. | Location day-of-week schedule labels & legal notice copy. |
| **Dictionary** (`src/content/bn/index.ts`) | **Source File** | `global` (`12` keys: CTAs, tagline, Adyanta notice, placeholder tags) + `home` (`6` keys: `heroHeadline`, `heroSupporting`, `fundamentalQuestion`, `learningSystemHeadline`, `bridgeHeadline`, `founderQuote`). | Missing all remaining `home.ts` sections and all `10` other `src/content/en/*.ts` dictionaries. |
| **`/` (`HomePage.ts`)** | **Partial** | Hero eyebrow/headline/subcopy/CTAs, Core Question headline, 9-Step headline, Bridge headline, `প্রতিষ্ঠাতা ও মেন্টর` title, and section CTA buttons. | **Missing:** Hero 5-stat strip, Core Question body, 4 Real Learning cards, all 9 step card titles/descriptions, Bridge 3 step cards + note, all 4 Program cards, Founder quote body (note: `bn.home.founderQuote` exists in `bn/index.ts` but isn't wired in `HomePage.ts`), 8 Development Path cards, Verified Evidence card, Golden Seat body, Vault cards, Collaboration/Connect cards, Locations details. |
| **`/collaboration` (`CollaborationPage.ts`)** | **Partial** | Hero, `How We Work Together` cards, some collaboration titles/descriptions (`descBn`). | Mixed English sub-labels, badges, and partner notice details. |
| **All Other 14 Canonical Routes** (`WhyScifinityPage`, `SystemPage`, `ProgramsPage`, `Ssc/Hsc/Admission/FinalSprint`, `FounderPage`, `SuccessPage`, `GoldenSeatPage`, `VaultPage`, `ConnectPage`, `LocationsPage`, `AdmissionPage`) | **None (`0%`)** | None (`store.language` is not imported or checked in any of these `14` page controllers). | `100%` of page copy from `src/content/en/*.ts` (8 core English content modules + 3 program sub-routes + legal) requires owner-approved Bengali translation before parity can be claimed. |

---

## 2. Phase 3 Prototype Behaviour
- Preserve the existing `EN / বাংলা` switcher and `BANGLA_CONTENT` (`src/content/bn/index.ts`) usage on `/` unchanged.
- Never synthesize or AI-translate missing Bangla blocks during Phase 3 prototype work.
- Clearly display `BANGLA_CONTENT.global.translationNotice` (`"অনুমোদিত চূড়ান্ত বাংলা সংস্করণ প্রতিষ্ঠাতা কর্তৃক পর্যালোচনায় রয়েছে"`) where appropriate if owner requests visibility.
