/* ==========================================================================
   SIGNATURE COMPONENT: HERO EDUCATIONAL & ENGINEERING VISUAL
   Phase 3.1 Prototype 1 — Interactive 4-Pillar Architectural Schematic
   ========================================================================== */

interface HeroPillarNode {
  id: string;
  label: string;
  caption: string;
  x: number;
  y: number;
  color: string;
}

const HERO_PILLAR_NODES: HeroPillarNode[] = [
  {
    id: 'semicircle',
    label: '15-Student Semicircle',
    caption: 'Direct mentor-to-student sightline for every seat—zero hidden backbenchers.',
    x: 92,
    y: 72,
    color: '#087E8B'
  },
  {
    id: 'loop',
    label: '9-Stage Learning Loop',
    caption: 'Guided progression from Why and Real-World Connection through independent Mastery Check.',
    x: 348,
    y: 72,
    color: '#16366B'
  },
  {
    id: 'bridge',
    label: '10-Min Bridge',
    caption: 'Connects prior prerequisites, today’s board syllabus, and university admission horizons.',
    x: 92,
    y: 228,
    color: '#6C3FD1'
  },
  {
    id: 'debug',
    label: 'Engineering Debug Loop',
    caption: 'Treats calculation or conceptual slips as diagnostic signals to isolate root causes.',
    x: 348,
    y: 228,
    color: '#D69E2E'
  }
];

