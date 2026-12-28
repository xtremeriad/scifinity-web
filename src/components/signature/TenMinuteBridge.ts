/* ==========================================================================
   SIGNATURE COMPONENT: THE 10-MINUTE BRIDGE
   Source: 02_HOME, 04_OUR_SYSTEM
   Preserves renderTenMinuteBridge() untouched for /system;
   adds Prototype 1 interactive preview for Homepage (/).
   ========================================================================== */

import { HOME_CONTENT } from '../../content/en/home.ts';

export function renderTenMinuteBridge(): string {
  const parts = HOME_CONTENT.tenMinuteBridge.parts;

  return `
    <div class="bridge-wrapper" style="margin-top: var(--space-7);">
      <div class="bridge-container">
        ${parts.map((p, idx) => `
          <div class="bridge-step ${idx === 1 ? 'active' : ''}">
            <div class="flex items-center justify-between mb-3">
              <span class="bridge-step-number">${p.stage}</span>
              <span class="badge ${idx === 1 ? 'badge-primary' : 'badge-neutral'}">Step 0${idx + 1}</span>
            </div>
            <h3 class="text-h4" style="font-size: 19px; margin-bottom: 6px; color: var(--color-ink);">${p.title}</h3>
            <p class="text-body text-muted" style="font-size: 14.5px; line-height: 1.6; margin: 0;">${p.desc}</p>
          </div>
        `).join('')}
      </div>
      <p class="text-small text-muted mt-5" style="text-align: center; font-style: italic; max-width: 680px; margin-left: auto; margin-right: auto;">
        ${HOME_CONTENT.tenMinuteBridge.note}
      </p>
    </div>
  `;
}

export function renderHomeBridgePreview(): string {
  const parts = HOME_CONTENT.tenMinuteBridge.parts;

  return `
    <div id="protoBridgeTimeline" class="proto-bridge-depth-stage" style="margin-top: 24px;">
      <div class="proto-bridge-grid proto-bridge-depth-grid" role="group" aria-label="10-Minute Bridge Temporal Depth Stack">
        ${parts.map((p, idx) => `
          <button
            type="button"
            class="proto-bridge-btn proto-bridge-plane"
            aria-pressed="${idx === 1}"
            data-bridge-idx="${idx}"
          >
            <div class="flex items-center justify-between mb-3">
              <span class="text-label tabular-nums" style="color: ${idx === 1 ? 'var(--color-teal-dark)' : 'var(--color-navy)'};">${p.stage}</span>
              <span class="text-label tabular-nums" style="color: var(--color-ink-muted);">LAYER 0${idx + 1}</span>
            </div>
            <h3 class="text-h4 mb-2" style="color: var(--color-ink); margin: 0 0 8px 0;">${p.title}</h3>
            <p class="text-body text-muted" style="font-size: 14.5px; line-height: 1.6; margin: 0;">${p.desc}</p>
          </button>
        `).join('')}
      </div>

      <p class="text-small text-muted mt-4" style="font-style: italic; max-width: 680px;">
        ${HOME_CONTENT.tenMinuteBridge.note}
      </p>
    </div>
  `;
}

export function bindHomeBridgeEvents(): () => void {
  const root = document.getElementById('protoBridgeTimeline');
  if (!root) return () => {};

  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-bridge-idx]'));

  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-bridge-idx]');
    if (!btn) return;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  };

  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('click', onClick);
  };
}

export function renderSystemBridgeExperience(): string {
  const parts = HOME_CONTENT.tenMinuteBridge.parts;
  const active = parts[1];

  return `
    <div id="protoSystemBridge" class="proto-bridge-depth-stage" style="margin-top: 28px;">
      <div class="proto-bridge-grid proto-bridge-depth-grid" role="group" aria-label="10-Minute Bridge Interactive Horizons">
        ${parts.map((p, idx) => `
          <button
            type="button"
            class="proto-bridge-btn proto-bridge-plane"
            aria-pressed="${idx === 1}"
            data-sys-bridge-idx="${idx}"
          >
            <div class="flex items-center justify-between mb-3">
              <span class="text-label tabular-nums" style="color: ${idx === 1 ? 'var(--color-teal-dark)' : 'var(--color-navy)'};">${p.stage}</span>
              <span class="text-label tabular-nums" style="color: var(--color-ink-muted);">HORIZON 0${idx + 1}</span>
            </div>
            <h3 class="text-h4 mb-2" style="color: var(--color-ink); margin: 0 0 8px 0;">${p.title}</h3>
            <p class="text-body text-muted" style="font-size: 14.5px; line-height: 1.6; margin: 0;">${p.desc}</p>
          </button>
        `).join('')}
      </div>

      <div id="protoSystemBridgeStatus" aria-live="polite" style="margin-top: 16px; padding: 14px 18px; background: #FFFFFF; border: 1px solid var(--color-border); border-left: 3px solid var(--color-teal); border-radius: var(--radius-sm);">
        <strong style="color: var(--color-navy);">${active.stage} — ${active.title}:</strong>
        <span class="text-body text-muted"> ${active.desc}</span>
      </div>

      <p class="text-small text-muted mt-4" style="font-style: italic; max-width: 680px; margin-bottom: 0;">
        ${HOME_CONTENT.tenMinuteBridge.note}
      </p>
    </div>
  `;
}

export function bindSystemBridgeEvents(): () => void {
  const root = document.getElementById('protoSystemBridge');
  if (!root) return () => {};

  const parts = HOME_CONTENT.tenMinuteBridge.parts;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-sys-bridge-idx]'));
  const statusEl = document.getElementById('protoSystemBridgeStatus');

  const onClick = (e: Event) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-sys-bridge-idx]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-sys-bridge-idx'));
    const part = parts[idx];
    if (!part) return;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    if (statusEl) {
      statusEl.innerHTML = `<strong style="color: var(--color-navy);">${part.stage} — ${part.title}:</strong> <span class="text-body text-muted">${part.desc}</span>`;
    }
  };

  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
