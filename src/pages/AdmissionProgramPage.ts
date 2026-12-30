/* ==========================================================================
   PAGE 07 — ADMISSION TEST PROGRAM VIEW CONTROLLER (PHASE 4.1 WAVE 1)
   Uses HSC editorial template + interactive renderSystemBridgeExperience().
   Preserves ADMISSION_PROGRAM_CONTENT verbatim.
   ========================================================================== */

import { ADMISSION_PROGRAM_CONTENT } from '../content/en/programs.ts';
import { renderSystemBridgeExperience, bindSystemBridgeEvents } from '../components/signature/TenMinuteBridge.ts';
import { renderAtlasPlate } from '../components/motifs/atlasRenderer.ts';
import { MTH_07_ARGAND_PLANE } from '../components/motifs/domains/math.ts';
import { PHY_01_PRISM_DISPERSION, PHY_02_DOUBLE_SLIT } from '../components/motifs/domains/physics.ts';
import { CHM_01_BENZENE_SP3, CHM_02_TETRAHEDRAL_SP3, CHM_05_REACTION_ENERGY } from '../components/motifs/domains/chemistry.ts';
import { ENG_01_WHEATSTONE_BRIDGE } from '../components/motifs/domains/engineering.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { store } from '../state/store.ts';

export function renderAdmissionProgramPage(): string {
  const c = ADMISSION_PROGRAM_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  return `
    <main id="main-content" class="proto-hsc">
      <!-- 1. Editorial Admission Program Hero -->
      <section class="proto-hsc-hero atlas-section proto-bg-grid--precision">
        ${renderAtlasPlate(PHY_01_PRISM_DISPERSION, { theme: 'light', placement: 'hero' })}
        ${renderAtlasPlate(MTH_07_ARGAND_PLANE, { theme: 'light', placement: 'left-rail' })}
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: var(--color-teal-dark); display: inline-block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
            <p class="text-lead mb-6" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
              ${c.hero.positioning}
            </p>
            <div class="flex gap-4 flex-wrap">
              <a href="/admission?prog=admission" class="btn btn-primary btn-lg" data-route="/admission?prog=admission" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? bn.global.applyCta : 'Apply for Admission Batch'} &rarr;
              </a>
              <a href="/system" class="btn btn-secondary btn-lg" data-route="/system" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? bn.global.exploreSystemCta : 'Explore Our System'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Subjects Mentored at Admission Depth + Foundation vs Shortcuts -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(CHM_01_BENZENE_SP3, { theme: 'light', placement: 'left-rail' })}
        ${renderAtlasPlate(CHM_02_TETRAHEDRAL_SP3, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 28px;">
            <span class="text-label" style="color: var(--color-navy);">ENGINEERING &amp; A-UNIT PREPARATION</span>
            <h2 class="text-h2 mt-2 mb-0" style="color: var(--color-ink);">Subjects Mentored at Admission Depth</h2>
          </div>

          <div class="proto-hsc-subject-grid">
            <div class="flex flex-col gap-4">
              ${c.subjects.map((s, idx) => `
                <div class="proto-hsc-subject-row" style="border-left-color: ${idx === 0 ? 'var(--color-navy)' : idx === 1 ? 'var(--color-purple)' : 'var(--color-teal)'};">
                  <span class="text-label tabular-nums" style="color: var(--color-teal-dark); display: block; margin-bottom: 4px;">
                    SUBJECT 0${idx + 1}
                  </span>
                  <h3 class="text-h3" style="font-size: 20px; color: var(--color-ink); margin: 0 0 6px 0;">${s.name}</h3>
                  <p class="text-body text-muted" style="margin: 0; line-height: 1.65;">${s.focus}</p>
                </div>
              `).join('')}
            </div>

            <div class="proto-adm-mindset">
              <span class="text-label" style="color: var(--color-purple); display: block; margin-bottom: 6px;">PHILOSOPHY OF ENTRANCE EXAMS</span>
              <h3 class="text-h3 mb-2" style="color: var(--color-ink); font-size: 21px;">${c.foundationFirst.headline}</h3>
              <p class="text-body text-muted mb-0" style="line-height: 1.68;">${c.foundationFirst.description}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Interactive 10-Minute Bridge in Admission Context -->
      <section class="proto-section atlas-section proto-bg-grid--precision">
        ${renderAtlasPlate(PHY_02_DOUBLE_SLIT, { theme: 'light', placement: 'left-rail' })}
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: var(--color-purple);">CONTINUOUS INTEGRATION</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);">Connecting Board Foundations to Admission Testing</h2>
          </div>
          ${renderSystemBridgeExperience()}
        </div>
      </section>

      <!-- 4. Vault Resources Integration -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-top: 1px solid var(--color-border);">
        ${renderAtlasPlate(CHM_05_REACTION_ENERGY, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div style="max-width: 820px; border-left: 3.5px solid var(--color-teal); padding-left: 24px;">
            <div class="flex items-center justify-between flex-wrap gap-4 mb-3">
              <div>
                <span class="text-label" style="color: var(--color-teal-dark);">FREE ONLINE RESOURCES</span>
                <h2 class="text-h3 mt-1 mb-0" style="color: var(--color-ink);">Access The Vault</h2>
              </div>
              <a href="/vault" class="btn btn-secondary btn-sm" data-route="/vault">Enter The Vault &rarr;</a>
            </div>
            <p class="text-body text-muted mb-3" style="line-height: 1.65;">${c.resources.current}</p>
            <p class="text-small mb-0" style="color: #0369A1; font-weight: 600;">
              <strong>[PLANNED]</strong> ${c.resources.futureStatus}
            </p>
          </div>
        </div>
      </section>

      <!-- 5. Final CTA -->
      <section class="proto-section section-dark text-center atlas-section proto-bg-grid--dark" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        ${renderAtlasPlate(ENG_01_WHEATSTONE_BRIDGE, { theme: 'dark', placement: 'section' })}
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">Prepare with First-Principles Clarity</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">Apply for an upcoming Admission Test cohort.</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission?prog=admission" class="btn btn-primary btn-lg" data-route="/admission?prog=admission">
              Apply for Admission &rarr;
            </a>
            <a href="/connect" class="btn btn-outline-white btn-lg" data-route="/connect">
              SCIFINITY Connect
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}

export function bindAdmissionProgramEvents(): () => void {
  const cleanBridge = bindSystemBridgeEvents();
  return () => {
    cleanBridge();
  };
}
