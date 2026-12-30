/* ==========================================================================
   PAGE 10 — GOLDEN SEAT VIEW CONTROLLER (PHASE 4.3 WAVE 3)
   Source: 11_GOLDEN_SEAT.md
   Dignified Gold Fellowship Charter preserving scholarship & 80% 3-month policy
   ========================================================================== */

import { GOLDEN_SEAT_CONTENT } from '../content/en/golden-seat.ts';
import { renderAtlasPlate, renderInlineIcon } from '../components/motifs/atlasRenderer.ts';
import { MTH_02_CIRCLE_THEOREM, MTH_06_GOLDEN_SPIRAL } from '../components/motifs/domains/math.ts';
import { ENG_02_VERNIER_SCALE } from '../components/motifs/domains/engineering.ts';
import { ABS_01_ISOMETRIC_BLUEPRINT, ABS_02_KNOWLEDGE_GRAPH } from '../components/motifs/domains/abstract.ts';

export function renderGoldenSeatPage(): string {
  const c = GOLDEN_SEAT_CONTENT;

  return `
    <main id="main-content" class="proto-golden-seat">
      <!-- ==================================================================
           1. Gold Fellowship Hero
           ================================================================== -->
      <section class="proto-w3-hero proto-w3-hero--gold atlas-section proto-bg-grid--gold">
        ${renderAtlasPlate(MTH_06_GOLDEN_SPIRAL, { theme: 'gold', placement: 'hero' })}
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: #78350F; display: block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
            <p class="text-lead proto-w3-prose mb-6" style="color: var(--color-text-secondary);">
              ${c.hero.supporting}
            </p>
            <div class="flex gap-3 flex-wrap">
              <a href="/admission?type=golden-seat" class="btn btn-gold btn-lg" data-route="/admission">
                Apply for the Golden Seat &rarr;
              </a>
              <a href="/admission?type=nomination" class="btn btn-secondary btn-lg" data-route="/admission">
                Nominate a Peer
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. Eligibility & Mindset (2x2 Gold Hairline Criteria Ledger)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(MTH_02_CIRCLE_THEOREM, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: #78350F; display: block; margin-bottom: 8px;">
              ${c.principles.eyebrow}
            </span>
            <h2 class="text-h2 mb-3" style="color: var(--color-ink);">${c.principles.headline}</h2>
            <p class="text-lead text-muted mb-0">${c.principles.description}</p>
          </div>

          <div class="proto-w3-grid-2">
            ${c.principles.criteria.map((cr, idx) => `
              <div class="proto-w3-ruled-item proto-w3-ruled-item--gold">
                <span class="proto-w3-index proto-w3-index--gold">CRITERION 0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="font-size: 19px; color: #78350F;">${cr.title}</h3>
                <p class="text-body text-muted mb-0" style="line-height: 1.65;">${cr.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Two Pathways to the Golden Seat (Diptych)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--precision" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(ABS_02_KNOWLEDGE_GRAPH, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
              ${c.applicationRoutes.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.applicationRoutes.headline}</h2>
          </div>

          <div class="proto-gs-diptych">
            ${c.applicationRoutes.pathways.map(p => `
              <div class="proto-gs-pathway">
                <div>
                  <span class="proto-w3-index">PATHWAY ${p.number}</span>
                  <h3 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">${p.title}</h3>
                  <p class="text-body text-muted mb-6" style="line-height: 1.65;">${p.desc}</p>
                </div>
                <div>
                  <a href="/admission?type=${p.number === '01' ? 'golden-seat' : 'nomination'}" class="btn btn-secondary btn-md" data-route="/admission">
                    ${p.cta} &rarr;
                  </a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. Application Schedule, Evaluation & Coverage (3-Column Strip)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(ENG_02_VERNIER_SCALE, { theme: 'light', placement: 'left-rail' })}
        <div class="container">
          <div class="proto-w3-grid-3">
            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                ${c.applicationWindow.eyebrow}
              </span>
              <h2 class="text-h3 mb-3" style="font-size: 20px; color: var(--color-ink);">${c.applicationWindow.headline}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.65;">${c.applicationWindow.text}</p>
            </div>

            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                EVALUATION PROCESS
              </span>
              <h2 class="text-h3 mb-3" style="font-size: 20px; color: var(--color-ink);">${c.evaluationAndCoverage.evaluator}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.65;">${c.evaluationAndCoverage.evaluatorDesc}</p>
            </div>

            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                BENEFIT SCOPE
              </span>
              <h2 class="text-h3 mb-3" style="font-size: 20px; color: var(--color-ink);">${c.evaluationAndCoverage.coverageTitle}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.65;">${c.evaluationAndCoverage.coverageDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           5. Accountability & Approved Continuation Criteria (Charter)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--gold" style="background: #FAFBFD;">
        ${renderAtlasPlate(MTH_06_GOLDEN_SPIRAL, { theme: 'gold', placement: 'section' })}
        <div class="container">
          <div class="proto-gs-charter" style="max-width: 820px; margin: 0 auto;">
            <span class="text-label" style="color: #78350F; display: block; margin-bottom: 8px;">
              ${c.accountability.eyebrow}
            </span>
            <h2 class="text-h2 mb-3" style="font-size: 24px; color: #78350F;">${c.accountability.headline}</h2>
            <p class="text-body mb-5" style="color: #451A03; line-height: 1.65; font-size: 15.5px;">
              ${c.accountability.description}
            </p>
            <ul class="flex flex-col gap-3" style="list-style: none; padding: 0; margin: 0;">
              ${c.accountability.criteria.map(crit => `
                <li class="flex items-start gap-3" style="font-size: 15px; color: #451A03; line-height: 1.6;">
                  <span style="padding-top: 3px;" aria-hidden="true">${renderInlineIcon('star', '#78350F')}</span>
                  <span>${crit}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           6. Final Dark CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center atlas-section proto-bg-grid--dark">
        ${renderAtlasPlate(ABS_01_ISOMETRIC_BLUEPRINT, { theme: 'dark', placement: 'section' })}
        <div class="container container-narrow">
          <h2 class="text-h2 mb-5" style="color: #FFFFFF;">${c.cta.headline}</h2>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.cta.primary.route}" class="btn btn-gold btn-lg" data-route="${c.cta.primary.route}">
              ${c.cta.primary.label}
            </a>
            <a href="${c.cta.secondary.route}" class="btn btn-outline-white btn-lg" data-route="${c.cta.secondary.route}">
              ${c.cta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}
