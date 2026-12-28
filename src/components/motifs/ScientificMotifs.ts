/* ==========================================================================
   SCIFINITY SCIENTIFIC MOTIF SYSTEM — LAYER B INLINE SVG LIBRARY
   Hybrid Technical Line Art + Mathematical Geometry
   Purely decorative (aria-hidden="true", focusable="false", <=25 primitives)
   ========================================================================== */

export type ScientificMotifId =
  | 'programs-tri-track'
  | 'admission-synthesis'
  | 'success-mastery-curve'
  | 'golden-seat-locus'
  | 'final-sprint-trajectory';

export interface MotifRenderOptions {
  compact?: boolean;
  variant?: 'default' | 'gold';
}

function wrapMotifFrame(
  id: ScientificMotifId,
  variant: 'default' | 'gold',
  compact: boolean,
  viewBox: string,
  svgInner: string,
  caption: string
): string {
  const variantClass = variant === 'gold' ? 'proto-motif-frame--gold' : '';
  const compactClass = compact ? 'proto-motif-frame--compact' : '';

  return `
    <div class="proto-motif-frame ${variantClass} ${compactClass}" data-motif-id="${id}" aria-hidden="true">
      <svg
        viewBox="${viewBox}"
        width="100%"
        class="proto-motif-svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id="motifGrid-${id}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${variant === 'gold' ? 'rgba(151, 90, 22, 0.12)' : '#E2E8F0'}" stroke-width="0.65" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="260" rx="10" fill="${variant === 'gold' ? '#FFFDF7' : '#FAFBFD'}" />
        <rect x="0" y="0" width="420" height="260" rx="10" fill="url(#motifGrid-${id})" opacity="0.7" />
        ${svgInner}
      </svg>
      <div class="proto-motif-caption">
        <span class="proto-motif-caption-dot"></span>
        <span class="tabular-nums">${caption}</span>
      </div>
    </div>
  `;
}

