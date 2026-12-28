/* ==========================================================================
   SIGNATURE COMPONENT: THE 9-STAGE SCIFINITY LEARNING SYSTEM
   Source: 02_HOME, 04_OUR_SYSTEM, 15_GLOBAL_SHELL
   Preserves renderLearningSystemFlow() untouched for /system;
   adds Prototype 1 interactive explorer for Homepage (/).
   ========================================================================== */

import { HOME_CONTENT } from '../../content/en/home.ts';

export function renderLearningSystemFlow(): string {
  const steps = HOME_CONTENT.learningSystem.steps;

  return `
    <div class="learning-flow-container" style="margin-top: var(--space-7);">
      ${steps.map((s, idx) => `
        <div class="flow-step-card ${idx === 0 ? 'selected' : ''}" data-step="${s.step}" onclick="document.querySelectorAll('.flow-step-card').forEach(c => c.classList.remove('selected')); this.classList.add('selected');">
          <div class="flex items-center justify-between mb-2">
            <span class="badge ${idx === 0 ? 'badge-primary' : 'badge-neutral'}">Stage ${s.step}</span>
          </div>
          <h3 class="text-h4" style="font-size: 16.5px; margin: 0 0 6px 0; color: var(--color-ink);">${s.title}</h3>
          <p class="text-small text-muted" style="margin: 0; line-height: 1.5; font-size: 13px;">${s.desc}</p>
        </div>
      `).join('')}
    </div>
  `;
}

export interface LearningLoopOptions {
  showOrbital?: boolean;
}

const ORBIT_CX = 170;
const ORBIT_CY = 128;
const ORBIT_R = 92;
const ORBIT_CIRCUMFERENCE = Number((2 * Math.PI * ORBIT_R).toFixed(2));

export function renderHomeLearningLoopPreview(options: LearningLoopOptions = {}): string {
  const steps = HOME_CONTENT.learningSystem.steps;
  const first = steps[0];
  const showOrbital = Boolean(options.showOrbital);

  const orbitalMarkup = showOrbital
    ? `
      <div class="proto-sys-orbital-wrap">
        <svg viewBox="0 0 340 256" width="100%" role="group" aria-label="Nine-Stage Orbital Learning Loop" style="max-width: 340px; height: auto; display: block; margin: 0 auto;">
          <title>Nine-Stage Orbital Learning Loop</title>
          <g aria-hidden="true">
            <circle cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="${ORBIT_R}" fill="none" stroke="#E2E8F0" stroke-width="2" />
            <circle
              id="protoLoopOrbitArc"
              cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="${ORBIT_R}"
              fill="none"
              stroke="#087E8B"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-dasharray="${ORBIT_CIRCUMFERENCE}"
              stroke-dashoffset="${(ORBIT_CIRCUMFERENCE * (1 - 1 / steps.length)).toFixed(2)}"
              transform="rotate(-90 ${ORBIT_CX} ${ORBIT_CY})"
              style="transition: stroke-dashoffset 280ms cubic-bezier(0.22, 1, 0.36, 1);"
            />
            <circle cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="34" fill="#16366B" />
            <text x="${ORBIT_CX}" y="${ORBIT_CY - 3}" fill="#FFFFFF" font-size="9.5" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">9-STAGE</text>
            <text x="${ORBIT_CX}" y="${ORBIT_CY + 10}" fill="#93C5FD" font-size="9" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">LOOP</text>
          </g>
          ${steps.map((s, idx) => {
            const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / steps.length;
            const nx = Number((ORBIT_CX + ORBIT_R * Math.cos(angle)).toFixed(1));
            const ny = Number((ORBIT_CY + ORBIT_R * Math.sin(angle)).toFixed(1));
            const active = idx === 0;
            return `
              <g
                class="proto-orbital-node ${active ? 'active' : ''}"
                data-orbital-idx="${idx}"
                tabindex="0"
                role="button"
                aria-label="Stage ${s.step}: ${s.title}"
                aria-pressed="${active}"
              >
                <circle class="proto-svg-focus-ring" cx="${nx}" cy="${ny}" r="18" fill="none" stroke="#087E8B" stroke-width="2.5" stroke-dasharray="3 2" aria-hidden="true" />
                <circle cx="${nx}" cy="${ny}" r="13.5" fill="${active ? '#16366B' : '#FFFFFF'}" stroke="${active ? '#16366B' : '#087E8B'}" stroke-width="2" data-orbital-circle="${idx}" aria-hidden="true" />
                <text x="${nx}" y="${ny + 3.5}" fill="${active ? '#FFFFFF' : '#16366B'}" font-size="9.5" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif" data-orbital-text="${idx}" aria-hidden="true">${s.step}</text>
              </g>
            `;
          }).join('')}
        </svg>
      </div>
    `
    : '';

  return `
    <div id="protoLoopExplorer" style="margin-top: 28px;">
      <!-- Progress Bar Indicator -->
      <div class="proto-sys-loop-progress" aria-hidden="true">
        <div class="proto-sys-loop-bar" id="protoLoopBar" style="width: 11.11%;"></div>
      </div>

      <!-- 9-Stage Horizontal / Mobile Snap-Scroll Stepper -->
      <div class="proto-loop-tablist" role="tablist" aria-label="9-Stage SCIFINITY Learning Loop">
        ${steps.map((s, idx) => `
          <button
            type="button"
            class="proto-loop-tab"
            role="tab"
            id="loop-tab-${s.step}"
            aria-selected="${idx === 0}"
            aria-controls="protoLoopInspector"
            tabindex="${idx === 0 ? '0' : '-1'}"
            data-loop-step="${s.step}"
          >
            <span class="proto-loop-tab-num tabular-nums">STAGE ${s.step}</span>
            <span class="proto-loop-tab-title">${s.title}</span>
          </button>
        `).join('')}
      </div>

      <!-- Synchronized Live Stage Inspector + Optional Orbital Ring -->
      <div class="${showOrbital ? 'proto-sys-loop-layout' : ''}">
        ${orbitalMarkup}
        <div
          class="proto-loop-inspector"
          id="protoLoopInspector"
          role="tabpanel"
          aria-labelledby="loop-tab-${first.step}"
          aria-live="polite"
        >
        <div>
          <span class="text-label tabular-nums" id="protoLoopEyebrow" style="color: var(--color-teal-dark);">STAGE ${first.step} OF 09</span>
          <h3 class="text-h3 mt-1 mb-2" id="protoLoopTitle" style="color: var(--color-ink);">${first.title}</h3>
          <p class="text-lead" id="protoLoopDesc" style="margin: 0; color: var(--color-text-secondary); max-width: 660px;">${first.desc}</p>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-secondary btn-sm" id="protoLoopPrev" aria-label="Previous stage">&larr; Prev</button>
          <button type="button" class="btn btn-secondary btn-sm" id="protoLoopNext" aria-label="Next stage">Next &rarr;</button>
        </div>
        </div>
      </div>
    </div>
  `;
}

