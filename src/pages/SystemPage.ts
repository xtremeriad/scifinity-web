/* ==========================================================================
   PAGE 03 — OUR SYSTEM VIEW CONTROLLER (PHASE 3.2 PROTOTYPE 2)
   Implements 5 interactive signature experiences + Sticky Left-Rail 14 Mechanisms
   Preserves all approved copy, mechanisms & existing approved Bengali headings/CTAs
   ========================================================================== */

import { SYSTEM_CONTENT } from '../content/en/system.ts';
import { HOME_CONTENT } from '../content/en/home.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { renderLearningEngineVisual, bindLearningEngineEvents } from '../components/signature/LearningEngineVisual.ts';
import { renderHomeLearningLoopPreview, bindHomeLearningLoopEvents } from '../components/signature/LearningSystemFlow.ts';
import { renderSemicircularClassroom, bindSystemClassroomEvents } from '../components/signature/SemicircularClassroom.ts';
import { renderDebuggingFlow, bindSystemDebugEvents } from '../components/signature/DebuggingFlow.ts';
import { renderSystemBridgeExperience, bindSystemBridgeEvents } from '../components/signature/TenMinuteBridge.ts';
import { store } from '../state/store.ts';

export function renderSystemPage(): string {
  const c = SYSTEM_CONTENT;
  const h = HOME_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  const phaseOneMilestones = h.developmentPath.milestones.slice(0, 4);
  const phaseTwoMilestones = h.developmentPath.milestones.slice(4, 8);

  const mechanismGroup = (numStr: string): string => {
    const n = Number(numStr);
    if (n <= 4 || n === 13) return 'mindset';
    if (n >= 5 && n <= 9) return 'classroom';
    return 'diagnosis';
  };

  return `
    <main id="main-content" class="proto-system">
      <!-- ==================================================================
           1. Asymmetric Learning Engine Hero
           ================================================================== -->
      <section class="proto-sys-hero">
        <div class="container">
          <div class="proto-sys-hero-grid">
            <div>
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 12px;">${c.hero.eyebrow}</span>
              <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
              <p class="text-lead mb-6" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">${c.hero.supporting}</p>
              <div class="flex gap-2 flex-wrap" aria-label="Jump to system sections">
                <button type="button" class="btn btn-secondary btn-sm" data-sys-jump="sysLoop">9-Stage Loop &darr;</button>
                <button type="button" class="btn btn-secondary btn-sm" data-sys-jump="sysClassroom">Semicircle &darr;</button>
                <button type="button" class="btn btn-secondary btn-sm" data-sys-jump="sysDebug">Debug Loop &darr;</button>
                <button type="button" class="btn btn-secondary btn-sm" data-sys-jump="sysBridge">10-Min Bridge &darr;</button>
              </div>
            </div>

            <div>
              ${renderLearningEngineVisual()}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. Signature Experience 1: Nine-Stage Learning Loop Explorer
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysLoop" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: var(--color-teal-dark);">${h.learningSystem.eyebrow}</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.home.learningSystemHeadline : h.learningSystem.headline}
            </h2>
            <p class="text-lead text-muted" style="margin: 0;">${h.learningSystem.description}</p>
          </div>

          ${renderHomeLearningLoopPreview({ showOrbital: true })}
        </div>
      </section>

      <!-- ==================================================================
           3. Signature Experience 2: 15-Student Semicircular Classroom
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysClassroom">
        <div class="container">
          ${renderSemicircularClassroom()}
        </div>
      </section>

      <!-- ==================================================================
           4. Signature Experience 3: Engineering Debugging Loop
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysDebug" style="background: #FFFFFF; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
        <div class="container">
          ${renderDebuggingFlow()}
        </div>
      </section>

      <!-- ==================================================================
           5. Signature Experience 4: The Ten-Minute Bridge
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysBridge">
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: var(--color-purple);">CONTINUOUS SYNTHESIS &bull; ${h.tenMinuteBridge.eyebrow}</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.home.bridgeHeadline : 'The 10-Minute Bridge Mechanism'}
            </h2>
            <p class="text-lead text-muted" style="margin: 0;">
              Connecting past prerequisite intuition, today’s board lesson, and future competitive entrance requirements in every class.
            </p>
          </div>

          ${renderSystemBridgeExperience()}
        </div>
      </section>

      <!-- ==================================================================
           6. Signature Experience 5: Student Development Path & Lifecycle Spine
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysDevelopment" style="background: #FFFFFF; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 28px;">
            <span class="text-label" style="color: var(--color-navy);">${h.developmentPath.eyebrow} &bull; ${c.developmentCycle.eyebrow}</span>
            <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);">${h.developmentPath.headline}</h2>
            <p class="text-lead text-muted" style="margin: 0;">${h.developmentPath.description}</p>
          </div>

          <div class="proto-dev-ladder">
            <div class="proto-dev-phase">
              <span class="text-label tabular-nums" style="color: var(--color-teal-dark);">PHASE I &bull; STEPS 01–04</span>
              <h3 class="text-h3 mt-1 mb-1" style="color: var(--color-ink);">Foundation &amp; Awareness</h3>
              <div class="proto-dev-spine">
                ${phaseOneMilestones.map((m, idx) => `
                  <div>
                    <span class="text-label tabular-nums" style="color: var(--color-navy);">0${idx + 1}</span>
                    <div style="font-size: 16px; font-weight: 700; color: var(--color-ink);">${m}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="proto-dev-phase">
              <span class="text-label tabular-nums" style="color: var(--color-purple);">PHASE II &bull; STEPS 05–08</span>
              <h3 class="text-h3 mt-1 mb-1" style="color: var(--color-ink);">Autonomous Mastery</h3>
              <div class="proto-dev-spine" style="border-left-color: var(--color-purple);">
                ${phaseTwoMilestones.map((m, idx) => `
                  <div>
                    <span class="text-label tabular-nums" style="color: var(--color-purple);">0${idx + 5}</span>
                    <div style="font-size: 16px; font-weight: 700; color: var(--color-ink);">${m}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Unified 5-Stage Student Lifecycle Spine -->
          <div class="proto-sys-lifecycle-wrap">
            <h3 class="text-h3 mb-4" style="color: var(--color-ink);">${c.developmentCycle.headline}</h3>
            <div class="proto-sys-lifecycle-spine">
              ${c.developmentCycle.stages.map((st, i) => `
                <div class="proto-sys-lifecycle-node">
                  <span class="text-label tabular-nums" style="color: var(--color-teal-dark);">STAGE 0${i + 1}</span>
                  <h4 class="text-h4 mt-1 mb-1" style="font-size: 16px; color: var(--color-ink);">${st.name}</h4>
                  <p class="text-small text-muted" style="margin: 0; line-height: 1.5;">${st.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           7. 14 Foundational Mechanisms (Sticky Rail + Non-Destructive Filter)
           ================================================================== -->
      <section class="proto-section proto-reveal" id="sysMechanisms">
        <div class="container">
          <div class="proto-editorial-split">
            <div class="proto-sticky-rail">
              <span class="text-label" style="color: var(--color-navy);">FOUNDATIONAL MECHANISMS</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">How We Mentor Every Day</h2>
              <p class="text-body text-muted mb-4" style="max-width: 340px;">
                All 14 day-to-day pedagogical principles governing classroom questioning, explanation, homework review, and guardian partnership.
              </p>

              <div class="proto-mech-filters" role="tablist" aria-label="Filter foundational mechanisms by phase">
                <button type="button" class="proto-mech-filter-btn" role="tab" aria-selected="true" data-mech-filter="all">All (14)</button>
                <button type="button" class="proto-mech-filter-btn" role="tab" aria-selected="false" data-mech-filter="mindset">Inquiry &amp; Mindset</button>
                <button type="button" class="proto-mech-filter-btn" role="tab" aria-selected="false" data-mech-filter="classroom">Class Practice</button>
                <button type="button" class="proto-mech-filter-btn" role="tab" aria-selected="false" data-mech-filter="diagnosis">Diagnosis &amp; Home</button>
              </div>
            </div>

            <div class="proto-pillar-list" id="protoMechanismsList">
              ${c.sections.map((sec) => `
                <div class="proto-pillar-row" data-mech-group="${mechanismGroup(sec.number)}">
                  <span class="text-label tabular-nums" style="color: var(--color-teal-dark); padding-top: 4px;">${sec.number}</span>
                  <div>
                    <h3 class="text-h3" style="font-size: 19px; margin: 0 0 6px 0; color: var(--color-ink);">${sec.title}</h3>
                    <p class="text-body text-muted" style="margin: 0; max-width: var(--measure-prose);">${sec.description}</p>
                    ${sec.flow ? `
                      <div class="mt-3 p-3" style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm);">
                        <span class="text-label" style="font-size: 10px; display: block; margin-bottom: 4px; color: var(--color-navy);">Sequence Flow:</span>
                        <div class="flex items-center gap-2 flex-wrap text-small" style="font-weight: 700; color: var(--color-ink);">
                          ${sec.flow.map((f, i) => `<span>${f}</span>${i < sec.flow!.length - 1 ? '<span style="color: var(--color-teal-dark);">&rarr;</span>' : ''}`).join('')}
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           8. System CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">${c.cta.headline}</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">${c.cta.description}</p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.cta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.cta.primary.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.exploreProgramsCta : c.cta.primary.label} &rarr;
            </a>
            <a href="${c.cta.secondary.route}" class="btn btn-outline-white btn-lg" data-route="${c.cta.secondary.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.applyCta : c.cta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}

export function bindSystemPageInteractions(): () => void {
  const cleanEngine = bindLearningEngineEvents();
  const cleanLoop = bindHomeLearningLoopEvents();
  const cleanClassroom = bindSystemClassroomEvents();
  const cleanDebug = bindSystemDebugEvents();
  const cleanBridge = bindSystemBridgeEvents();

  // Hero jump pill buttons
  const onHeroJumpClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-sys-jump]');
    if (!btn) return;
    const targetId = btn.getAttribute('data-sys-jump');
    const el = targetId ? document.getElementById(targetId) : null;
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };
  document.addEventListener('click', onHeroJumpClick);

  // Non-destructive 14 Mechanisms Phase Filtering
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-mech-filter]'));
  const mechRows = Array.from(document.querySelectorAll<HTMLElement>('#protoMechanismsList [data-mech-group]'));
  const onFilterClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mech-filter]');
    if (!btn) return;
    const filter = btn.getAttribute('data-mech-filter') || 'all';
    filterBtns.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
    mechRows.forEach(row => {
      const match = filter === 'all' || row.getAttribute('data-mech-group') === filter;
      row.hidden = !match;
    });
  };
  filterBtns.forEach(b => b.addEventListener('click', onFilterClick));

  // Shared IntersectionObserver for .proto-reveal sections
  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('.proto-system .proto-reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer: IntersectionObserver | null = null;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach(el => el.classList.add('is-visible'));
  } else {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    revealNodes.forEach(el => observer?.observe(el));
  }

  return () => {
    cleanEngine();
    cleanLoop();
    cleanClassroom();
    cleanDebug();
    cleanBridge();
    document.removeEventListener('click', onHeroJumpClick);
    filterBtns.forEach(b => b.removeEventListener('click', onFilterClick));
    observer?.disconnect();
  };
}
