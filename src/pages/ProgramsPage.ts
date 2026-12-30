/* ==========================================================================
   PAGE 04 — PROGRAMS INDEX VIEW CONTROLLER (PHASE 4.1 WAVE 1)
   Preserves approved program facts & BATCHES; adds interactive Track Comparison Matrix.
   ========================================================================== */

import {
  PROGRAMS_INDEX_CONTENT,
  SSC_PROGRAM_CONTENT,
  HSC_PROGRAM_CONTENT,
  ADMISSION_PROGRAM_CONTENT,
  FINAL_SPRINT_PROGRAM_CONTENT
} from '../content/en/programs.ts';
import { BATCHES } from '../content/site-config.ts';
import { renderAtlasPlate } from '../components/motifs/atlasRenderer.ts';
import { MTH_01_UNIT_CIRCLE_CONIC, MTH_04_RIEMANN_INTEGRAL } from '../components/motifs/domains/math.ts';
import { ENG_05_CANTILEVER_BEAM } from '../components/motifs/domains/engineering.ts';
import { CHM_06_FCC_LATTICE } from '../components/motifs/domains/chemistry.ts';
import { ABS_01_ISOMETRIC_BLUEPRINT, ABS_02_KNOWLEDGE_GRAPH } from '../components/motifs/domains/abstract.ts';

interface TrackEntry {
  id: 'ssc' | 'hsc' | 'admission' | 'final-sprint';
  tabLabel: string;
  title: string;
  target: string;
  positioning: string;
  itemsLabel: string;
  items: string[];
  route: string;
  buttonLabel: string;
  isGold?: boolean;
}

const TRACKS: TrackEntry[] = [
  {
    id: 'ssc',
    tabLabel: 'SSC (9–10)',
    title: 'SSC Program (Classes 9–10)',
    target: SSC_PROGRAM_CONTENT.hero.target,
    positioning: SSC_PROGRAM_CONTENT.hero.positioning,
    itemsLabel: 'Curriculum Subjects',
    items: SSC_PROGRAM_CONTENT.subjects.map(s => s.name),
    route: '/programs/ssc',
    buttonLabel: 'View Full Program Details'
  },
  {
    id: 'hsc',
    tabLabel: 'HSC (11–12)',
    title: 'HSC Program (Classes 11–12)',
    target: HSC_PROGRAM_CONTENT.hero.target,
    positioning: HSC_PROGRAM_CONTENT.hero.positioning,
    itemsLabel: 'Curriculum Subjects',
    items: HSC_PROGRAM_CONTENT.subjects.map(s => s.name),
    route: '/programs/hsc',
    buttonLabel: 'View Full Program Details'
  },
  {
    id: 'admission',
    tabLabel: 'Admission Test',
    title: 'Admission Test Program',
    target: ADMISSION_PROGRAM_CONTENT.hero.target,
    positioning: ADMISSION_PROGRAM_CONTENT.hero.positioning,
    itemsLabel: 'Curriculum Subjects',
    items: ADMISSION_PROGRAM_CONTENT.subjects.map(s => s.name),
    route: '/programs/admission',
    buttonLabel: 'View Full Program Details'
  },
  {
    id: 'final-sprint',
    tabLabel: 'FINAL SPRINT',
    title: FINAL_SPRINT_PROGRAM_CONTENT.hero.headline,
    target: FINAL_SPRINT_PROGRAM_CONTENT.hero.target,
    positioning: FINAL_SPRINT_PROGRAM_CONTENT.hero.positioning,
    itemsLabel: 'Key Focus',
    items: FINAL_SPRINT_PROGRAM_CONTENT.subjects.map(s => s.name),
    route: '/programs/final-sprint',
    buttonLabel: 'Explore FINAL SPRINT',
    isGold: true
  }
];

