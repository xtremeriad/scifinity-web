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
      <p class="text-lead text-muted mb-5" style="max-width: 720px; line-height: 1.65;">
        When an engineering system fails, you don't guess—you isolate the faulty component. We treat student errors with the same objective precision.
      </p>

      <!-- 5-Node Diagnostic Signal Trace SVG -->
      <div class="proto-debug-trace-wrap mb-5">
        <svg viewBox="0 0 600 84" width="100%" role="img" aria-label="Five-stage diagnostic signal trace from independent attempt to verified retry" style="max-width: 600px; height: auto; display: block; margin: 0 auto;">
          <line x1="60" y1="36" x2="540" y2="36" stroke="#E2E8F0" stroke-width="2.5" stroke-linecap="round" />
          <line id="protoDebugTraceLine" x1="60" y1="36" x2="60" y2="36" stroke="#087E8B" stroke-width="3" stroke-linecap="round" style="transition: x2 240ms cubic-bezier(0.22, 1, 0.36, 1), stroke 200ms ease;" />
          ${DEBUG_STAGES.map((st, idx) => {
            const nx = 60 + idx * 120;
            const active = idx === 0;
            const nodeColors = ['#16366B', '#B42318', '#6C3FD1', '#087E8B', '#12B76A'];
            const shortLabels = ['Attempt', 'Error', 'Isolate', 'Correct', 'Retry'];
            return `
              <g data-debug-trace-node="${idx}">
                <circle cx="${nx}" cy="36" r="14" fill="${active ? nodeColors[idx] : '#FFFFFF'}" stroke="${nodeColors[idx]}" stroke-width="2" data-debug-trace-circle="${idx}" />
                <text x="${nx}" y="39.5" fill="${active ? '#FFFFFF' : nodeColors[idx]}" font-size="9.5" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif" data-debug-trace-num="${idx}">${st.num}</text>
                <text x="${nx}" y="68" fill="#475467" font-size="10.5" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">${shortLabels[idx]}</text>
              </g>
            `;
          }).join('')}
        </svg>
      </div>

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
  const traceLine = document.getElementById('protoDebugTraceLine');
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

    const nodeColors = ['#16366B', '#B42318', '#6C3FD1', '#087E8B', '#12B76A'];
    if (traceLine) {
      traceLine.setAttribute('x2', String(60 + activeIdx * 120));
      traceLine.setAttribute('stroke', nodeColors[activeIdx] || '#087E8B');
    }
    DEBUG_STAGES.forEach((_, i) => {
      const circle = root.querySelector(`[data-debug-trace-circle="${i}"]`);
      const num = root.querySelector(`[data-debug-trace-num="${i}"]`);
      const reached = i <= activeIdx;
      const current = i === activeIdx;
      if (circle) {
        circle.setAttribute('fill', current ? nodeColors[i] : reached ? '#F0F4FA' : '#FFFFFF');
      }
      if (num) {
        num.setAttribute('fill', current ? '#FFFFFF' : nodeColors[i]);
      }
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
