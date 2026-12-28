/* ==========================================================================
   SIGNATURE COMPONENT: TRI-DIMENSIONAL MENTORSHIP ARCHITECTURE
   Phase 2 Refinement (/system #sysMechanisms) — "Mentorship in Action"
   Preserves all 14 verbatim mechanisms, categories, and Sequence Flows.
   ========================================================================== */

import { SYSTEM_CONTENT } from '../../content/en/system.ts';

export type MechanismGroupKey = 'mindset' | 'classroom' | 'diagnosis';
export type MechanismFilterKey = 'all' | MechanismGroupKey;

interface DimensionMeta {
  key: MechanismGroupKey;
  label: string;
  color: string;
  surface: string;
  hubX: number;
  hubY: number;
  hubShortLines: [string, string];
  count: number;
}

interface NodeGeometry {
  number: string;
  x: number;
  y: number;
}

const DIMENSIONS: Record<MechanismGroupKey, DimensionMeta> = {
  mindset: {
    key: 'mindset',
    label: 'Inquiry & Mindset',
    color: '#087E8B',
    surface: '#EBF7F9',
    hubX: 260,
    hubY: 144,
    hubShortLines: ['Inquiry &', 'Mindset'],
    count: 5
  },
  classroom: {
    key: 'classroom',
    label: 'Class Practice',
    color: '#16366B',
    surface: '#E5EEFA',
    hubX: 352,
    hubY: 302,
    hubShortLines: ['Class', 'Practice'],
    count: 5
  },
  diagnosis: {
    key: 'diagnosis',
    label: 'Diagnosis & Home',
    color: '#6C3FD1',
    surface: '#F5F0FD',
    hubX: 168,
    hubY: 302,
    hubShortLines: ['Diagnosis', '& Home'],
    count: 4
  }
};

const NODE_COORDS: Record<string, NodeGeometry> = {
  // Sector I: Inquiry & Mindset (top arc)
  '01': { number: '01', x: 106, y: 129 },
  '02': { number: '02', x: 174, y: 74 },
  '03': { number: '03', x: 260, y: 54 },
  '04': { number: '04', x: 346, y: 74 },
  '13': { number: '13', x: 414, y: 129 },
  // Sector II: Class Practice (bottom-right arc)
  '05': { number: '05', x: 453, y: 216 },
  '06': { number: '06', x: 452, y: 291 },
  '07': { number: '07', x: 422, y: 360 },
  '08': { number: '08', x: 370, y: 412 },
  '09': { number: '09', x: 301, y: 442 },
  // Sector III: Diagnosis & Home (bottom-left arc)
  '14': { number: '14', x: 199, y: 436 },
  '12': { number: '12', x: 124, y: 391 },
  '11': { number: '11', x: 76, y: 317 },
  '10': { number: '10', x: 65, y: 230 }
};

export function getMechanismGroup(numStr: string): MechanismGroupKey {
  const n = Number(numStr);
  if (n <= 4 || n === 13) return 'mindset';
  if (n >= 5 && n <= 9) return 'classroom';
  return 'diagnosis';
}

function escapeAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInspectorInner(numStr: string): string {
  const sections = SYSTEM_CONTENT.sections;
  const sec = sections.find((s) => s.number === numStr) || sections[0];
  const groupKey = getMechanismGroup(sec.number);
  const dim = DIMENSIONS[groupKey];
  const idx = sections.findIndex((s) => s.number === sec.number);
  const prevSec = sections[(idx - 1 + sections.length) % sections.length];
  const nextSec = sections[(idx + 1) % sections.length];

  return `
    <div class="proto-mech-inspector-body" data-mech-active-group="${groupKey}" style="--mech-accent: ${dim.color}; --mech-surface: ${dim.surface};">
      <div class="proto-mech-inspector-strip">
        <div class="proto-mech-inspector-meta">
          <span class="proto-mech-badge tabular-nums">${sec.number}</span>
          <span class="proto-mech-dim-pill">${dim.label}</span>
        </div>
        <span class="proto-mech-counter tabular-nums">${sec.number} / 14</span>
      </div>

      <div class="proto-mech-inspector-content">
        <h3 class="text-h3 proto-mech-inspector-title">${sec.title}</h3>
        <p class="text-body text-muted proto-mech-inspector-desc">${sec.description}</p>

        ${sec.flow ? `
          <div class="proto-mech-flow-card">
            <span class="text-label proto-mech-flow-label">Sequence Flow:</span>
            <ol class="proto-mech-flow-steps">
              ${sec.flow.map((step, stepIdx) => `
                <li class="proto-mech-flow-step" style="--step-idx: ${stepIdx};">
                  <span class="proto-mech-flow-step-num tabular-nums">${stepIdx + 1}</span>
                  <span class="proto-mech-flow-step-text">${step}</span>
                </li>
              `).join('')}
            </ol>
          </div>
        ` : ''}

        <div class="proto-mech-inspector-nav">
          <button type="button" class="btn btn-secondary btn-sm" id="protoMechPrev" data-mech-step="${prevSec.number}" aria-label="Previous mechanism: ${prevSec.number} ${escapeAttr(prevSec.title)}">
            &larr; Prev (${prevSec.number})
          </button>
          <span class="text-small text-muted proto-mech-nav-hint" aria-hidden="true">Step through mechanisms</span>
          <button type="button" class="btn btn-secondary btn-sm" id="protoMechNext" data-mech-step="${nextSec.number}" aria-label="Next mechanism: ${nextSec.number} ${escapeAttr(nextSec.title)}">
            Next (${nextSec.number}) &rarr;
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderMentorshipArchitecture(): string {
  const sections = SYSTEM_CONTENT.sections;
  const initial = sections[0];
  const initialGroup = getMechanismGroup(initial.number);
  const initialDim = DIMENSIONS[initialGroup];

  return `
    <div class="proto-mech-root" id="protoMechRoot" data-active-filter="all" data-active-mech="${initial.number}" style="--mech-accent: ${initialDim.color}; --mech-surface: ${initialDim.surface};">
      <!-- Header & Dimension Tablist -->
      <div class="proto-mech-header">
        <div class="proto-mech-heading-wrap">
          <span class="text-label" style="color: var(--color-navy);">FOUNDATIONAL MECHANISMS</span>
          <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">How We Mentor Every Day</h2>
          <p class="text-body text-muted" style="margin: 0; max-width: var(--measure-prose);">
            All 14 day-to-day pedagogical principles governing classroom questioning, explanation, homework review, and guardian partnership.
          </p>
        </div>

        <div class="proto-mech-filters" role="tablist" aria-label="Filter foundational mechanisms by phase">
          <button type="button" class="proto-mech-filter-btn" id="mech-tab-all" role="tab" aria-selected="true" aria-controls="protoMechStage" tabindex="0" data-mech-filter="all">All (14)</button>
          <button type="button" class="proto-mech-filter-btn" id="mech-tab-mindset" role="tab" aria-selected="false" aria-controls="protoMechStage" tabindex="-1" data-mech-filter="mindset">Inquiry &amp; Mindset</button>
          <button type="button" class="proto-mech-filter-btn" id="mech-tab-classroom" role="tab" aria-selected="false" aria-controls="protoMechStage" tabindex="-1" data-mech-filter="classroom">Class Practice</button>
          <button type="button" class="proto-mech-filter-btn" id="mech-tab-diagnosis" role="tab" aria-selected="false" aria-controls="protoMechStage" tabindex="-1" data-mech-filter="diagnosis">Diagnosis &amp; Home</button>
        </div>
      </div>

      <!-- Interactive Constellation + Inspector Stage -->
      <div class="proto-mech-stage" id="protoMechStage" role="tabpanel" aria-labelledby="mech-tab-all">
        <!-- Left: Tri-Dimensional Spatial Constellation SVG -->
        <div class="proto-mech-canvas-card">
          <svg viewBox="0 0 520 500" width="100%" class="proto-mech-svg" role="group" aria-label="Tri-dimensional mentorship constellation of 14 foundational mechanisms">
            <title>Tri-dimensional mentorship constellation of 14 foundational mechanisms</title>
            <defs>
              <pattern id="mechConstellationGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" stroke-width="0.6" />
              </pattern>
            </defs>

            <rect x="0" y="0" width="520" height="500" rx="12" fill="#FAFBFD" aria-hidden="true" />
            <rect x="0" y="0" width="520" height="500" rx="12" fill="url(#mechConstellationGrid)" opacity="0.65" aria-hidden="true" />

            <!-- Structural Orbit Guides (Decorative) -->
            <g aria-hidden="true">
              <circle cx="260" cy="250" r="106" fill="none" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 4" />
              <circle cx="260" cy="250" r="196" fill="none" stroke="#E2E8F0" stroke-width="1.2" />
            </g>

            <!-- Dimensional Sectors: Spokes + Hubs + Nodes -->
            ${(['mindset', 'classroom', 'diagnosis'] as MechanismGroupKey[]).map((groupKey) => {
              const dim = DIMENSIONS[groupKey];
              const groupSections = sections.filter((s) => getMechanismGroup(s.number) === groupKey);
              const isSectorActive = groupKey === initialGroup;

              return `
                <g class="proto-mech-sector ${isSectorActive ? 'is-sector-active' : ''}" data-mech-sector="${groupKey}" style="--sector-color: ${dim.color};">
                  <!-- Radial spoke: Student Core -> Dimension Hub -->
                  <line
                    class="proto-mech-spoke proto-mech-spoke-core ${isSectorActive ? 'is-active' : ''}"
                    x1="260" y1="250" x2="${dim.hubX}" y2="${dim.hubY}"
                    stroke="${dim.color}"
                    aria-hidden="true"
                  />

                  <!-- Branch spokes: Dimension Hub -> Member Mechanism Nodes -->
                  ${groupSections.map((sec) => {
                    const pos = NODE_COORDS[sec.number];
                    const isNodeActive = sec.number === initial.number;
                    return `
                      <line
                        class="proto-mech-spoke proto-mech-spoke-node ${isNodeActive ? 'is-active' : ''}"
                        data-mech-spoke="${sec.number}"
                        x1="${dim.hubX}" y1="${dim.hubY}" x2="${pos.x}" y2="${pos.y}"
                        stroke="${dim.color}"
                        aria-hidden="true"
                      />
                    `;
                  }).join('')}

                  <!-- Dimension Hub Pill (Prominent Architectural Anchor) -->
                  <g class="proto-mech-hub ${isSectorActive ? 'is-hub-active' : ''}" aria-hidden="true">
                    <rect x="${dim.hubX - 54}" y="${dim.hubY - 23}" width="108" height="46" rx="11" fill="${isSectorActive ? dim.color : dim.surface}" stroke="${dim.color}" stroke-width="2" />
                    <text x="${dim.hubX}" y="${dim.hubY - 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isSectorActive ? '#FFFFFF' : dim.color}">${dim.hubShortLines[0]}</text>
                    <text x="${dim.hubX}" y="${dim.hubY + 11}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isSectorActive ? '#FFFFFF' : dim.color}">${dim.hubShortLines[1]}</text>
                  </g>

                  <!-- Interactive Mechanism Nodes -->
                  ${groupSections.map((sec) => {
                    const pos = NODE_COORDS[sec.number];
                    const isSelected = sec.number === initial.number;
                    return `
                      <g
                        class="proto-mech-node ${isSelected ? 'is-active' : ''}"
                        role="button"
                        tabindex="0"
                        data-mech-node="${sec.number}"
                        data-mech-group="${groupKey}"
                        aria-pressed="${isSelected}"
                        aria-label="${sec.number}: ${escapeAttr(sec.title)} — ${dim.label}"
                      >
                        <title>${sec.number}: ${sec.title}</title>
                        <circle cx="${pos.x}" cy="${pos.y}" r="26" fill="transparent" />
                        <circle class="proto-mech-node-halo" cx="${pos.x}" cy="${pos.y}" r="26" fill="none" stroke="${dim.color}" stroke-width="1.75" />
                        <circle class="proto-mech-node-ring" cx="${pos.x}" cy="${pos.y}" r="${isSelected ? 21 : 19}" fill="${isSelected ? dim.color : '#FFFFFF'}" stroke="${dim.color}" stroke-width="${isSelected ? 2.5 : 2}" />
                        <text class="proto-mech-node-num" x="${pos.x}" y="${pos.y + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${isSelected ? '#FFFFFF' : dim.color}">${sec.number}</text>
                      </g>
                    `;
                  }).join('')}
                </g>
              `;
            }).join('')}

            <!-- Central Student Anchor (Strengthened Focal Core) -->
            <g aria-hidden="true">
              <circle cx="260" cy="250" r="47" fill="none" stroke="#CBD5E1" stroke-width="1.25" stroke-dasharray="3 3" />
              <circle cx="260" cy="250" r="41" fill="#0D2244" stroke="#16366B" stroke-width="2" />
              <circle cx="260" cy="250" r="35" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
              <text x="260" y="245" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.1em" fill="#94A3B8">CENTER</text>
              <text x="260" y="262" text-anchor="middle" font-size="14" font-weight="700" fill="#FFFFFF">Student</text>
            </g>
          </svg>

          <!-- Live Constellation Readout Bar (Unifies SVG & Inspector) -->
          <div class="proto-mech-canvas-footer" id="protoMechCanvasReadout">
            <span class="proto-mech-canvas-dot" aria-hidden="true"></span>
            <span class="text-small tabular-nums" style="font-weight: 700; color: var(--color-ink);">${initial.number}</span>
            <span class="text-small text-muted" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${initial.title}</span>
          </div>
        </div>

        <!-- Right: Integrated Mechanism Inspector + Quiet Compact Index -->
        <div class="proto-mech-sidebar">
          <div class="proto-mech-inspector" id="protoMechInspector" aria-live="polite" aria-atomic="true">
            ${renderInspectorInner(initial.number)}
          </div>

          <div class="proto-mech-index-wrap" role="group" aria-label="Select mechanism 01 to 14">
            <div class="proto-mech-index-header">
              <span class="text-label" style="color: var(--color-text-muted); font-size: 10.5px;">QUICK JUMP (01–14)</span>
              <span class="text-small text-muted" id="protoMechStatusText" aria-live="polite">Showing all 14 mechanisms</span>
            </div>
            <div class="proto-mech-index-grid">
              ${sections.map((sec) => {
                const groupKey = getMechanismGroup(sec.number);
                const dim = DIMENSIONS[groupKey];
                const isSelected = sec.number === initial.number;
                return `
                  <button
                    type="button"
                    class="proto-mech-index-btn ${isSelected ? 'is-active' : ''}"
                    data-mech-index="${sec.number}"
                    data-mech-group="${groupKey}"
                    aria-pressed="${isSelected}"
                    aria-label="${sec.number}: ${escapeAttr(sec.title)}"
                    style="--mech-accent: ${dim.color};"
                  >${sec.number}</button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Full Reference List Header & Disclosure Control -->
      <div class="proto-mech-disclosure-bar">
        <button
          type="button"
          class="btn btn-secondary btn-sm proto-mech-disclosure-btn"
          id="protoMechListToggle"
          aria-expanded="false"
          aria-controls="protoMechanismsList"
        >
          <span id="protoMechListToggleLabel">Expand Full Reference List (14)</span>
          <span class="proto-mech-disclosure-chevron" aria-hidden="true">&#9662;</span>
        </button>
      </div>

      <!-- Full Reference List (Visible by default without JS; toggleable when JS enhances) -->
      <div class="proto-pillar-list proto-mech-full-list" id="protoMechanismsList">
        ${sections.map((sec) => {
          const groupKey = getMechanismGroup(sec.number);
          const dim = DIMENSIONS[groupKey];
          return `
            <div class="proto-pillar-row" data-mech-group="${groupKey}" style="--mech-accent: ${dim.color};">
              <span class="text-label tabular-nums" style="color: ${dim.color}; padding-top: 4px;">${sec.number}</span>
              <div>
                <div class="proto-mech-row-meta" style="color: ${dim.color};">${dim.label}</div>
                <h3 class="text-h3" style="font-size: 19px; margin: 0 0 6px 0; color: var(--color-ink);">${sec.title}</h3>
                <p class="text-body text-muted" style="margin: 0; max-width: var(--measure-prose);">${sec.description}</p>
                ${sec.flow ? `
                  <div class="mt-3 p-3" style="background: #FAFBFD; border: 1px solid var(--color-border); border-radius: var(--radius-sm);">
                    <span class="text-label" style="font-size: 10px; display: block; margin-bottom: 4px; color: var(--color-navy);">Sequence Flow:</span>
                    <div class="flex items-center gap-2 flex-wrap text-small" style="font-weight: 700; color: var(--color-ink);">
                      ${sec.flow.map((f, i) => `<span>${f}</span>${i < sec.flow!.length - 1 ? '<span style="color: var(--color-teal-dark);">&rarr;</span>' : ''}`).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function bindMentorshipArchitectureEvents(): () => void {
  const root = document.getElementById('protoMechRoot');
  if (!root) return () => {};

  const stage = document.getElementById('protoMechStage');
  const inspector = document.getElementById('protoMechInspector');
  const canvasReadout = document.getElementById('protoMechCanvasReadout');
  const statusText = document.getElementById('protoMechStatusText');
  const listToggle = document.getElementById('protoMechListToggle');
  const listToggleLabel = document.getElementById('protoMechListToggleLabel');
  const fullList = document.getElementById('protoMechanismsList');

  const filterBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mech-filter]'));
  const svgNodes = Array.from(root.querySelectorAll<SVGGElement>('[data-mech-node]'));
  const indexBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mech-index]'));
  const sectors = Array.from(root.querySelectorAll<SVGGElement>('[data-mech-sector]'));
  const nodeSpokes = Array.from(root.querySelectorAll<SVGLineElement>('[data-mech-spoke]'));
  const fullRows = Array.from(root.querySelectorAll<HTMLElement>('#protoMechanismsList [data-mech-group]'));

  let activeFilter: MechanismFilterKey = 'all';
  let activeMech = root.getAttribute('data-active-mech') || '01';
  let listExpanded = false;

  // Progressive enhancement: collapse full reference list only after JS attaches
  root.classList.add('is-mech-enhanced');
  if (fullList) {
    fullList.hidden = true;
  }

  const updateStatusText = () => {
    if (!statusText) return;
    const sec = SYSTEM_CONTENT.sections.find((s) => s.number === activeMech);
    if (activeFilter === 'all') {
      statusText.textContent = sec ? `All 14 • Active ${sec.number}` : 'Showing all 14 mechanisms';
    } else {
      const count = SYSTEM_CONTENT.sections.filter((s) => getMechanismGroup(s.number) === activeFilter).length;
      const label = DIMENSIONS[activeFilter].label;
      statusText.textContent = `${label} (${count}) • Active ${activeMech}`;
    }
  };

  const selectMechanism = (numStr: string) => {
    const sec = SYSTEM_CONTENT.sections.find((s) => s.number === numStr);
    if (!sec) return;

    activeMech = numStr;
    root.setAttribute('data-active-mech', numStr);
    const activeGroup = getMechanismGroup(numStr);
    const dim = DIMENSIONS[activeGroup];
    root.style.setProperty('--mech-accent', dim.color);
    root.style.setProperty('--mech-surface', dim.surface);

    // Update SVG nodes
    svgNodes.forEach((node) => {
      const n = node.getAttribute('data-mech-node');
      const g = (node.getAttribute('data-mech-group') || 'mindset') as MechanismGroupKey;
      const isSelected = n === numStr;
      node.classList.toggle('is-active', isSelected);
      node.setAttribute('aria-pressed', String(isSelected));
      const ring = node.querySelector('.proto-mech-node-ring');
      const text = node.querySelector('.proto-mech-node-num');
      const nodeDim = DIMENSIONS[g];
      if (ring) {
        ring.setAttribute('fill', isSelected ? nodeDim.color : '#FFFFFF');
        ring.setAttribute('r', isSelected ? '21' : '19');
        ring.setAttribute('stroke-width', isSelected ? '2.5' : '2');
      }
      if (text) text.setAttribute('fill', isSelected ? '#FFFFFF' : nodeDim.color);
    });

    // Update spoke highlights
    nodeSpokes.forEach((spoke) => {
      const s = spoke.getAttribute('data-mech-spoke');
      spoke.classList.toggle('is-active', s === numStr);
    });

    // Update sector + hub active highlight
    sectors.forEach((sector) => {
      const sg = (sector.getAttribute('data-mech-sector') || 'mindset') as MechanismGroupKey;
      const isSectorActive = sg === activeGroup;
      const sDim = DIMENSIONS[sg];
      sector.classList.toggle('is-sector-active', isSectorActive);
      const coreSpoke = sector.querySelector('.proto-mech-spoke-core');
      if (coreSpoke) coreSpoke.classList.toggle('is-active', isSectorActive);

      const hub = sector.querySelector('.proto-mech-hub');
      if (hub) {
        hub.classList.toggle('is-hub-active', isSectorActive);
        const hubRect = hub.querySelector('rect');
        const hubTexts = Array.from(hub.querySelectorAll('text'));
        if (hubRect) hubRect.setAttribute('fill', isSectorActive ? sDim.color : sDim.surface);
        hubTexts.forEach((t) => t.setAttribute('fill', isSectorActive ? '#FFFFFF' : sDim.color));
      }
    });

    // Update Canvas Footer Readout
    if (canvasReadout) {
      canvasReadout.innerHTML = `
        <span class="proto-mech-canvas-dot" aria-hidden="true"></span>
        <span class="text-small tabular-nums" style="font-weight: 700; color: var(--color-ink);">${sec.number}</span>
        <span class="text-small text-muted" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${sec.title}</span>
      `;
    }

    // Update compact 14-node index buttons
    indexBtns.forEach((btn) => {
      const n = btn.getAttribute('data-mech-index');
      const isSelected = n === numStr;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    // Update Inspector Panel
    if (inspector) {
      inspector.innerHTML = renderInspectorInner(numStr);
    }

    updateStatusText();
  };

  const applyFilter = (filter: MechanismFilterKey) => {
    activeFilter = filter;
    root.setAttribute('data-active-filter', filter);

    const activeTab = filterBtns.find((b) => b.getAttribute('data-mech-filter') === filter);
    filterBtns.forEach((btn) => {
      const isSel = btn.getAttribute('data-mech-filter') === filter;
      btn.setAttribute('aria-selected', String(isSel));
      btn.setAttribute('tabindex', isSel ? '0' : '-1');
    });
    if (stage && activeTab) {
      stage.setAttribute('aria-labelledby', activeTab.id);
    }

    // Dim non-matching sectors and index buttons (non-destructive spatial context)
    sectors.forEach((sector) => {
      const sg = sector.getAttribute('data-mech-sector');
      const match = filter === 'all' || sg === filter;
      sector.classList.toggle('is-sector-dimmed', !match);
    });

    indexBtns.forEach((btn) => {
      const bg = btn.getAttribute('data-mech-group');
      const match = filter === 'all' || bg === filter;
      btn.classList.toggle('is-dimmed', !match);
    });

    fullRows.forEach((row) => {
      const rg = row.getAttribute('data-mech-group');
      row.hidden = !(filter === 'all' || rg === filter);
    });

    // Ensure active mechanism belongs to the active filter
    if (filter !== 'all' && getMechanismGroup(activeMech) !== filter) {
      const firstMatch = SYSTEM_CONTENT.sections.find((s) => getMechanismGroup(s.number) === filter);
      if (firstMatch) {
        selectMechanism(firstMatch.number);
        return;
      }
    }

    updateStatusText();
  };

  const onRootClick = (e: Event) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const filterBtn = target.closest<HTMLButtonElement>('[data-mech-filter]');
    if (filterBtn) {
      const filter = (filterBtn.getAttribute('data-mech-filter') || 'all') as MechanismFilterKey;
      applyFilter(filter);
      return;
    }

    const svgNode = target.closest<SVGGElement>('[data-mech-node]');
    if (svgNode) {
      const num = svgNode.getAttribute('data-mech-node');
      if (num) selectMechanism(num);
      return;
    }

    const idxBtn = target.closest<HTMLButtonElement>('[data-mech-index]');
    if (idxBtn) {
      const num = idxBtn.getAttribute('data-mech-index');
      if (num) selectMechanism(num);
      return;
    }

    const stepBtn = target.closest<HTMLButtonElement>('[data-mech-step]');
    if (stepBtn) {
      const num = stepBtn.getAttribute('data-mech-step');
      if (num) {
        if (activeFilter !== 'all' && getMechanismGroup(num) !== activeFilter) {
          applyFilter('all');
        }
        selectMechanism(num);
      }
      return;
    }

    if (target.closest('#protoMechListToggle') && listToggle && fullList) {
      listExpanded = !listExpanded;
      listToggle.setAttribute('aria-expanded', String(listExpanded));
      if (listToggleLabel) {
        listToggleLabel.textContent = listExpanded
          ? 'Collapse Full Reference List (14)'
          : 'Expand Full Reference List (14)';
      }
      fullList.hidden = !listExpanded;
      fullList.classList.toggle('is-open', listExpanded);
    }
  };

  const onRootKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    // Keyboard activation for SVG <g role="button">
    const svgNode = target.closest<SVGGElement>('[data-mech-node]');
    if (svgNode && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const num = svgNode.getAttribute('data-mech-node');
      if (num) selectMechanism(num);
      return;
    }

    // WAI-ARIA Tablist Arrow / Home / End navigation
    const tabBtn = target.closest<HTMLButtonElement>('[data-mech-filter]');
    if (tabBtn && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      const currentIdx = filterBtns.indexOf(tabBtn);
      let nextIdx = currentIdx;
      if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % filterBtns.length;
      else if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + filterBtns.length) % filterBtns.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = filterBtns.length - 1;

      const nextTab = filterBtns[nextIdx];
      if (nextTab) {
        nextTab.focus();
        const filter = (nextTab.getAttribute('data-mech-filter') || 'all') as MechanismFilterKey;
        applyFilter(filter);
      }
    }
  };

  root.addEventListener('click', onRootClick);
  root.addEventListener('keydown', onRootKeyDown);
  updateStatusText();

  return () => {
    root.removeEventListener('click', onRootClick);
    root.removeEventListener('keydown', onRootKeyDown);
  };
}
