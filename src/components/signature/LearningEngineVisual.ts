/* ==========================================================================
   SIGNATURE COMPONENT: SCIFINITY LEARNING ENGINE HERO VISUAL
   Phase 2 (/system) — 4-Subsystem Coupled Pedagogical Architecture
   ========================================================================== */

interface EngineSubsystem {
  id: string;
  label: string;
  targetId: string;
  caption: string;
  x: number;
  y: number;
  color: string;
}

const ENGINE_SUBSYSTEMS: EngineSubsystem[] = [
  {
    id: 'loop',
    label: '9-Stage Loop',
    targetId: 'sysLoop',
    caption: '01 Why through 09 Mastery Check: structured progression from inquiry to independent transfer.',
    x: 96,
    y: 72,
    color: '#087E8B'
  },
  {
    id: 'classroom',
    label: '15-Seat Semicircle',
    targetId: 'sysClassroom',
    caption: 'Equidistant semicircular seating around the mentor podium—zero hidden backbenchers.',
    x: 344,
    y: 72,
    color: '#16366B'
  },
  {
    id: 'debug',
    label: 'Debug Loop',
    targetId: 'sysDebug',
    caption: '5-stage engineering error diagnosis isolating root conceptual breakdowns for verified retry.',
    x: 96,
    y: 222,
    color: '#D69E2E'
  },
  {
    id: 'bridge',
    label: '10-Min Bridge',
    targetId: 'sysBridge',
    caption: 'Connects PAST prerequisites, PRESENT board mastery, and FUTURE admission horizons.',
    x: 344,
    y: 222,
    color: '#6C3FD1'
  }
];