export function bindHomeLearningLoopEvents(): () => void {
  const root = document.getElementById('protoLoopExplorer');
  if (!root) return () => {};

  const steps = HOME_CONTENT.learningSystem.steps;
  let activeIndex = 0;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const orbitalNodes = Array.from(root.querySelectorAll<HTMLElement>('[data-orbital-idx]'));
  const orbitArc = document.getElementById('protoLoopOrbitArc');
  const inspector = document.getElementById('protoLoopInspector');
  const barEl = document.getElementById('protoLoopBar');
  const eyebrowEl = document.getElementById('protoLoopEyebrow');
  const titleEl = document.getElementById('protoLoopTitle');
  const descEl = document.getElementById('protoLoopDesc');
  const prevBtn = document.getElementById('protoLoopPrev');
  const nextBtn = document.getElementById('protoLoopNext');

  const selectIndex = (nextIdx: number, moveFocus = false) => {
    activeIndex = (nextIdx + steps.length) % steps.length;
    const item = steps[activeIndex];

    tabs.forEach((tab, idx) => {
      const selected = idx === activeIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    orbitalNodes.forEach((node, idx) => {
      const selected = idx === activeIndex;
      node.classList.toggle('active', selected);
      node.setAttribute('aria-pressed', String(selected));
      const circle = node.querySelector(`[data-orbital-circle="${idx}"]`);
      const text = node.querySelector(`[data-orbital-text="${idx}"]`);
      if (circle) {
        circle.setAttribute('fill', selected ? '#16366B' : '#FFFFFF');
        circle.setAttribute('stroke', selected ? '#16366B' : '#087E8B');
      }
      if (text) {
        text.setAttribute('fill', selected ? '#FFFFFF' : '#16366B');
      }
    });

    if (orbitArc) {
      const offset = ORBIT_CIRCUMFERENCE * (1 - (activeIndex + 1) / steps.length);
      orbitArc.setAttribute('stroke-dashoffset', offset.toFixed(2));
    }

    if (barEl) {
      barEl.style.width = `${(((activeIndex + 1) / steps.length) * 100).toFixed(2)}%`;
    }
    if (inspector) {
      inspector.setAttribute('aria-labelledby', `loop-tab-${item.step}`);
    }
    if (eyebrowEl) eyebrowEl.textContent = `STAGE ${item.step} OF 09`;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
  };

  const onTabClick = (e: Event) => {
    const orbitalBtn = (e.target as HTMLElement).closest<HTMLElement>('[data-orbital-idx]');
    if (orbitalBtn) {
      const idx = Number(orbitalBtn.getAttribute('data-orbital-idx'));
      if (!Number.isNaN(idx)) selectIndex(idx);
      return;
    }
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-loop-step]');
    if (!btn) return;
    const idx = tabs.indexOf(btn);
    if (idx !== -1) selectIndex(idx);
  };

  const onOrbitalKeyDown = (e: KeyboardEvent) => {
    const node = (e.target as HTMLElement).closest<HTMLElement>('[data-orbital-idx]');
    if (!node) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const idx = Number(node.getAttribute('data-orbital-idx'));
      if (!Number.isNaN(idx)) selectIndex(idx);
    }
  };

  const onTabKeyDown = (e: KeyboardEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]');
    if (!btn) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectIndex(activeIndex + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectIndex(activeIndex - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectIndex(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectIndex(steps.length - 1, true);
    }
  };

  const onPrev = () => selectIndex(activeIndex - 1);
  const onNext = () => selectIndex(activeIndex + 1);

  root.addEventListener('click', onTabClick);
  root.addEventListener('keydown', onTabKeyDown);
  root.addEventListener('keydown', onOrbitalKeyDown);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  return () => {
    root.removeEventListener('click', onTabClick);
    root.removeEventListener('keydown', onTabKeyDown);
    root.removeEventListener('keydown', onOrbitalKeyDown);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
  };
}
