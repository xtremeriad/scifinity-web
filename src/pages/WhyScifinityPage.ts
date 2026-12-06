/* ==========================================================================
   PAGE 02 — WHY SCIFINITY VIEW CONTROLLER (PHASE 4.3 WAVE 3)
   Source: 03_WHY_SCIFINITY.md
   Sticky-Rail Typographic Editorial Essay + Signature (No image placeholder)
   ========================================================================== */

import { WHY_SCIFINITY_CONTENT } from '../content/en/why-scifinity.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export function renderWhyScifinityPage(): string {
  const c = WHY_SCIFINITY_CONTENT;
  const signatureUrl = SCIFINITY_OWNER_DATA.founder.signatureImagePath;

  return `
    <main id="main-content" class="proto-why">
      <!-- ==================================================================
           1. Editorial Hero
           ================================================================== -->
      <section class="proto-w3-hero">
        <div class="container">
          <div style="max-width: 780px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
            <p class="text-lead proto-w3-prose mb-0" style="color: var(--color-text-secondary);">
              ${c.hero.supporting}
            </p>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. The Beginning (2014) — Typographic Essay + Founder Signature
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-prose mx-auto">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
              ${c.beginning.eyebrow}
            </span>
            <h2 class="text-h2 mb-6" style="color: var(--color-ink);">${c.beginning.headline}</h2>

            <div class="proto-founder-origin">
              ${c.beginning.paragraphs.map((p, idx) => `
                <p class="text-body ${idx < c.beginning.paragraphs.length - 1 ? 'mb-4' : 'mb-0'}" style="font-size: 17px; line-height: 1.75; color: var(--color-ink);">
                  ${p}
                </p>
              `).join('')}
            </div>

            <div class="mt-6 pt-4 flex items-center justify-between flex-wrap gap-3" style="border-top: 1px solid var(--color-border);">
              <span class="text-small" style="font-weight: 700; color: var(--color-navy);">
                Rashed-Uz-Zaman Noor &bull; Founder &amp; Mentor
              </span>
              <img src="${signatureUrl}" alt="Signature of Rashed-Uz-Zaman Noor" style="height: 38px; width: auto; object-fit: contain;" />
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Systemic Challenges (2x2 Hairline Diagnostic Grid)
           ================================================================== -->
      <section class="proto-section" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
              ${c.theProblem.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.theProblem.headline}</h2>
          </div>

          <div class="proto-w3-grid-2">
            ${c.theProblem.points.map((pt, idx) => `
              <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
                <span class="proto-w3-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="color: var(--color-navy); font-size: 19px;">${pt.title}</h3>
                <p class="text-body text-muted mb-0" style="line-height: 1.65;">${pt.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. Our Core Beliefs (CSS-Only Sticky Left-Rail Ledger)
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-split">
            <div class="proto-w3-sticky">
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
                ${c.beliefs.eyebrow}
              </span>
              <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.beliefs.headline}</h2>
            </div>

            <div class="proto-w3-ledger">
              ${c.beliefs.items.map((item, idx) => `
                <div class="proto-w3-ledger-row">
                  <span class="proto-w3-index mb-0">0${idx + 1}</span>
                  <div>
                    <h3 class="text-h4 mb-2" style="color: var(--color-ink); font-size: 18px;">${item.topic}</h3>
                    <p class="text-body text-muted mb-0" style="line-height: 1.65;">${item.text}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           5. The Student We Develop (Asymmetric Split)
           ================================================================== -->
      <section class="proto-section" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-split">
            <div class="proto-w3-sticky">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                ${c.targetStudent.eyebrow}
              </span>
              <h2 class="text-h2 mb-4" style="color: var(--color-ink);">${c.targetStudent.headline}</h2>
              <p class="text-lead mb-0" style="color: var(--color-text-secondary); line-height: 1.7;">
                We believe that education must cultivate independent thinkers who can navigate complex problems with poise.
              </p>
            </div>

            <ul class="proto-why-qualities">
              ${c.targetStudent.qualities.map(q => `
                <li>
                  <span style="color: var(--color-teal-dark); font-weight: 800;" aria-hidden="true">&#10003;</span>
                  <span>${q}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           6. What SCIFINITY Is Not (Anti-Vision: High-Contrast Dark Band)
           ================================================================== -->
      <section class="proto-section section-dark">
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: #FCA5A5; display: block; margin-bottom: 8px;">
              ${c.antiVision.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: #FFFFFF;">${c.antiVision.headline}</h2>
          </div>

          <div class="proto-why-refusals">
            ${c.antiVision.refusals.map(r => `
              <div class="proto-why-refusal-row">
                <p class="text-body mb-0" style="color: #F8FAFC; font-weight: 600; line-height: 1.6;">
                  <span style="color: #FCA5A5; margin-right: 6px;" aria-hidden="true">&#10005;</span>${r}
                </p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           7. Parent Partnership & National Reach (2-Column Split)
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF;">
        <div class="container">
          <div class="proto-w3-grid-2">
            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
                ${c.parentExpectations.eyebrow}
              </span>
              <h2 class="text-h3 mb-3" style="color: var(--color-ink);">${c.parentExpectations.headline}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.7;">${c.parentExpectations.description}</p>
            </div>

            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                ${c.nationalReach.eyebrow}
              </span>
              <h2 class="text-h3 mb-3" style="color: var(--color-ink);">${c.nationalReach.headline}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.7;">${c.nationalReach.description}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           8. Final Dark Transition CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-3" style="color: #FFFFFF;">${c.nextCta.headline}</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 620px;">
            ${c.nextCta.description}
          </p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.nextCta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.nextCta.primary.route}">
              ${c.nextCta.primary.label} &rarr;
            </a>
            <a href="${c.nextCta.secondary.route}" class="btn btn-outline-white btn-lg" data-route="${c.nextCta.secondary.route}">
              ${c.nextCta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}
