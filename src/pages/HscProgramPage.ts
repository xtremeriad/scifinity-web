/* ==========================================================================
   PAGE 06 — HSC PROGRAM VIEW CONTROLLER (PHASE 3.3 PROTOTYPE 3)
   Preserves HSC_PROGRAM_CONTENT and BATCHES verbatim; no unapproved BN added.
   ========================================================================== */

import { HSC_PROGRAM_CONTENT } from '../content/en/programs.ts';
import { BATCHES } from '../content/site-config.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { store } from '../state/store.ts';

function renderHscSubjectSvg(): string {
  return `
    <div class="proto-hsc-motif-card" id="protoHscMotif" role="region" aria-label="HSC Core Subject Analytical Blueprint">
      <svg viewBox="0 0 420 220" width="100%" role="img" aria-label="Analytical diagram representing Higher Mathematics, Physics, and Chemistry" style="height: auto; display: block; margin: 0 auto;">
        <defs>
          <pattern id="hscGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="220" rx="10" fill="#FAFBFD" />
        <rect x="0" y="0" width="420" height="220" rx="10" fill="url(#hscGrid)" opacity="0.7" />

        <!-- Higher Math: Coordinate Parabola & Vector Axis -->
        <g data-hsc-branch="0" opacity="1">
          <line x1="36" y1="184" x2="36" y2="34" stroke="#16366B" stroke-width="1.5" />
          <line x1="28" y1="176" x2="180" y2="176" stroke="#16366B" stroke-width="1.5" />
          <path d="M 42 164 Q 95 48 164 62" fill="none" stroke="#16366B" stroke-width="2.2" />
          <circle cx="98" cy="100" r="4.5" fill="#087E8B" />
          <text x="48" y="46" fill="#16366B" font-size="10" font-weight="800" font-family="'Manrope', sans-serif">HIGHER MATH</text>
        </g>

        <!-- Physics: Harmonic Wavefront -->
        <g data-hsc-branch="1" opacity="0.45">
          <path d="M 176 112 Q 204 60 232 112 T 288 112" fill="none" stroke="#6C3FD1" stroke-width="2.2" />
          <line x1="170" y1="112" x2="294" y2="112" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 3" />
          <text x="208" y="64" fill="#6C3FD1" font-size="10" font-weight="800" font-family="'Manrope', sans-serif">PHYSICS</text>
        </g>

        <!-- Chemistry: Hexagonal Molecular Ring -->
        <g data-hsc-branch="2" opacity="0.45">
          <polygon points="354,68 386,86 386,124 354,142 322,124 322,86" fill="none" stroke="#087E8B" stroke-width="2.2" />
          <circle cx="354" cy="105" r="14" fill="none" stroke="#087E8B" stroke-width="1.2" stroke-dasharray="3 3" />
          <text x="322" y="168" fill="#065B64" font-size="10" font-weight="800" font-family="'Manrope', sans-serif">CHEMISTRY</text>
        </g>
      </svg>

      <div class="proto-hsc-motif-tabs" role="tablist" aria-label="Highlight HSC Subject">
        ${HSC_PROGRAM_CONTENT.subjects.map((s, idx) => `
          <button
            type="button"
            class="proto-hsc-motif-btn"
            role="tab"
            aria-selected="${idx === 0}"
            data-hsc-tab="${idx}"
          >${s.name}</button>
        `).join('')}
      </div>

      <p class="text-small text-muted mt-3 mb-0" id="protoHscMotifNote" aria-live="polite" style="line-height: 1.55;">
        <strong style="color: var(--color-navy);">${HSC_PROGRAM_CONTENT.subjects[0].name}:</strong> ${HSC_PROGRAM_CONTENT.subjects[0].focus}
      </p>
    </div>
  `;
}

