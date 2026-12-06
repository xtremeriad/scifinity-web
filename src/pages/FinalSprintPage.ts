/* ==========================================================================
   PAGE — FINAL SPRINT BATCH VIEW CONTROLLER
   Source: FINAL_SPRINT_PROGRAM_CONTENT in src/content/en/programs.ts
   SCIFINITY Design System V2.0 — Zero unapproved content or schedule claims
   ========================================================================== */

import { FINAL_SPRINT_PROGRAM_CONTENT } from '../content/en/programs.ts';

export function renderFinalSprintPage(): string {
  const c = FINAL_SPRINT_PROGRAM_CONTENT;

  return `
    <main id="main-content">
      <!-- ==================================================================
           Hero
           ================================================================== -->
      <section class="section section-hero">
        <div class="container container-narrow text-center">
          <span class="badge badge-gold mb-3" style="padding: 5px 12px; font-size: 12px;">${c.hero.eyebrow}</span>
          <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
          <p class="text-lead max-w-prose mx-auto" style="color: var(--color-text-secondary);">${c.hero.positioning}</p>
          <div class="mt-6 flex gap-4 justify-center flex-wrap">
            <a href="/admission" class="btn btn-primary btn-lg" data-route="/admission">Apply for Admission &rarr;</a>
            <a href="/programs" class="btn btn-secondary btn-lg" data-route="/programs">View All Programs</a>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           Key Focus Areas (From Approved FINAL_SPRINT_PROGRAM_CONTENT)
           ================================================================== -->
      <section class="section section-atmosphere-programs">
        <div class="container">
          <div class="max-w-prose mb-8">
            <span class="text-label">${c.hero.target}</span>
            <h2 class="text-h2 mt-2" style="color: var(--color-ink);">Key Focus</h2>
          </div>

          <div class="grid grid-3 gap-6">
            ${c.subjects.map((item, idx) => `
              <div class="card card-interactive" style="padding: var(--space-6); background: #FFFFFF; border-left: 4px solid ${idx % 3 === 0 ? 'var(--color-gold)' : idx % 3 === 1 ? 'var(--color-navy)' : 'var(--color-teal)'};">
                <span class="badge badge-gold mb-2">0${idx + 1}</span>
                <h3 class="text-h3" style="font-size: 20px; color: var(--color-ink); margin-bottom: 8px;">${item.name}</h3>
                <p class="text-body text-muted" style="margin: 0; line-height: 1.65;">${item.focus}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    </main>
  `;
}
