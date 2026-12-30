/* ==========================================================================
   PAGE 09 — SUCCESS & STORIES VIEW CONTROLLER (PHASE 4.3 WAVE 3)
   Source: 10_SUCCESS_AND_STORIES.md
   SCIFINITY Evidence Charter preserving COMING_SOON & [PLACEHOLDER] honesty
   ========================================================================== */

import { SUCCESS_CONTENT } from '../content/en/success.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';
import { renderStatusBadge } from '../components/global/StatusBadge.ts';
import { renderAtlasPlate } from '../components/motifs/atlasRenderer.ts';
import { MTH_02_CIRCLE_THEOREM, MTH_04_RIEMANN_INTEGRAL, MTH_08_GEOMETRIC_SERIES } from '../components/motifs/domains/math.ts';
import { CHM_07_TITRATION_CURVE } from '../components/motifs/domains/chemistry.ts';
import { ENG_02_VERNIER_SCALE, ENG_04_LISSAJOUS_FIGURE } from '../components/motifs/domains/engineering.ts';
import { ABS_03_GEODESIC_DOME } from '../components/motifs/domains/abstract.ts';

export function renderSuccessPage(): string {
  const c = SUCCESS_CONTENT;
  const evidenceStatus = SCIFINITY_OWNER_DATA.evidence.status;

  return `
    <main id="main-content" class="proto-success">
      <!-- ==================================================================
           1. Editorial Hero
           ================================================================== -->
      <section class="proto-w3-hero atlas-section proto-bg-grid--precision">
        ${renderAtlasPlate(MTH_04_RIEMANN_INTEGRAL, { theme: 'light', placement: 'hero' })}
        ${renderAtlasPlate(CHM_07_TITRATION_CURVE, { theme: 'light', placement: 'left-rail' })}
        <div class="container">
          <div style="max-width: var(--measure-prose);">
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
           2. Six Dimensions of Real Student Mastery (3x2 Hairline Matrix)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(MTH_02_CIRCLE_THEOREM, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
              ${c.dimensionsOfSuccess.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.dimensionsOfSuccess.headline}</h2>
          </div>

          <div class="proto-w3-matrix-3x2">
            ${c.dimensionsOfSuccess.dimensions.map((dim, i) => `
              <div class="proto-w3-matrix-cell">
                <span class="proto-w3-index">0${i + 1}</span>
                <h3 class="text-h4 mb-2" style="font-size: 18px; color: var(--color-ink);">${dim.title}</h3>
                <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">${dim.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Evidence Framework (5-Step Ledger)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--precision" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(ENG_02_VERNIER_SCALE, { theme: 'light', placement: 'left-rail' })}
        <div class="container">
          <div class="proto-w3-split">
            <div class="proto-w3-sticky">
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
                ${c.evidenceFramework.eyebrow}
              </span>
              <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.evidenceFramework.headline}</h2>
            </div>

            <div class="proto-w3-ledger">
              ${c.evidenceFramework.steps.map(st => `
                <div class="proto-w3-ledger-row">
                  <span class="proto-w3-index mb-0">${st.step}</span>
                  <div>
                    <h3 class="text-h4 mb-1" style="font-size: 17.5px; color: var(--color-ink);">${st.title}</h3>
                    <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">${st.desc}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. Institutional Integrity Charter (COMING_SOON & [PLACEHOLDER])
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(MTH_08_GEOMETRIC_SERIES, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-success-charter">
            <div class="flex items-center gap-3 flex-wrap mb-3">
              <span class="text-label" style="color: var(--color-navy);">${c.verificationNotice.eyebrow}</span>
              ${renderStatusBadge(c.verificationNotice.status)}
              <span class="status-tag planned">${evidenceStatus}</span>
            </div>

            <h2 class="text-h2 mb-3" style="font-size: 24px; color: var(--color-ink);">${c.verificationNotice.headline}</h2>
            <p class="text-body text-muted mb-5" style="line-height: 1.7; max-width: var(--measure-prose);">
              ${c.verificationNotice.text}
            </p>

            <div class="proto-success-integrity-pill">
              Integrity Rule: Zero fabricated student testimonials, AI headshots, or bought marketing rankings.
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           5. Guardian Perspective (3-Column Hairline Strip)
           ================================================================== -->
      <section class="proto-section atlas-section proto-bg-grid--precision" style="background: #FAFBFD;">
        ${renderAtlasPlate(ENG_04_LISSAJOUS_FIGURE, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
              ${c.guardianPerspective.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.guardianPerspective.headline}</h2>
          </div>

          <div class="proto-w3-grid-3">
            ${c.guardianPerspective.observations.map((obs, idx) => `
              <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
                <span class="proto-w3-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="font-size: 18.5px; color: var(--color-ink);">${obs.focus}</h3>
                <p class="text-body text-muted mb-0" style="line-height: 1.65;">${obs.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           6. Final Dark CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center atlas-section proto-bg-grid--dark">
        ${renderAtlasPlate(ABS_03_GEODESIC_DOME, { theme: 'dark', placement: 'section' })}
        <div class="container container-narrow">
          <h2 class="text-h2 mb-5" style="color: #FFFFFF;">${c.cta.headline}</h2>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.cta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.cta.primary.route}">
              ${c.cta.primary.label} &rarr;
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
