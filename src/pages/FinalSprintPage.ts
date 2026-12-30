/* ==========================================================================
   PAGE — FINAL SPRINT BATCH VIEW CONTROLLER (PHASE 4.1 WAVE 1)
   Preserves exclusive Achievement Gold (#D69E2E / #FEF9EC) treatment &
   FINAL SPRINT untranslated BN status verbatim.
   ========================================================================== */

import { FINAL_SPRINT_PROGRAM_CONTENT } from '../content/en/programs.ts';
import { renderAtlasPlate } from '../components/motifs/atlasRenderer.ts';
import { PHY_03_INCLINED_PLANE, PHY_04_PROJECTILE_TRAJECTORY, PHY_07_SIMPLE_PENDULUM } from '../components/motifs/domains/physics.ts';
import { ENG_06_OPTICAL_BENCH } from '../components/motifs/domains/engineering.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { store } from '../state/store.ts';

export function renderFinalSprintPage(): string {
  const c = FINAL_SPRINT_PROGRAM_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  return `
    <main id="main-content" class="proto-hsc">
      <!-- 1. Exclusive Achievement Gold Editorial Hero -->
      <section class="proto-w3-hero proto-w3-hero--gold atlas-section proto-bg-grid--gold">
        ${renderAtlasPlate(PHY_04_PROJECTILE_TRAJECTORY, { theme: 'gold', placement: 'hero' })}
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: #854D0E; display: inline-block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: #452102;">${c.hero.headline}</h1>
            <p class="text-lead mb-6" style="color: #582C03; max-width: var(--measure-prose);">
              ${c.hero.positioning}
            </p>
            <div class="flex gap-4 flex-wrap">
              <a href="/admission" class="btn btn-gold btn-lg" data-route="/admission" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? bn.global.applyCta : 'Apply for Admission'} &rarr;
              </a>
              <a href="/programs" class="btn btn-secondary btn-lg" data-route="/programs" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? bn.global.exploreProgramsCta : 'View All Programs'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Key Focus Areas (Hairline Editorial Index with Gold Accents) -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF;">
        ${renderAtlasPlate(PHY_03_INCLINED_PLANE, { theme: 'light', placement: 'left-rail' })}
        ${renderAtlasPlate(PHY_07_SIMPLE_PENDULUM, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div class="proto-editorial-split">
            <div class="proto-sticky-rail">
              <span class="text-label" style="color: #854D0E;">${c.hero.target}</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">Key Focus</h2>
              <p class="text-body text-muted" style="max-width: 340px;">
                Structured final-stage revision, timed problem-solving, and examination strategy following Test Examinations.
              </p>
            </div>

            <div class="proto-pillar-list">
              ${c.subjects.map((item, idx) => `
                <div class="proto-pillar-row" style="border-bottom-color: rgba(214, 158, 46, 0.25);">
                  <span class="text-label tabular-nums" style="color: #854D0E; padding-top: 4px;">0${idx + 1}</span>
                  <div>
                    <h3 class="text-h3" style="font-size: 20px; margin: 0 0 6px 0; color: var(--color-ink);">${item.name}</h3>
                    <p class="text-body text-muted" style="margin: 0; max-width: var(--measure-prose);">${item.focus}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Final Conversion Band -->
      <section class="proto-section section-dark text-center atlas-section proto-bg-grid--dark" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        ${renderAtlasPlate(ENG_06_OPTICAL_BENCH, { theme: 'dark', placement: 'section' })}
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">${c.hero.headline}</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">
            Small 15-student cohorts in Uttara and Patuatuli.
          </p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission" class="btn btn-gold btn-lg" data-route="/admission">Apply for Admission &rarr;</a>
            <a href="/programs" class="btn btn-outline-white btn-lg" data-route="/programs">Compare All Programs</a>
          </div>
        </div>
      </section>
    </main>
  `;
}
