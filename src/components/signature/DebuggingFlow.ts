/* ==========================================================================
   SIGNATURE COMPONENT: DEBUGGING ERROR FLOW
   Phase 3.2 Prototype 2 — Interactive 5-Stage Engineering Debugging Loop
   ========================================================================== */

const DEBUG_STAGES = [
  {
    num: '01',
    title: '1. Independent Attempt',
    desc: 'Student tackles a non-routine problem without premature coaching.',
    signal: 'Establishes baseline reasoning before external hints mask gaps.'
  },
  {
    num: '02',
    title: '2. Error Detection',
    desc: 'Calculation or conceptual derailment is observed during work.',
    signal: 'Treats every slip as observable data rather than personal failure.'
  },
  {
    num: '03',
    title: '3. Root Cause Isolation',
    desc: 'Mentor questions the student to find the exact line where reasoning failed.',
    signal: 'Distinguishes an arithmetic slip from a broken physical or logical assumption.'
  },
  {
    num: '04',
    title: '4. Conceptual Correction',
    desc: 'Re-deriving the underlying principle behind the breakdown.',
    signal: 'Rebuilds the formula from first principles so the fix transfers to new problems.'
  },
  {
    num: '05',
    title: '5. Diagnostic Retry',
    desc: 'Student re-solves the original problem and a fresh variant independently.',
    signal: 'Verifies durable mastery through unassisted execution.'
  }
];

export function renderDebuggingFlow(): string {
  const first = DEBUG_STAGES[0];

  return `
    <div id="protoDebugFlow" style="background: #FFFFFF; border: 1px solid var(--color-border); border-left: 4px solid var(--color-navy); border-radius: var(--radius-lg); padding: 32px; box-shadow: var(--shadow-lvl1);">
      <span class="text-label" style="color: var(--color-teal-dark);">ERROR MECHANICS &bull; 5-STAGE LOOP</span>
      <h2 class="text-h2 mt-2 mb-2" style="color: var(--color-ink);">
        The Engineering Debugging Loop for Mistakes
      </h2>
      <p class="text-lead text-muted mb-6" style="max-width: 720px; line-height: 1.65;">
        When an engineering system fails, you don't guess—you isolate the faulty component. We treat student errors with the same objective precision.
      </p>

      <!-- 5-Stage Interactive Selector -->
      <div class="proto-debug-stepper" role="tablist" aria-label="Engineering Debugging Loop Stages">
        ${DEBUG_STAGES.map((st, idx) => `
          <button
            type="button"
            class="proto-debug-btn"
            role="tab"
            id="debug-tab-${st.num}"
            aria-selected="${idx === 0}"
            aria-controls="protoDebugPanel"
            tabindex="${idx === 0 ? '0' : '-1'}"
            data-debug-idx="${idx}"
          >
            <span class="text-label tabular-nums" style="display: block; margin-bottom: 4px; color: ${idx === 0 ? '#93C5FD' : 'var(--color-teal-dark)'};">STEP ${st.num}</span>
            <span style="font-size: 14px; font-weight: 700; display: block; line-height: 1.3;">${st.title}</span>
          </button>
        `).join('')}
      </div>

      <!-- Synchronized Diagnostic Detail Panel -->
      <div
        id="protoDebugPanel"
        role="tabpanel"
        aria-labelledby="debug-tab-${first.num}"
        aria-live="polite"
        style="padding: 22px 24px; background: #FAFBFD; border: 1px solid var(--color-border); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap;"
      >
        <div style="max-width: 660px;">
          <span class="text-label tabular-nums" id="protoDebugEyebrow" style="color: var(--color-navy);">DIAGNOSTIC STEP ${first.num} OF 05</span>
          <h3 class="text-h3 mt-1 mb-2" id="protoDebugTitle" style="color: var(--color-ink);">${first.title}</h3>
          <p class="text-body" id="protoDebugDesc" style="margin: 0 0 8px 0; color: var(--color-ink);">${first.desc}</p>
          <p class="text-small text-muted" id="protoDebugSignal" style="margin: 0;"><strong>Diagnostic Purpose:</strong> ${first.signal}</p>
        </div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-secondary btn-sm" id="protoDebugPrev">&larr; Prev</button>
          <button type="button" class="btn btn-secondary btn-sm" id="protoDebugNext">Next &rarr;</button>
        </div>
      </div>
    </div>
  `;
}

export function bindSystemDebugEvents(): () => void {
  const root = document.getElementById('protoDebugFlow');
  if (!root) return () => {};

  let activeIdx = 0;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panel = document.getElementById('protoDebugPanel');
  const eyebrowEl = document.getElementById('protoDebugEyebrow');
  const titleEl = document.getElementById('protoDebugTitle');
  const descEl = document.getElementById('protoDebugDesc');
  const signalEl = document.getElementById('protoDebugSignal');
  const prevBtn = document.getElementById('protoDebugPrev');
  const nextBtn = document.getElementById('protoDebugNext');

  const selectStage = (idx: number, moveFocus = false) => {
    activeIdx = (idx + DEBUG_STAGES.length) % DEBUG_STAGES.length;
    const item = DEBUG_STAGES[activeIdx];

    tabs.forEach((tab, i) => {
      const selected = i === activeIdx;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      const stepLabel = tab.querySelector<HTMLElement>('.text-label');
      if (stepLabel) {
        stepLabel.style.color = selected ? '#93C5FD' : 'var(--color-teal-dark)';
      }
      if (selected && moveFocus) tab.focus();
    });

    if (panel) panel.setAttribute('aria-labelledby', `debug-tab-${item.num}`);
    if (eyebrowEl) eyebrowEl.textContent = `DIAGNOSTIC STEP ${item.num} OF 05`;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (signalEl) signalEl.innerHTML = `<strong>Diagnostic Purpose:</strong> ${item.signal}`;
  };

  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-debug-idx]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-debug-idx'));
    if (!Number.isNaN(idx)) selectStage(idx);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]');
    if (!btn) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectStage(activeIdx + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectStage(activeIdx - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectStage(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectStage(DEBUG_STAGES.length - 1, true);
    }
  };

  const onPrev = () => selectStage(activeIdx - 1);
  const onNext = () => selectStage(activeIdx + 1);

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
  };
}
