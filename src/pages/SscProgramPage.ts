/* ==========================================================================
   PAGE 05 — SSC PROGRAM VIEW CONTROLLER (PHASE 4.1 WAVE 1)
   Uses HSC editorial template + SSC-specific 4-subject SVG visual motif.
   Preserves SSC_PROGRAM_CONTENT and BATCHES verbatim.
   ========================================================================== */

import { SSC_PROGRAM_CONTENT } from '../content/en/programs.ts';
import { BATCHES } from '../content/site-config.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { store } from '../state/store.ts';

function renderSscSubjectSvg(): string {
  const subjects = SSC_PROGRAM_CONTENT.subjects;

  return `
    <div class="proto-hsc-motif-card" id="protoSscMotif" role="region" aria-label="SSC 4-Subject Conceptual Blueprint">
      <svg viewBox="0 0 420 220" width="100%" role="img" aria-label="Analytical diagram representing General Mathematics, Higher Mathematics, Physics, and Chemistry" style="height: auto; display: block; margin: 0 auto;">
        <defs>
          <pattern id="sscGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="220" rx="10" fill="#FAFBFD" />
        <rect x="0" y="0" width="420" height="220" rx="10" fill="url(#sscGrid)" opacity="0.7" />

        <!-- 01: General Mathematics (Geometric Proof Triangle & Circle) -->
        <g data-ssc-branch="0" opacity="1">
          <polygon points="36,162 84,54 128,162" fill="none" stroke="#16366B" stroke-width="2.1" />
          <circle cx="83" cy="126" r="22" fill="none" stroke="#087E8B" stroke-width="1.3" stroke-dasharray="3 3" />
          <text x="34" y="38" fill="#16366B" font-size="9.5" font-weight="800" font-family="'Manrope', sans-serif">GEN. MATH</text>
        </g>

        <!-- 02: Higher Mathematics (Coordinate Vector Curve) -->
        <g data-ssc-branch="1" opacity="0.4">
          <line x1="146" y1="168" x2="220" y2="168" stroke="#087E8B" stroke-width="1.5" />
          <line x1="152" y1="174" x2="152" y2="62" stroke="#087E8B" stroke-width="1.5" />
          <path d="M 156 154 Q 182 82 216 74" fill="none" stroke="#087E8B" stroke-width="2.2" />
          <text x="148" y="48" fill="#065B64" font-size="9.5" font-weight="800" font-family="'Manrope', sans-serif">HIGH. MATH</text>
        </g>

        <!-- 03: Physics (Wave & Optics) -->
        <g data-ssc-branch="2" opacity="0.4">
          <path d="M 234 114 Q 254 70 274 114 T 314 114" fill="none" stroke="#6C3FD1" stroke-width="2.2" />
          <line x1="230" y1="114" x2="318" y2="114" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 3" />
          <text x="252" y="64" fill="#6C3FD1" font-size="9.5" font-weight="800" font-family="'Manrope', sans-serif">PHYSICS</text>
        </g>

        <!-- 04: Chemistry (Atomic Shell & Hexagon) -->
        <g data-ssc-branch="3" opacity="0.4">
          <polygon points="366,76 392,91 392,121 366,136 340,121 340,91" fill="none" stroke="#16366B" stroke-width="2" />
          <circle cx="366" cy="106" r="10" fill="none" stroke="#087E8B" stroke-width="1.3" />
          <text x="336" y="160" fill="#16366B" font-size="9.5" font-weight="800" font-family="'Manrope', sans-serif">CHEMISTRY</text>
        </g>
      </svg>

      <div class="proto-hsc-motif-tabs" style="grid-template-columns: repeat(2, 1fr);" role="tablist" aria-label="Highlight SSC Subject">
        ${subjects.map((s, idx) => `
          <button
            type="button"
            class="proto-hsc-motif-btn"
            role="tab"
            aria-selected="${idx === 0}"
            data-ssc-tab="${idx}"
          >${s.name}</button>
        `).join('')}
      </div>

      <p class="text-small text-muted mt-3 mb-0" id="protoSscMotifNote" aria-live="polite" style="line-height: 1.55;">
        <strong style="color: var(--color-navy);">${subjects[0].name}:</strong> ${subjects[0].focus}
      </p>
    </div>
  `;
}

