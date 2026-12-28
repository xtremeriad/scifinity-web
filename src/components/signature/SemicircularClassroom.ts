/* ==========================================================================
   SIGNATURE COMPONENT: SEMICIRCULAR CLASSROOM DIAGRAM
   Phase 3.2 Prototype 2 — Accurate 15-Position Semicircular Visualization
   Plots exact 15 student workstations (i = 0..14) with interactive sightlines
   ========================================================================== */

interface SeatCoord {
  index: number;
  x: number;
  y: number;
  angleDeg: number;
}

const RADIUS = 152;
const CENTER_X = 240;
const CENTER_Y = 205;

const SEATS: SeatCoord[] = Array.from({ length: 15 }, (_, i) => {
  // Span cleanly from 172 deg (left) to 8 deg (right) across 15 equal intervals
  const theta = (Math.PI * (172 - (i * 164) / 14)) / 180;
  return {
    index: i + 1,
    x: Number((CENTER_X + RADIUS * Math.cos(theta)).toFixed(1)),
    y: Number((CENTER_Y - RADIUS * Math.sin(theta)).toFixed(1)),
    angleDeg: Math.round((theta * 180) / Math.PI)
  };
});

export function renderSemicircularClassroom(): string {
  const defaultSeat = SEATS[7]; // Center seat 08

  return `
    <div id="protoSystemClassroom" style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 32px; box-shadow: var(--shadow-lvl1);">
      <div class="proto-classroom-grid">
        <div>
          <div style="background: #FAFBFD; border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 18px;">
            <svg viewBox="0 0 480 256" width="100%" role="group" aria-label="15-Student Semicircular Classroom with direct mentor sightlines" style="height: auto; display: block; margin: 0 auto;">
              <title>15-Student Semicircular Classroom with direct mentor sightlines</title>
              <!-- 2.5D Architectural Floor Curves & Equidistant Radius -->
              <g aria-hidden="true">
                <ellipse cx="${CENTER_X}" cy="${CENTER_Y + 6}" rx="176" ry="120" fill="none" stroke="#E2E8F0" stroke-width="1" />
                <path d="M 88 205 A 152 152 0 0 1 392 205" fill="none" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />
                <path d="M 134 205 A 106 106 0 0 1 346 205" fill="none" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="2 3" />
                <text x="366" y="106" fill="#64748B" font-size="9.5" font-weight="700" font-family="'Manrope', sans-serif">r = constant</text>
              </g>

              <!-- Sightline Vectors (15 exact lines from Mentor to each workstation) -->
              ${SEATS.map((s) => `
                <line
                  x1="${CENTER_X}" y1="${CENTER_Y}" x2="${s.x}" y2="${s.y}"
                  stroke="${s.index === defaultSeat.index ? '#087E8B' : '#E2E8F0'}"
                  stroke-width="${s.index === defaultSeat.index ? '2.2' : '1'}"
                  stroke-dasharray="${s.index === defaultSeat.index ? 'none' : '3 3'}"
                  data-seat-line="${s.index}"
                  aria-hidden="true"
                />
              `).join('')}

              <!-- Central Mentor Podium -->
              <g aria-hidden="true">
                <circle cx="${CENTER_X}" cy="${CENTER_Y}" r="22" fill="#16366B" />
                <text x="${CENTER_X}" y="${CENTER_Y + 4}" fill="#FFFFFF" font-size="10" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">MENTOR</text>
              </g>

              <!-- Exact 15 Interactive Student Workstations -->
              ${SEATS.map((s) => `
                <g
                  class="proto-classroom-seat ${s.index === defaultSeat.index ? 'active' : ''}"
                  data-classroom-seat="${s.index}"
                  tabindex="0"
                  role="button"
                  aria-label="Inspect Seat ${s.index < 10 ? '0' + s.index : s.index} sightline"
                  aria-pressed="${s.index === defaultSeat.index}"
                >
                  <circle class="proto-svg-focus-ring" cx="${s.x}" cy="${s.y}" r="15" fill="none" stroke="#16366B" stroke-width="2.2" stroke-dasharray="2.5 2" aria-hidden="true" />
                  <circle
                    cx="${s.x}" cy="${s.y}" r="11"
                    fill="${s.index === defaultSeat.index ? '#087E8B' : '#FFFFFF'}"
                    stroke="#087E8B"
                    stroke-width="2"
                    data-seat-circle="${s.index}"
                    aria-hidden="true"
                  />
                  <text
                    x="${s.x}" y="${s.y + 3.5}"
                    fill="${s.index === defaultSeat.index ? '#FFFFFF' : '#16366B'}"
                    font-size="9"
                    font-weight="700"
                    text-anchor="middle"
                    font-family="'Manrope', sans-serif"
                    data-seat-text="${s.index}"
                    aria-hidden="true"
                  >${s.index}</text>
                </g>
              `).join('')}
            </svg>

            <div class="flex items-center justify-between gap-4 mt-3 flex-wrap text-small" style="padding: 10px 12px; background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-sm);">
              <span id="protoClassroomStatus" aria-live="polite" style="color: var(--color-ink); font-weight: 600;">
                Seat 08 selected — Unobstructed direct sightline to mentor podium.
              </span>
              <span class="text-label tabular-nums" style="color: var(--color-teal-dark);">15 / 15 SEATS</span>
            </div>
          </div>
        </div>

        <div>
          <span class="text-label" style="color: var(--color-teal-dark);">CLASSROOM ARCHITECTURE &bull; MAX 15 STUDENTS</span>
          <h3 class="text-h2 mt-2 mb-3" style="color: var(--color-ink); font-size: clamp(24px, 2.6vw, 30px);">
            Semicircular Seating Arrangement
          </h3>
          <p class="text-body text-muted mb-4" style="line-height: 1.68;">
            Traditional classroom rows create hidden backbenchers. Our semicircular curve ensures every student maintains direct eye contact, full visibility, and immediate dialogue with the mentor.
          </p>

          <div style="border-top: 1px solid var(--color-border); padding-top: 14px; display: flex; flex-direction: column; gap: 10px;">
            <div class="flex items-center gap-2 text-small" style="color: var(--color-ink); font-weight: 600;">
              <span style="width: 10px; height: 10px; border-radius: 50%; background: #16366B; display: inline-block;"></span>
              <span>Mentor Podium (Equidistant Sightline Center)</span>
            </div>
            <div class="flex items-center gap-2 text-small" style="color: var(--color-ink); font-weight: 600;">
              <span style="width: 10px; height: 10px; border-radius: 50%; background: #087E8B; display: inline-block;"></span>
              <span>15 Student Workstations (Click or focus any seat 1–15)</span>
            </div>
          </div>

          <!-- Architectural Sightline Spec Card (Preserves future genuine classroom photo slot) -->
          <div class="proto-classroom-spec" data-photo-slot="classroom-16-10">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-label tabular-nums" style="color: var(--color-navy);">ARCHITECTURAL SPEC &bull; 15 SEATS</span>
              <span class="text-label tabular-nums" style="color: var(--color-teal-dark);">r = CONSTANT</span>
            </div>
            <p class="text-small text-muted mb-0" style="line-height: 1.55;">
              Every workstation sits on a single equidistant semicircular arc facing the mentor podium—eliminating back-row disengagement across all 15 seats.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function bindSystemClassroomEvents(): () => void {
  const root = document.getElementById('protoSystemClassroom');
  if (!root) return () => {};

  const statusEl = document.getElementById('protoClassroomStatus');

  const selectSeat = (seatIdx: number) => {
    SEATS.forEach(s => {
      const active = s.index === seatIdx;
      const seatGroup = root.querySelector<HTMLElement>(`[data-classroom-seat="${s.index}"]`);
      const line = root.querySelector(`[data-seat-line="${s.index}"]`);
      const circle = root.querySelector(`[data-seat-circle="${s.index}"]`);
      const text = root.querySelector(`[data-seat-text="${s.index}"]`);

      if (seatGroup) {
        seatGroup.classList.toggle('active', active);
        seatGroup.setAttribute('aria-pressed', String(active));
      }
      if (line) {
        line.setAttribute('stroke', active ? '#087E8B' : '#E2E8F0');
        line.setAttribute('stroke-width', active ? '2.2' : '1');
        line.setAttribute('stroke-dasharray', active ? 'none' : '3 3');
      }
      if (circle) {
        circle.setAttribute('fill', active ? '#087E8B' : '#FFFFFF');
      }
      if (text) {
        text.setAttribute('fill', active ? '#FFFFFF' : '#16366B');
      }
    });

    if (statusEl) {
      const padded = seatIdx < 10 ? `0${seatIdx}` : `${seatIdx}`;
      statusEl.textContent = `Seat ${padded} selected — Unobstructed direct sightline to mentor podium.`;
    }
  };

  const onClick = (e: Event) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-classroom-seat]');
    if (!target) return;
    const idx = Number(target.getAttribute('data-classroom-seat'));
    if (idx) selectSeat(idx);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-classroom-seat]');
    if (!target) return;
    const idx = Number(target.getAttribute('data-classroom-seat'));
    if (!idx) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectSeat(idx);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = idx === 15 ? 1 : idx + 1;
      selectSeat(next);
      root.querySelector<HTMLElement>(`[data-classroom-seat="${next}"]`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = idx === 1 ? 15 : idx - 1;
      selectSeat(prev);
      root.querySelector<HTMLElement>(`[data-classroom-seat="${prev}"]`)?.focus();
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}