export function renderScientificMotif(
  id: ScientificMotifId,
  options: MotifRenderOptions = {}
): string {
  const compact = Boolean(options.compact);
  const variant = options.variant || (id === 'golden-seat-locus' || id === 'final-sprint-trajectory' ? 'gold' : 'default');

  switch (id) {
    case 'programs-tri-track':
      return wrapMotifFrame(
        id,
        variant,
        compact,
        '0 0 420 260',
        `
          <line x1="44" y1="212" x2="380" y2="212" stroke="#CBD5E1" stroke-width="1.25" />
          <line x1="44" y1="44" x2="44" y2="212" stroke="#CBD5E1" stroke-width="1.25" />
          <path class="proto-motif-draw" pathLength="100" d="M 56 196 Q 150 184 210 132 T 364 60" fill="none" stroke="#087E8B" stroke-width="1.75" stroke-linecap="round" />
          <path d="M 56 196 L 148 164 L 242 126 L 364 60" fill="none" stroke="#16366B" stroke-width="1" stroke-dasharray="4 4" opacity="0.55" />
          <circle cx="148" cy="164" r="5" fill="#FFFFFF" stroke="#087E8B" stroke-width="2" />
          <circle cx="242" cy="126" r="5" fill="#FFFFFF" stroke="#16366B" stroke-width="2" />
          <circle cx="364" cy="60" r="6" fill="#6C3FD1" stroke="#FFFFFF" stroke-width="1.5" />
          <text x="148" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065B64">SSC</text>
          <text x="242" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16366B">HSC</text>
          <text x="348" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4F28A4">ADMISSION</text>
        `,
        'TRACK PROGRESSION • SSC → HSC → ADMISSION'
      );

    case 'admission-synthesis':
      return wrapMotifFrame(
        id,
        variant,
        compact,
        '0 0 420 260',
        `
          <circle cx="210" cy="130" r="78" fill="none" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 4" />
          <polygon class="proto-motif-draw" pathLength="100" points="210,44 304,186 116,186" fill="rgba(22, 54, 107, 0.04)" stroke="#16366B" stroke-width="1.5" stroke-linejoin="round" />
          <path class="proto-motif-draw" pathLength="100" d="M 116 142 Q 163 92 210 130 T 304 118" fill="none" stroke="#087E8B" stroke-width="1.6" stroke-linecap="round" />
          <polygon points="304,186 322,176 322,196 304,206 286,196 286,176" fill="rgba(108, 63, 209, 0.06)" stroke="#6C3FD1" stroke-width="1.25" />
          <circle cx="210" cy="44" r="5" fill="#16366B" />
          <circle cx="116" cy="186" r="5" fill="#087E8B" />
          <circle cx="304" cy="186" r="5" fill="#6C3FD1" />
          <circle cx="210" cy="130" r="4" fill="#172033" />
          <text x="210" y="31" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16366B">HIGHER MATH</text>
          <text x="92" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065B64">PHYSICS</text>
          <text x="330" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4F28A4">CHEMISTRY</text>
        `,
        'TRI-SUBJECT SYNTHESIS • FIRST-PRINCIPLES DEPTH'
      );

    case 'success-mastery-curve':
      return wrapMotifFrame(
        id,
        variant,
        compact,
        '0 0 420 260',
        `
          <line x1="48" y1="210" x2="378" y2="210" stroke="#CBD5E1" stroke-width="1.25" />
          <line x1="48" y1="42" x2="48" y2="210" stroke="#CBD5E1" stroke-width="1.25" />
          <path d="M 56 192 Q 160 142 366 140" fill="none" stroke="#94A3B8" stroke-width="1.25" stroke-dasharray="4 4" />
          <path class="proto-motif-draw" pathLength="100" d="M 56 192 C 130 186, 178 134, 232 96 S 316 58, 366 54" fill="none" stroke="#087E8B" stroke-width="2" stroke-linecap="round" />
          <circle cx="232" cy="96" r="4.5" fill="#FFFFFF" stroke="#087E8B" stroke-width="2" />
          <circle cx="366" cy="54" r="5.5" fill="#16366B" stroke="#FFFFFF" stroke-width="1.5" />
          <text x="302" y="130" text-anchor="middle" font-size="10" font-weight="600" fill="#667085">Rote Plateau</text>
          <text x="292" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065B64">Conceptual Transfer</text>
        `,
        'M-DAT-01 • MASTERY GROWTH TRAJECTORY'
      );

    case 'golden-seat-locus':
      return wrapMotifFrame(
        id,
        variant,
        compact,
        '0 0 420 260',
        `
          <rect x="78" y="44" width="264" height="164" fill="rgba(214, 158, 46, 0.05)" stroke="#D69E2E" stroke-width="1.25" />
          <line x1="241" y1="44" x2="241" y2="208" stroke="#D69E2E" stroke-width="1" stroke-dasharray="4 4" />
          <line x1="241" y1="145" x2="342" y2="145" stroke="#D69E2E" stroke-width="1" stroke-dasharray="4 4" />
          <path class="proto-motif-draw" pathLength="100" d="M 78 208 A 163 163 0 0 1 241 44 A 101 101 0 0 1 342 145 A 63 63 0 0 1 279 208" fill="none" stroke="#975A16" stroke-width="1.75" stroke-linecap="round" />
          <circle cx="241" cy="145" r="5" fill="#D69E2E" stroke="#78350F" stroke-width="1.5" />
          <text x="159" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#975A16">1 : φ LOCUS</text>
        `,
        'M-GEO-01 • EQUIDISTANT FELLOWSHIP PARTITION'
      );

    case 'final-sprint-trajectory':
      return wrapMotifFrame(
        id,
        variant,
        compact,
        '0 0 420 260',
        `
          <line x1="44" y1="208" x2="378" y2="208" stroke="rgba(151, 90, 22, 0.35)" stroke-width="1.25" />
          <line x1="354" y1="46" x2="354" y2="208" stroke="#D69E2E" stroke-width="1.25" stroke-dasharray="4 4" />
          <path d="M 52 190 Q 210 176 354 64" fill="none" stroke="rgba(151, 90, 22, 0.25)" stroke-width="1.25" />
          <path class="proto-motif-draw" pathLength="100" d="M 52 190 C 144 166, 232 108, 354 64" fill="none" stroke="#975A16" stroke-width="2" stroke-linecap="round" />
          <circle cx="354" cy="64" r="6" fill="#D69E2E" stroke="#452102" stroke-width="1.75" />
          <text x="354" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350F">TARGET EXAM</text>
        `,
        'M-PHY-03 • SPRINT CONVERGENCE TRAJECTORY'
      );
  }
}
