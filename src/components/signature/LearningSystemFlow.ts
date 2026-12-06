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

export function renderHomeLearningLoopPreview(): string {
  const steps = HOME_CONTENT.learningSystem.steps;
  const first = steps[0];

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

      <!-- Synchronized Live Stage Inspector -->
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
  `;
}

export function bindHomeLearningLoopEvents(): () => void {
  const root = document.getElementById('protoLoopExplorer');
  if (!root) return () => {};

  const steps = HOME_CONTENT.learningSystem.steps;
  let activeIndex = 0;

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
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
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-loop-step]');
    if (!btn) return;
    const idx = tabs.indexOf(btn);
    if (idx !== -1) selectIndex(idx);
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
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  return () => {
    root.removeEventListener('click', onTabClick);
    root.removeEventListener('keydown', onTabKeyDown);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
  };
}
