/* ==========================================================================
   PAGE 13 — ADMISSION & APPLICATION VIEW CONTROLLER (PHASE 4.1 WAVE 1)
   Preserves AdmissionForm.ts, 7 fields, validation, honeypot & API intact.
   ========================================================================== */

import { ADMISSION_CONTENT } from '../content/en/admission.ts';
import { renderAdmissionForm } from '../components/functional/AdmissionForm.ts';

export function renderAdmissionPage(): string {
  const c = ADMISSION_CONTENT;

  return `
    <main id="main-content" class="proto-admission">
      <!-- 1. Editorial Hero + Mindset Requirement -->
      <section class="proto-adm-hero">
        <div class="container">
          <div class="proto-adm-hero-grid">
            <div>
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
                ${c.hero.eyebrow}
              </span>
              <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
              <p class="text-lead mb-0" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
                ${c.hero.supporting}
              </p>
            </div>

            <div class="proto-adm-mindset">
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 6px;">${c.mindsetRequirement.eyebrow}</span>
              <h2 class="text-h3 mb-2" style="color: var(--color-ink); font-size: 20px;">${c.mindsetRequirement.headline}</h2>
              <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">${c.mindsetRequirement.description}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. 5-Step Application Progression Ledger -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="margin-bottom: 20px;">
            <span class="text-label" style="color: var(--color-navy);">PROCESS PROGRESSION</span>
            <h2 class="text-h2 mt-1 mb-0" style="color: var(--color-ink);">How We Welcome New Students</h2>
          </div>

          <div class="proto-adm-steps">
            ${c.processSteps.map(st => `
              <div class="proto-adm-step">
                <span class="text-label tabular-nums" style="color: var(--color-teal-dark); display: block; margin-bottom: 6px;">STAGE ${st.step}</span>
                <h3 class="text-h4" style="font-size: 16px; margin: 0 0 6px 0; color: var(--color-ink);">${st.title}</h3>
                <p class="text-small text-muted" style="line-height: 1.5; margin: 0;">${st.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 3. Commitments Rail & Batch Placement Application Form -->
      <section class="proto-section">
        <div class="container">
          <div class="proto-adm-main-grid">
            <aside class="proto-sticky-rail proto-adm-sidebar" aria-label="Student and Guardian Expectations">
              <div class="proto-adm-sidebar-block">
                <span class="text-label" style="color: var(--color-navy);">STUDENT COMMITMENT</span>
                <h2 class="text-h3 mt-2 mb-3" style="font-size: 20px; color: var(--color-ink);">What We Expect From You</h2>
                <ul class="flex flex-col gap-3" style="list-style: none; padding: 0; margin: 0;">
                  ${c.studentCommitments.map(cm => `
                    <li class="text-small text-muted" style="display: flex; gap: 8px; font-size: 14px; line-height: 1.55;">
                      <span style="color: var(--color-teal-dark); font-weight: 700;" aria-hidden="true">✓</span>
                      <span>${cm}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>

              <div class="proto-adm-sidebar-block">
                <span class="text-label" style="color: var(--color-purple);">GUARDIAN PARTNERSHIP</span>
                <h2 class="text-h3 mt-2 mb-2" style="font-size: 20px; color: var(--color-ink);">${c.parentRole.headline}</h2>
                <p class="text-small text-muted mb-0" style="font-size: 14px; line-height: 1.6;">${c.parentRole.description}</p>
              </div>
            </aside>

            <div>
              ${renderAdmissionForm()}
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}