export function renderLearningEngineVisual(): string {
  const initial = ENGINE_SUBSYSTEMS[0];

  return `
    <div class="proto-hero-schematic proto-prism-stage" id="protoEngineVisual" role="region" aria-label="Interactive SCIFINITY Learning Engine Overview">
      <div class="proto-prism-card" id="protoEngineCard">
        <svg viewBox="0 0 440 272" width="100%" role="group" aria-label="Four coupled subsystems of the SCIFINITY Learning Engine" style="max-width: 440px; height: auto; display: block; margin: 0 auto;">
          <title>Four coupled subsystems of the SCIFINITY Learning Engine</title>
          <defs>
            <pattern id="sysEngineGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
            </pattern>
            <linearGradient id="sysEnginePlane" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#16366B" stop-opacity="0.08" />
              <stop offset="100%" stop-color="#087E8B" stop-opacity="0.03" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="440" height="272" rx="12" fill="#FAFBFD" aria-hidden="true" />
          <rect x="0" y="0" width="440" height="272" rx="12" fill="url(#sysEngineGrid)" opacity="0.65" aria-hidden="true" />

          <!-- Architectural Coupling Frame -->
          <g aria-hidden="true">
            <polygon points="220,58 308,147 220,236 132,147" fill="url(#sysEnginePlane)" stroke="#CBD5E1" stroke-width="1" />
            <circle cx="220" cy="147" r="82" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4" />
          </g>

          <!-- Subsystem Coupling Vectors -->
          ${ENGINE_SUBSYSTEMS.map((s, idx) => `
            <line
              class="proto-vector-path"
              x1="${s.x}" y1="${s.y}" x2="220" y2="147"
              stroke="${idx === 0 ? s.color : '#CBD5E1'}"
              stroke-width="${idx === 0 ? '2.4' : '1.4'}"
              stroke-dasharray="${idx === 0 ? '160' : '4 4'}"
              data-engine-line="${s.id}"
              aria-hidden="true"
            />
          `).join('')}

          <!-- Central Student-Centered Hub -->
          <g transform="translate(220, 147)" aria-hidden="true">
            <circle r="44" fill="#16366B" />
            <circle r="38" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
            <text y="-4" fill="#FFFFFF" font-size="10.5" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">LEARNING</text>
            <text y="11" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">ENGINE</text>
          </g>

          <!-- Interactive Subsystem SVG Nodes -->
          ${ENGINE_SUBSYSTEMS.map((s, idx) => `
            <g
              class="proto-schematic-node ${idx === 0 ? 'active' : ''}"
              data-engine-node="${s.id}"
              tabindex="0"
              role="button"
              aria-label="Inspect ${s.label}"
              aria-pressed="${idx === 0}"
            >
              <circle class="proto-svg-focus-ring" cx="${s.x}" cy="${s.y}" r="22" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-dasharray="3 2" aria-hidden="true" />
              <circle cx="${s.x}" cy="${s.y}" r="17" fill="#FFFFFF" stroke="${s.color}" stroke-width="${idx === 0 ? '3' : '1.8'}" data-engine-ring="${s.id}" aria-hidden="true" />
              <circle cx="${s.x}" cy="${s.y}" r="6" fill="${s.color}" aria-hidden="true" />
            </g>
          `).join('')}
        </svg>
      </div>

      <!-- Accessible Subsystem Selector Chips -->
      <div class="proto-schematic-pills" role="group" aria-label="Select learning system component">
        ${ENGINE_SUBSYSTEMS.map((s, idx) => `
          <button
            type="button"
            class="proto-pillar-chip ${idx === 0 ? 'active' : ''}"
            data-engine-chip="${s.id}"
            aria-pressed="${idx === 0}"
          >
            <span style="width: 8px; height: 8px; border-radius: 50%; background: ${s.color}; flex: 0 0 auto;" aria-hidden="true"></span>
            <span>${s.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="proto-schematic-caption flex items-center justify-between gap-3 flex-wrap" style="margin-top: 12px;">
        <div id="protoEngineCaption" aria-live="polite" style="flex: 1 1 220px;">
          <strong style="color: var(--color-navy);">${initial.label}:</strong> ${initial.caption}
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="protoEngineJumpBtn" data-jump-target="${initial.targetId}" style="white-space: nowrap;">
          Inspect Section &darr;
        </button>
      </div>
    </div>
  `;
}

export function bindLearningEngineEvents(): () => void {
  const root = document.getElementById('protoEngineVisual');
  if (!root) return () => {};

  const card = document.getElementById('protoEngineCard');
  const captionEl = document.getElementById('protoEngineCaption');
  const jumpBtn = document.getElementById('protoEngineJumpBtn');

  const activate = (id: string) => {
    const selected = ENGINE_SUBSYSTEMS.find(s => s.id === id);
    if (!selected) return;

    root.querySelectorAll('[data-engine-chip]').forEach(btn => {
      const match = btn.getAttribute('data-engine-chip') === id;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    root.querySelectorAll('[data-engine-node]').forEach(node => {
      const nodeId = node.getAttribute('data-engine-node');
      const match = nodeId === id;
      node.classList.toggle('active', match);
      node.setAttribute('aria-pressed', String(match));
      const ring = node.querySelector('[data-engine-ring]');
      if (ring) ring.setAttribute('stroke-width', match ? '3' : '1.8');
    });

    root.querySelectorAll('[data-engine-line]').forEach(line => {
      const lineId = line.getAttribute('data-engine-line');
      const cfg = ENGINE_SUBSYSTEMS.find(s => s.id === lineId);
      const match = lineId === id;
      line.setAttribute('stroke', match && cfg ? cfg.color : '#CBD5E1');
      line.setAttribute('stroke-width', match ? '2.4' : '1.4');
      line.setAttribute('stroke-dasharray', match ? '160' : '4 4');
    });

    if (captionEl) {
      captionEl.innerHTML = `<strong style="color: var(--color-navy);">${selected.label}:</strong> ${selected.caption}`;
    }
    if (jumpBtn) {
      jumpBtn.setAttribute('data-jump-target', selected.targetId);
    }
  };

  const onClick = (e: Event) => {
    const jump = (e.target as HTMLElement).closest('#protoEngineJumpBtn, [data-sys-jump]') as HTMLElement | null;
    if (jump) {
      const targetId = jump.getAttribute('data-jump-target') || jump.getAttribute('data-sys-jump');
      const section = targetId ? document.getElementById(targetId) : null;
      if (section) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }

    const trigger = (e.target as HTMLElement).closest('[data-engine-chip], [data-engine-node]') as HTMLElement | null;
    if (!trigger) return;
    const id = trigger.getAttribute('data-engine-chip') || trigger.getAttribute('data-engine-node');
    if (id) activate(id);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const node = (e.target as HTMLElement).closest('[data-engine-node]') as HTMLElement | null;
    if (!node) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const id = node.getAttribute('data-engine-node');
      if (id) activate(id);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = 0;

  const onPointerMove = (e: PointerEvent) => {
    if (!card || window.innerWidth < 1024) return;
    const rect = root.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const rx = (-ny * 3.5).toFixed(2);
    const ry = (nx * 4).toFixed(2);
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  };

  const onPointerLeave = () => {
    if (!card) return;
    if (rafId) cancelAnimationFrame(rafId);
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  if (finePointer && !reducedMotion) {
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerleave', onPointerLeave);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', onPointerLeave);
  };
}
