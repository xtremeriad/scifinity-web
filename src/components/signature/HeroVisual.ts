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
    <div class="proto-hero-schematic" id="protoHeroSchematic" role="region" aria-label="Interactive SCIFINITY Pedagogical Architecture">
      <svg viewBox="0 0 440 280" width="100%" role="img" aria-label="Four pillars connected to first-principles conceptual mastery" style="max-width: 440px; height: auto; display: block; margin: 0 auto;">
        <defs>
          <pattern id="protoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
          </pattern>
        </defs>

        <!-- Architectural Grid -->
        <rect x="0" y="0" width="440" height="280" rx="12" fill="#FAFBFD" />
        <rect x="0" y="0" width="440" height="280" rx="12" fill="url(#protoGrid)" opacity="0.65" />

        <!-- Subtle Ambient Orbital Guide -->
        <circle cx="220" cy="145" r="88" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4" />

        <!-- Connecting Vector Paths from Pillar Nodes to Center -->
        ${HERO_PILLAR_NODES.map((n, idx) => `
          <line
            x1="${n.x}" y1="${n.y}" x2="220" y2="145"
            stroke="${idx === 0 ? n.color : '#CBD5E1'}"
            stroke-width="${idx === 0 ? '2.2' : '1.4'}"
            stroke-dasharray="${idx === 0 ? 'none' : '4 4'}"
            data-schematic-line="${n.id}"
          />
        `).join('')}

        <!-- Center First-Principles Node -->
        <g transform="translate(220, 145)">
          <circle r="44" fill="#16366B" />
          <circle r="38" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
          <text y="-4" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">CONCEPT</text>
          <text y="11" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">FIRST</text>
        </g>

        <!-- Interactive Pillar SVG Nodes -->
        ${HERO_PILLAR_NODES.map((n, idx) => `
          <g class="proto-schematic-node ${idx === 0 ? 'active' : ''}" data-schematic-node="${n.id}" tabindex="0" role="button" aria-label="Inspect ${n.label}">
            <circle cx="${n.x}" cy="${n.y}" r="18" fill="#FFFFFF" stroke="${n.color}" stroke-width="${idx === 0 ? '3' : '1.8'}" data-schematic-ring="${n.id}" />
            <circle cx="${n.x}" cy="${n.y}" r="6" fill="${n.color}" />
          </g>
        `).join('')}
      </svg>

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
      line.setAttribute('stroke-width', isMatch ? '2.2' : '1.4');
      line.setAttribute('stroke-dasharray', isMatch ? 'none' : '4 4');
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

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}