export function renderHscProgramPage(): string {
  const c = HSC_PROGRAM_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  return `
    <main id="main-content" class="proto-hsc">
      <!-- ==================================================================
           1. Asymmetric Editorial HSC Hero
           ================================================================== -->
      <section class="proto-hsc-hero">
        <div class="container">
          <div class="proto-hsc-hero-grid">
            <div>
              <span class="text-label" style="color: var(--color-purple); display: inline-block; margin-bottom: 10px;">
                ${c.hero.eyebrow}
              </span>
              <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
              <p class="text-lead mb-6" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
                ${c.hero.positioning}
              </p>
              <div class="flex gap-4 flex-wrap">
                <a href="/admission?prog=hsc" class="btn btn-primary btn-lg" data-route="/admission?prog=hsc" ${isBn ? 'lang="bn"' : ''}>
                  ${isBn ? bn.global.applyCta : 'Apply for HSC Batch'} &rarr;
                </a>
                <a href="/system" class="btn btn-secondary btn-lg" data-route="/system" ${isBn ? 'lang="bn"' : ''}>
                  ${isBn ? bn.global.exploreSystemCta : 'Explore Our System'}
                </a>
              </div>
            </div>

            <div>
              ${renderHscSubjectSvg()}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. HSC Advanced Subject Coverage + Genuine Notebook Placeholder
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 28px;">
            <span class="text-label" style="color: var(--color-teal-dark);">CORE SYLLABUS RIGOR</span>
            <h2 class="text-h2 mt-2 mb-0" style="color: var(--color-ink);">HSC Advanced Subject Coverage</h2>
          </div>

          <div class="proto-hsc-subject-grid">
            <div class="flex flex-col gap-4" id="protoHscSubjectList">
              ${c.subjects.map((s, idx) => `
                <div
                  class="proto-hsc-subject-row ${idx === 0 ? 'is-active' : ''}"
                  data-hsc-subject-row="${idx}"
                  style="border-left-color: ${idx === 0 ? 'var(--color-navy)' : idx === 1 ? 'var(--color-purple)' : 'var(--color-teal)'};"
                >
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-label tabular-nums" style="color: ${idx === 0 ? 'var(--color-navy)' : idx === 1 ? 'var(--color-purple)' : 'var(--color-teal-dark)'};">
                      SUBJECT 0${idx + 1}
                    </span>
                  </div>
                  <h3 class="text-h3" style="font-size: 20px; color: var(--color-ink); margin: 0 0 6px 0;">${s.name}</h3>
                  <p class="text-body text-muted" style="margin: 0; line-height: 1.65;">${s.focus}</p>
                </div>
              `).join('')}
            </div>

            <div>
              <div class="proto-hsc-notebook-placeholder" role="img" aria-label="Development placeholder for genuine handwritten Physics and Mathematics notebook photograph">
                <span class="text-label tabular-nums" style="color: var(--color-navy); margin-bottom: 6px;">DEV PLACEHOLDER &bull; 3:2</span>
                <p class="text-small" style="color: var(--color-ink); font-weight: 700; margin: 0 0 4px 0;">
                  Genuine Handwritten Physics / Mathematics Notebook
                </p>
                <span class="text-small text-muted" style="font-size: 12px;">
                  Awaiting genuine natural-light derivation capture
                </span>
              </div>
              <p class="text-small text-muted mt-3 mb-0" style="line-height: 1.6;">
                <strong>Locations:</strong> ${c.batchLocations.locations}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Pedagogical Synthesis & Student Commitment (Editorial Diptych)
           ================================================================== -->
      <section class="proto-section">
        <div class="container">
          <div class="proto-diptych">
            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-teal-dark);">PEDAGOGICAL SYNTHESIS</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">${c.admissionConnection.headline}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.7; max-width: var(--measure-prose);">
                ${c.admissionConnection.description}
              </p>
            </div>

            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-purple);">EXPECTATIONS</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">${c.studentExpectations.headline}</h2>
              <p class="text-body text-muted mb-0" style="line-height: 1.7; max-width: var(--measure-prose);">
                ${c.studentExpectations.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. HSC Cohort & Batch Availability Ledger
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-top: 1px solid var(--color-border);">
        <div class="container">
          <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <span class="text-label" style="color: var(--color-navy);">BATCH STRUCTURE</span>
              <h2 class="text-h2 mt-2 mb-1" style="color: var(--color-ink);">HSC Batch Availability</h2>
              <p class="text-body text-muted mb-0">${c.batchLocations.batches}</p>
            </div>
            <a href="/admission?prog=hsc" class="btn btn-primary btn-sm" data-route="/admission?prog=hsc" style="white-space: nowrap; flex-shrink: 0;">
              Apply for HSC Batch &rarr;
            </a>
          </div>

          <div class="proto-hsc-cohort-grid">
            ${BATCHES.map((b, idx) => `
              <div class="proto-hsc-cohort-cell">
                <div>
                  <span class="text-label tabular-nums" style="color: ${idx % 2 === 0 ? 'var(--color-navy)' : 'var(--color-teal-dark)'}; display: block; margin-bottom: 6px;">
                    HSC COHORT 0${idx + 1}
                  </span>
                  <h3 class="text-h3" style="font-size: 20px; margin: 0 0 6px 0; color: var(--color-ink);">Batch ${b.name}</h3>
                  <p class="text-small text-muted tabular-nums mb-2" style="font-weight: 700;">
                    Max ${b.maxStudents} Students
                  </p>
                  <p class="text-small tabular-nums mb-1" style="color: var(--color-ink); font-weight: 600;">
                    ${b.scheduleStatus}
                  </p>
                  <p class="text-small text-muted mb-0" style="font-size: 12.5px;">
                    ${b.locations.join(' &bull; ')}
                  </p>
                </div>

                <a href="/admission?prog=hsc" class="btn btn-secondary btn-sm w-full" data-route="/admission?prog=hsc">
                  Select Batch ${b.name} &rarr;
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           5. Final Conversion CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">Excel in HSC and Prepare for University</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">Join a mentor-led 15-student batch in Uttara or Patuatuli.</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission?prog=hsc" class="btn btn-primary btn-lg" data-route="/admission?prog=hsc">
              Apply for HSC Admission &rarr;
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

export function bindHscProgramEvents(): () => void {
  const root = document.getElementById('protoHscMotif');
  if (!root) return () => {};

  const subjects = HSC_PROGRAM_CONTENT.subjects;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-hsc-tab]'));
  const noteEl = document.getElementById('protoHscMotifNote');
  const branches = Array.from(root.querySelectorAll<SVGGElement>('[data-hsc-branch]'));
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-hsc-subject-row]'));
  let activeIdx = 0;

  const selectSubject = (idx: number, moveFocus = false) => {
    activeIdx = (idx + subjects.length) % subjects.length;
    const item = subjects[activeIdx];

    tabs.forEach((btn, i) => {
      const selected = i === activeIdx;
      btn.setAttribute('aria-selected', String(selected));
      if (selected && moveFocus) btn.focus();
    });

    branches.forEach((g) => {
      const bIdx = Number(g.getAttribute('data-hsc-branch'));
      g.setAttribute('opacity', bIdx === activeIdx ? '1' : '0.35');
    });

    rows.forEach((row, i) => {
      row.classList.toggle('is-active', i === activeIdx);
    });

    if (noteEl && item) {
      noteEl.innerHTML = `<strong style="color: var(--color-navy);">${item.name}:</strong> ${item.focus}`;
    }
  };

  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-hsc-tab]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-hsc-tab'));
    if (!Number.isNaN(idx)) selectSubject(idx);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-hsc-tab]');
    if (!btn) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectSubject(activeIdx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectSubject(activeIdx - 1, true);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}