export function renderProgramsPage(): string {
  const c = PROGRAMS_INDEX_CONTENT;

  return `
    <main id="main-content" class="proto-programs">
      <!-- 1. Editorial Hero + Pedagogical Logic -->
      <section class="proto-adm-hero atlas-section proto-bg-grid--precision">
        ${renderAtlasPlate(MTH_01_UNIT_CIRCLE_CONIC, { theme: 'light', placement: 'hero' })}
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

            <div class="proto-motif-rail">
              <div class="proto-adm-mindset">
                <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 6px;">STRUCTURE &amp; RIGOR</span>
                <h2 class="text-h3 mb-2" style="color: var(--color-ink); font-size: 20px;">${c.pedagogicalLogic.headline}</h2>
                <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">${c.pedagogicalLogic.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Interactive Track Comparison Matrix -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        ${renderAtlasPlate(MTH_04_RIEMANN_INTEGRAL, { theme: 'light', placement: 'section' })}
        <div class="container" id="protoTrackMatrix">
          <div style="max-width: var(--measure-prose); margin-bottom: 20px;">
            <span class="text-label" style="color: var(--color-navy);">ACADEMIC OFFERINGS</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);">Compare SCIFINITY Academic Tracks</h2>
            <p class="text-body text-muted mb-0">Filter by stage to compare target audience, conceptual focus, and subject coverage.</p>
          </div>

          <!-- Filter Tabs -->
          <div class="proto-prog-tabs" role="tablist" aria-label="Filter academic tracks">
            <button type="button" class="proto-prog-tab" role="tab" aria-selected="true" data-track-filter="all">All Tracks (4)</button>
            ${TRACKS.map(t => `
              <button type="button" class="proto-prog-tab" role="tab" aria-selected="false" data-track-filter="${t.id}">${t.tabLabel}</button>
            `).join('')}
          </div>

          <!-- Comparison Table -->
          <div class="proto-matrix-wrap mb-8" role="region" aria-label="Track Comparison Matrix">
            <table class="proto-matrix-table">
              <thead>
                <tr>
                  <th>Program Track</th>
                  <th>Target Audience</th>
                  <th>Curriculum / Key Focus</th>
                  <th>Core Positioning</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${TRACKS.map(t => `
                  <tr class="proto-matrix-row ${t.isGold ? 'is-gold' : ''}" data-track-row="${t.id}">
                    <td data-label="Program Track">
                      <strong style="color: ${t.isGold ? '#452102' : 'var(--color-ink)'}; font-size: 15.5px; display: block;">${t.title}</strong>
                      <span class="text-small tabular-nums" style="color: ${t.isGold ? '#854D0E' : 'var(--color-teal-dark)'}; font-weight: 700;">Max 15 Students</span>
                    </td>
                    <td data-label="Target Audience" style="color: var(--color-ink); font-weight: 600;">${t.target}</td>
                    <td data-label="Curriculum / Key Focus">
                      <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 3px;">
                        ${t.items.map(item => `<li style="color: var(--color-ink);">&bull; ${item}</li>`).join('')}
                      </ul>
                    </td>
                    <td data-label="Core Positioning" class="text-muted" style="max-width: 300px;">${t.positioning}</td>
                    <td data-label="Action">
                      <a href="${t.route}" class="btn ${t.isGold ? 'btn-gold' : 'btn-secondary'} btn-sm" data-route="${t.route}" style="white-space: nowrap;">
                        ${t.buttonLabel} &rarr;
                      </a>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 3. Small Batch Architecture & Campus Schedules -->
      <section class="proto-section atlas-section proto-bg-grid--precision">
        ${renderAtlasPlate(ENG_05_CANTILEVER_BEAM, { theme: 'light', placement: 'left-rail' })}
        ${renderAtlasPlate(CHM_06_FCC_LATTICE, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 24px;">
            <span class="text-label" style="color: var(--color-teal-dark);">COACHING INTEGRITY</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);">${c.batchInfo.headline}</h2>
            <p class="text-lead mb-1" style="font-weight: 700; color: var(--color-navy);">${c.batchInfo.maxSize}</p>
            <p class="text-body text-muted mb-0">${c.batchInfo.scheduleNote}</p>
          </div>

          <div class="proto-hsc-cohort-grid mb-6">
            ${BATCHES.map((b, idx) => `
              <div class="proto-hsc-cohort-cell">
                <div>
                  <span class="text-label tabular-nums" style="color: ${idx % 2 === 0 ? 'var(--color-navy)' : 'var(--color-teal-dark)'}; display: block; margin-bottom: 4px;">COHORT 0${idx + 1}</span>
                  <h3 class="text-h3" style="font-size: 19px; color: var(--color-ink); margin: 0 0 4px 0;">Batch ${b.name}</h3>
                  <p class="text-body tabular-nums" style="font-weight: 700; color: var(--color-navy); margin: 0;">${b.scheduleStatus}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="proto-diptych">
            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-navy);">SCHEDULE</span>
              <h3 class="text-h3 mt-2 mb-1" style="color: var(--color-ink);">Uttara Campus</h3>
              <p class="text-body" style="font-weight: 700; color: var(--color-ink); margin: 0;">Saturday / Monday / Wednesday</p>
            </div>
            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-teal-dark);">SCHEDULE</span>
              <h3 class="text-h3 mt-2 mb-1" style="color: var(--color-ink);">Patuatuli Campus</h3>
              <p class="text-body" style="font-weight: 700; color: var(--color-ink); margin: 0;">Sunday / Tuesday / Thursday</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Adyanta Ecosystem Distinction -->
      <section class="proto-section atlas-section proto-bg-grid--dots" style="background: #FFFFFF; border-top: 1px solid var(--color-border);">
        ${renderAtlasPlate(ABS_02_KNOWLEDGE_GRAPH, { theme: 'light', placement: 'section' })}
        <div class="container">
          <div style="max-width: 780px; border-left: 3.5px solid var(--color-purple); padding-left: 24px;">
            <span class="text-label" style="color: var(--color-purple);">PUBLISHING ECOSYSTEM &bull; SEPARATE BUSINESS</span>
            <h2 class="text-h3 mt-2 mb-2" style="color: var(--color-ink);">${c.adyantaDistinction.headline}</h2>
            <p class="text-body text-muted mb-0">${c.adyantaDistinction.text}</p>
          </div>
        </div>
      </section>

      <!-- 5. Final CTA -->
      <section class="proto-section section-dark text-center atlas-section proto-bg-grid--dark" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        ${renderAtlasPlate(ABS_01_ISOMETRIC_BLUEPRINT, { theme: 'dark', placement: 'section' })}
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">Ready to Experience Conceptual Learning?</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">Apply for an upcoming batch in Uttara or Patuatuli.</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission" class="btn btn-primary btn-lg" data-route="/admission">Apply for Admission &rarr;</a>
            <a href="/connect" class="btn btn-outline-white btn-lg" data-route="/connect">SCIFINITY Connect</a>
          </div>
        </div>
      </section>
    </main>
  `;
}

export function bindProgramsPageEvents(): () => void {
  const root = document.getElementById('protoTrackMatrix');
  if (!root) return () => {};

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-track-filter]'));
  const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-track-row]'));
  let activeIdx = 0;

  const selectFilter = (idx: number, moveFocus = false) => {
    activeIdx = (idx + tabs.length) % tabs.length;
    const chosenBtn = tabs[activeIdx];
    const filter = chosenBtn?.getAttribute('data-track-filter') || 'all';

    tabs.forEach((t, i) => {
      const selected = i === activeIdx;
      t.setAttribute('aria-selected', String(selected));
      if (selected && moveFocus) t.focus();
    });

    rows.forEach(r => {
      const rowId = r.getAttribute('data-track-row');
      const show = filter === 'all' || rowId === filter;
      r.classList.toggle('is-hidden', !show);
      r.classList.toggle('is-highlighted', filter !== 'all' && show);
    });
  };

  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-track-filter]');
    if (!btn) return;
    const idx = tabs.indexOf(btn);
    if (idx !== -1) selectFilter(idx);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-track-filter]');
    if (!btn) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectFilter(activeIdx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectFilter(activeIdx - 1, true);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}