export function renderHeroVisual(): string {
  const initial = HERO_PILLAR_NODES[0];

  return `
    <div class="proto-hero-schematic proto-prism-stage" id="protoHeroSchematic" role="region" aria-label="Interactive SCIFINITY Pedagogical Architecture">
      <div class="proto-prism-card" id="protoPrismCard">
        <svg viewBox="0 0 440 280" width="100%" role="group" aria-label="Dimensional three-plane coordinate prism connecting four SCIFINITY pillars" style="max-width: 440px; height: auto; display: block; margin: 0 auto;">
          <title>Dimensional three-plane coordinate prism connecting four SCIFINITY pillars</title>
          <defs>
            <pattern id="protoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
            </pattern>
            <linearGradient id="prismFaceA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#16366B" stop-opacity="0.10" />
              <stop offset="100%" stop-color="#087E8B" stop-opacity="0.03" />
            </linearGradient>
            <linearGradient id="prismFaceB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#6C3FD1" stop-opacity="0.09" />
              <stop offset="100%" stop-color="#16366B" stop-opacity="0.02" />
            </linearGradient>
          </defs>

          <!-- Architectural Grid (Parallax Layer on Desktop) -->
          <rect x="0" y="0" width="440" height="280" rx="12" fill="#FAFBFD" />
          <g class="proto-prism-grid-layer" id="protoPrismGrid">
            <rect x="-12" y="-12" width="464" height="304" rx="12" fill="url(#protoGrid)" opacity="0.7" />
          </g>

          <!-- Axonometric 3-Plane Coordinate Prism (Concept x Diagnosis x Application) -->
          <g class="proto-prism-planes" aria-hidden="true">
            <polygon points="220,56 306,112 220,168 134,112" fill="url(#prismFaceA)" stroke="#94A3B8" stroke-width="0.9" />
            <polygon points="134,112 220,168 220,238 134,182" fill="url(#prismFaceB)" stroke="#94A3B8" stroke-width="0.9" />
            <polygon points="306,112 220,168 220,238 306,182" fill="url(#prismFaceA)" stroke="#94A3B8" stroke-width="0.9" />
            <!-- Coordinate Axes -->
            <line x1="220" y1="44" x2="220" y2="248" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 3" />
            <line x1="118" y1="145" x2="322" y2="145" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 3" />
          </g>

          <!-- Orbital Guide -->
          <circle cx="220" cy="145" r="88" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4" aria-hidden="true" />

          <!-- Connecting Vector Paths with One-Shot Path-Draw -->
          ${HERO_PILLAR_NODES.map((n, idx) => `
            <line
              class="proto-vector-path"
              x1="${n.x}" y1="${n.y}" x2="220" y2="145"
              stroke="${idx === 0 ? n.color : '#CBD5E1'}"
              stroke-width="${idx === 0 ? '2.4' : '1.4'}"
              stroke-dasharray="${idx === 0 ? '160' : '4 4'}"
              data-schematic-line="${n.id}"
              aria-hidden="true"
            />
          `).join('')}

          <!-- Center First-Principles Node -->
          <g transform="translate(220, 145)" aria-hidden="true">
            <circle r="44" fill="#16366B" />
            <circle r="38" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
            <text y="-4" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">CONCEPT</text>
            <text y="11" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">FIRST</text>
          </g>

          <!-- Interactive Pillar SVG Nodes -->
          ${HERO_PILLAR_NODES.map((n, idx) => `
            <g class="proto-schematic-node ${idx === 0 ? 'active' : ''}" data-schematic-node="${n.id}" tabindex="0" role="button" aria-label="Inspect ${n.label}" aria-pressed="${idx === 0}">
              <circle cx="${n.x}" cy="${n.y}" r="18" fill="#FFFFFF" stroke="${n.color}" stroke-width="${idx === 0 ? '3' : '1.8'}" data-schematic-ring="${n.id}" aria-hidden="true" />
              <circle cx="${n.x}" cy="${n.y}" r="6" fill="${n.color}" aria-hidden="true" />
            </g>
          `).join('')}
        </svg>
      </div>

      <!-- Accessible Pillar Chips -->
      <div class="proto-schematic-pills" role="group" aria-label="Select pedagogical pillar">
        ${HERO_PILLAR_NODES.map((n, idx) => `
          <button
            type="button"
            class="proto-pillar-chip ${idx === 0 ? 'active' : ''}"
            data-pillar-chip="${n.id}"
            aria-pressed="${idx === 0}"
          >
            <span style="width: 8px; height: 8px; border-radius: 50%; background: ${n.color}; flex: 0 0 auto;" aria-hidden="true"></span>
            <span>${n.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="proto-schematic-caption" id="protoSchematicCaption" aria-live="polite">
        <strong style="color: var(--color-navy);">${initial.label}:</strong> ${initial.caption}
      </div>
    </div>
  `;
}

export function bindHeroVisualEvents(): () => void {
  const root = document.getElementById('protoHeroSchematic');
  if (!root) return () => {};

  const captionEl = document.getElementById('protoSchematicCaption');
  const prismCard = document.getElementById('protoPrismCard');
  const gridLayer = document.getElementById('protoPrismGrid');

  const activatePillar = (pillarId: string) => {
    const selected = HERO_PILLAR_NODES.find(n => n.id === pillarId);
    if (!selected) return;

    root.querySelectorAll('[data-pillar-chip]').forEach(btn => {
      const isMatch = btn.getAttribute('data-pillar-chip') === pillarId;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    root.querySelectorAll('[data-schematic-node]').forEach(node => {
      const id = node.getAttribute('data-schematic-node');
      const cfg = HERO_PILLAR_NODES.find(n => n.id === id);
      const isMatch = id === pillarId;
      node.classList.toggle('active', isMatch);
      node.setAttribute('aria-pressed', String(isMatch));
      const ring = node.querySelector('[data-schematic-ring]');
      if (ring && cfg) {
        ring.setAttribute('stroke-width', isMatch ? '3' : '1.8');
      }
    });

    root.querySelectorAll('[data-schematic-line]').forEach(line => {
      const id = line.getAttribute('data-schematic-line');
      const cfg = HERO_PILLAR_NODES.find(n => n.id === id);
      const isMatch = id === pillarId;
      line.setAttribute('stroke', isMatch && cfg ? cfg.color : '#CBD5E1');
      line.setAttribute('stroke-width', isMatch ? '2.4' : '1.4');
      line.setAttribute('stroke-dasharray', isMatch ? '160' : '4 4');
    });

    if (captionEl) {
      captionEl.innerHTML = `<strong style="color: var(--color-navy);">${selected.label}:</strong> ${selected.caption}`;
    }
  };

  const onClick = (e: Event) => {
    const target = (e.target as HTMLElement).closest('[data-pillar-chip], [data-schematic-node]') as HTMLElement | null;
    if (!target) return;
    const id = target.getAttribute('data-pillar-chip') || target.getAttribute('data-schematic-node');
    if (id) activatePillar(id);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const target = (e.target as HTMLElement).closest('[data-schematic-node]') as HTMLElement | null;
    if (!target) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const id = target.getAttribute('data-schematic-node');
      if (id) activatePillar(id);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  // Desktop-only controlled 3D tilt & subtle background grid parallax
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = 0;

  const onPointerMove = (e: PointerEvent) => {
    if (!prismCard || window.innerWidth < 1024) return;
    const rect = root.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const rx = (-ny * 3.5).toFixed(2);
    const ry = (nx * 4).toFixed(2);
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      prismCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  };

  const onPointerLeave = () => {
    if (!prismCard) return;
    if (rafId) cancelAnimationFrame(rafId);
    prismCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  const onScrollParallax = () => {
    if (!gridLayer || window.innerWidth < 1024) return;
    const rect = root.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const offset = Math.max(-10, Math.min(10, (window.scrollY || 0) * 0.04));
    gridLayer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  };

  if (finePointer && !reducedMotion) {
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScrollParallax, { passive: true });
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('scroll', onScrollParallax);
  };
}