export function renderSscProgramPage(): string {
  const c = SSC_PROGRAM_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  return `
    <main id="main-content" class="proto-hsc">
      <!-- 1. Asymmetric Editorial SSC Hero -->
      <section class="proto-hsc-hero">
        <div class="container">
          <div class="proto-hsc-hero-grid">
            <div>
              <span class="text-label" style="color: var(--color-navy); display: inline-block; margin-bottom: 10px;">
                ${c.hero.eyebrow}
              </span>
              <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
              <p class="text-lead mb-6" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
                ${c.hero.positioning}
              </p>
              <div class="flex gap-4 flex-wrap">
                <a href="/admission?prog=ssc" class="btn btn-primary btn-lg" data-route="/admission?prog=ssc" ${isBn ? 'lang="bn"' : ''}>
                  ${isBn ? bn.global.applyCta : 'Apply for SSC Batch'} &rarr;
                </a>
                <a href="/system" class="btn btn-secondary btn-lg" data-route="/system" ${isBn ? 'lang="bn"' : ''}>
                  ${isBn ? bn.global.exploreSystemCta : 'Explore Our System'}
                </a>
              </div>
            </div>

            <div>
              ${renderSscSubjectSvg()}
            </div>
          </div>
        </div>
      </section>

      <!-- 2. 4-Subject Syllabus Mastery -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 28px;">
            <span class="text-label" style="color: var(--color-teal-dark);">SUBJECT FOCUS</span>
            <h2 class="text-h2 mt-2 mb-0" style="color: var(--color-ink);">Comprehensive 4-Subject Syllabus Mastery</h2>
          </div>

          <div class="proto-hsc-subject-grid">
            <div class="flex flex-col gap-4">
              ${c.subjects.map((s, idx) => `
                <div
                  class="proto-hsc-subject-row ${idx === 0 ? 'is-active' : ''}"
                  data-ssc-subject-row="${idx}"
                  style="border-left-color: ${idx === 0 ? 'var(--color-navy)' : idx === 1 ? 'var(--color-teal)' : idx === 2 ? 'var(--color-purple)' : 'var(--color-navy-light)'};"
                >
                  <span class="text-label tabular-nums" style="color: var(--color-teal-dark); display: block; margin-bottom: 4px;">
                    SUBJECT 0${idx + 1}
                  </span>
                  <h3 class="text-h3" style="font-size: 20px; color: var(--color-ink); margin: 0 0 6px 0;">${s.name}</h3>
                  <p class="text-body text-muted" style="margin: 0; line-height: 1.65;">${s.focus}</p>
                </div>
              `).join('')}
            </div>

            <div>
              <div style="padding: 24px; background: #FAFBFD; border: 1px solid var(--color-border); border-radius: var(--radius-md);">
                <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 6px;">TARGET COHORT</span>
                <p class="text-h3 mb-3" style="color: var(--color-ink); font-size: 19px;">${c.hero.target}</p>
                <p class="text-small text-muted mb-3" style="line-height: 1.6;">
                  <strong>Locations:</strong> ${c.batchLocations.locations}
                </p>
                <p class="text-small text-muted mb-0" style="line-height: 1.6;">
                  <strong>Batches:</strong> ${c.batchLocations.batches}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Teaching Method & Student Fit Diptych -->
      <section class="proto-section">
        <div class="container">
          <div class="proto-diptych">
            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-teal-dark);">TEACHING METHOD</span>
              <h2 class="text-h2 mt-2 mb-4" style="color: var(--color-ink);">${c.methodology.headline}</h2>
              <ul class="flex flex-col gap-3" style="padding-left: 0; list-style: none; margin: 0;">
                ${c.methodology.points.map(p => `
                  <li class="text-body text-muted" style="display: flex; gap: 10px; line-height: 1.6;">
                    <span style="color: var(--color-teal-dark); font-weight: 800;" aria-hidden="true">&bull;</span>
                    <span>${p}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-purple);">STUDENT PROFILE</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">${c.studentFit.headline}</h2>
              <p class="text-body text-muted mb-4" style="line-height: 1.7;">${c.studentFit.text}</p>
              <div style="padding: 16px; background: #FAFBFD; border-left: 3px solid var(--color-navy); border-radius: var(--radius-sm);">
                <p class="text-small mb-0" style="font-weight: 600; color: var(--color-ink); line-height: 1.6;">
                  Note: Prior weak marks do not disqualify a student. Sincerity and active participation in class debugging sessions are the sole prerequisites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Class Structure for SSC (BATCHES Ledger) -->
      <section class="proto-section" style="background: #FFFFFF; border-top: 1px solid var(--color-border);">
        <div class="container">
          <div class="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <span class="text-label" style="color: var(--color-navy);">BATCH &amp; LOCATION SPECS</span>
              <h2 class="text-h2 mt-2 mb-1" style="color: var(--color-ink);">Class Structure for SSC</h2>
              <p class="text-body text-muted mb-0">${c.batchLocations.batches}</p>
            </div>
            <a href="/admission?prog=ssc" class="btn btn-primary btn-sm" data-route="/admission?prog=ssc" style="white-space: nowrap; flex-shrink: 0;">
              Apply for SSC Batch &rarr;
            </a>
          </div>

          <div class="proto-hsc-cohort-grid">
            ${BATCHES.map((b, idx) => `
              <div class="proto-hsc-cohort-cell">
                <div>
                  <span class="text-label tabular-nums" style="color: ${idx % 2 === 0 ? 'var(--color-navy)' : 'var(--color-teal-dark)'}; display: block; margin-bottom: 6px;">
                    SSC COHORT 0${idx + 1}
                  </span>
                  <h3 class="text-h3" style="font-size: 20px; margin: 0 0 6px 0; color: var(--color-ink);">Batch ${b.name}</h3>
                  <p class="text-small text-muted tabular-nums mb-2" style="font-weight: 700;">Max ${b.maxStudents} Students</p>
                  <p class="text-small tabular-nums mb-1" style="color: var(--color-ink); font-weight: 600;">${b.scheduleStatus}</p>
                  <p class="text-small text-muted mb-0" style="font-size: 12.5px;">${b.locations.join(' &bull; ')}</p>
                </div>
                <a href="/admission?prog=ssc" class="btn btn-secondary btn-sm w-full" data-route="/admission?prog=ssc">
                  Select Batch ${b.name} &rarr;
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Final CTA -->
      <section class="proto-section section-dark text-center" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">Build a Strong Foundation for SSC</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">Reserve your place in a 15-student batch.</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission?prog=ssc" class="btn btn-primary btn-lg" data-route="/admission?prog=ssc">
              Apply for SSC Admission &rarr;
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

export function bindSscProgramEvents(): () => void {
  const root = document.getElementById('protoSscMotif');
  if (!root) return () => {};

  const subjects = SSC_PROGRAM_CONTENT.subjects;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-ssc-tab]'));
  const noteEl = document.getElementById('protoSscMotifNote');
  const branches = Array.from(root.querySelectorAll<SVGGElement>('[data-ssc-branch]'));
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-ssc-subject-row]'));
  let activeIdx = 0;

  const selectSubject = (idx: number, moveFocus = false) => {
    activeIdx = (idx + subjects.length) % subjects.length;
    const item = subjects[activeIdx];

    tabs.forEach((btn, i) => {
      const selected = i === activeIdx;
      btn.setAttribute('aria-selected', String(selected));
      if (selected && moveFocus) btn.focus();
    });

    branches.forEach(g => {
      const bIdx = Number(g.getAttribute('data-ssc-branch'));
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
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ssc-tab]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-ssc-tab'));
    if (!Number.isNaN(idx)) selectSubject(idx);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ssc-tab]');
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
