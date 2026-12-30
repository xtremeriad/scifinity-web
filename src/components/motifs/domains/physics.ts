/* ==========================================================================
   SCIFINITY V3 DOMAIN MODULE — PHYSICS
   Plates: PHY-01 (Prism Dispersion), PHY-02 (Double-Slit),
           PHY-03 (Inclined Plane FBD), PHY-04 (Projectile), PHY-07 (Pendulum)
   ========================================================================== */

import { svgArrowHead, svgLabel, type AtlasPlateSpec } from '../atlasRenderer.ts';

export const PHY_01_PRISM_DISPERSION: AtlasPlateSpec = {
  id: 'PHY-01',
  domain: 'physics',
  title: 'Snell Law Prism Refraction & Spectral Dispersion',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="1130,104 1000,346 1260,346" fill="rgba(8, 126, 139, 0.06)" stroke="#16366B" stroke-width="2" stroke-opacity="0.38" stroke-linejoin="round" />
    <line x1="870" y1="248" x2="1065" y2="224" stroke="#172033" stroke-width="2.2" stroke-opacity="0.38" />
    <line x1="1065" y1="224" x2="1195" y2="228" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.30" />
    <line x1="1195" y1="228" x2="1360" y2="260" stroke="#087E8B" stroke-width="2" stroke-opacity="0.40" />
    <line x1="1198" y1="236" x2="1360" y2="294" stroke="#6C3FD1" stroke-width="2" stroke-opacity="0.38" />
    <line x1="1201" y1="244" x2="1360" y2="328" stroke="#D69E2E" stroke-width="1.8" stroke-opacity="0.36" />
  `,
  detailLayer: `
    <line x1="1025" y1="202" x2="1105" y2="246" stroke="#16366B" stroke-width="1.1" stroke-opacity="0.22" stroke-dasharray="4 3" />
    ${svgArrowHead(1060, 225, -7, 7, '#172033', 0.42)}
    ${svgLabel(1324, 250, 'λ₁', '#087E8B', 0.58)}
    ${svgLabel(1324, 318, 'λ₂', '#6C3FD1', 0.58)}
  `
};

export const PHY_02_DOUBLE_SLIT: AtlasPlateSpec = {
  id: 'PHY-02',
  domain: 'physics',
  title: 'Double-Slit Huygens Wavefront Interference',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="110" y1="130" x2="110" y2="215" stroke="#16366B" stroke-width="2.5" stroke-opacity="0.36" />
    <line x1="110" y1="235" x2="110" y2="285" stroke="#16366B" stroke-width="2.5" stroke-opacity="0.36" />
    <line x1="110" y1="305" x2="110" y2="390" stroke="#16366B" stroke-width="2.5" stroke-opacity="0.36" />
    <path d="M 110 135 A 90 90 0 0 1 110 315" fill="none" stroke="#087E8B" stroke-width="1.7" stroke-opacity="0.38" />
    <path d="M 110 205 A 90 90 0 0 1 110 385" fill="none" stroke="#087E8B" stroke-width="1.7" stroke-opacity="0.38" />
  `,
  detailLayer: `
    <path d="M 110 165 A 60 60 0 0 1 110 285" fill="none" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.26" stroke-dasharray="4 3" />
    <path d="M 110 235 A 60 60 0 0 1 110 355" fill="none" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.26" stroke-dasharray="4 3" />
    ${svgLabel(94, 228, 'S₁', '#16366B', 0.56, 'end')}
    ${svgLabel(94, 298, 'S₂', '#16366B', 0.56, 'end')}
  `
};

export const PHY_03_INCLINED_PLANE: AtlasPlateSpec = {
  id: 'PHY-03',
  domain: 'physics',
  title: 'Inclined Plane Free-Body Force Decomposition',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="90,430 400,430 400,250" fill="rgba(22, 54, 107, 0.05)" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.36" />
    <rect x="225" y="315" width="44" height="28" transform="rotate(-30 247 329)" fill="#FFFFFF" stroke="#16366B" stroke-width="1.6" stroke-opacity="0.40" />
    <line x1="247" y1="329" x2="220" y2="282" stroke="#087E8B" stroke-width="1.9" stroke-opacity="0.44" />
    <line x1="247" y1="329" x2="247" y2="394" stroke="#6C3FD1" stroke-width="1.9" stroke-opacity="0.42" />
    ${svgArrowHead(220, 282, -120, 7, '#087E8B', 0.44)}
    ${svgArrowHead(247, 394, 90, 7, '#6C3FD1', 0.42)}
  `,
  detailLayer: `
    <line x1="247" y1="329" x2="198" y2="357" stroke="#975A16" stroke-width="1.5" stroke-opacity="0.34" stroke-dasharray="4 3" />
    ${svgLabel(214, 274, 'N', '#087E8B', 0.62)}
    ${svgLabel(256, 396, 'mg', '#6C3FD1', 0.62)}
    ${svgLabel(142, 418, 'θ = 30°', '#16366B', 0.52)}
  `
};

export const PHY_04_PROJECTILE_TRAJECTORY: AtlasPlateSpec = {
  id: 'PHY-04',
  domain: 'physics',
  title: 'Projectile Trajectory & Apex Velocity Vector',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <path d="M 860 390 Q 1100 104 1340 390" fill="none" stroke="#975A16" stroke-width="2.4" stroke-opacity="0.42" />
    <line x1="1100" y1="247" x2="1168" y2="247" stroke="#975A16" stroke-width="2" stroke-opacity="0.42" />
    <circle cx="1100" cy="247" r="5" fill="#D69E2E" fill-opacity="0.8" />
    ${svgArrowHead(1168, 247, 0, 7, '#975A16', 0.44)}
  `,
  detailLayer: `
    <line x1="860" y1="390" x2="1340" y2="390" stroke="#975A16" stroke-width="1.2" stroke-opacity="0.28" stroke-dasharray="5 4" />
    <line x1="860" y1="390" x2="928" y2="312" stroke="#78350F" stroke-width="1.8" stroke-opacity="0.38" />
    ${svgArrowHead(928, 312, -49, 7, '#78350F', 0.40)}
    ${svgLabel(1176, 251, 'v_y = 0', '#78350F', 0.65)}
    ${svgLabel(934, 308, 'v₀', '#78350F', 0.60)}
  `
};

export const PHY_07_SIMPLE_PENDULUM: AtlasPlateSpec = {
  id: 'PHY-07',
  domain: 'physics',
  title: 'Simple Pendulum & Restoring Torque',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="1120" y1="96" x2="1280" y2="96" stroke="#16366B" stroke-width="2" stroke-opacity="0.36" />
    <line x1="1200" y1="96" x2="1284" y2="312" stroke="#975A16" stroke-width="2" stroke-opacity="0.42" />
    <circle cx="1284" cy="312" r="14" fill="rgba(214, 158, 46, 0.22)" stroke="#975A16" stroke-width="2" stroke-opacity="0.46" />
    <path d="M 1136 300 A 210 210 0 0 0 1304 298" fill="none" stroke="#087E8B" stroke-width="1.3" stroke-opacity="0.30" stroke-dasharray="5 4" />
  `,
  detailLayer: `
    <line x1="1200" y1="96" x2="1200" y2="356" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.24" stroke-dasharray="4 4" />
    <line x1="1284" y1="312" x2="1284" y2="378" stroke="#6C3FD1" stroke-width="1.7" stroke-opacity="0.38" />
    ${svgArrowHead(1284, 378, 90, 6, '#6C3FD1', 0.40)}
    ${svgLabel(1216, 178, 'θ', '#975A16', 0.58)}
    ${svgLabel(1292, 374, 'mg', '#6C3FD1', 0.56)}
    ${svgLabel(1200, 404, 'T = 2π√(L/g)', '#16366B', 0.56, 'middle')}
  `,
  mobile: {
    viewBox: '0 0 360 220',
    primaryLayer: `
      <line x1="126" y1="16" x2="234" y2="16" stroke="#16366B" stroke-width="2.4" stroke-opacity="0.52" />
      <circle cx="180" cy="16" r="3.5" fill="#16366B" fill-opacity="0.62" />
      <line x1="180" y1="16" x2="246" y2="152" stroke="#975A16" stroke-width="2.4" stroke-opacity="0.68" />
      <circle cx="246" cy="152" r="13" fill="rgba(214, 158, 46, 0.28)" stroke="#975A16" stroke-width="2.2" stroke-opacity="0.72" />
      <path d="M 100 144 A 151 151 0 0 0 260 144" fill="none" stroke="#087E8B" stroke-width="1.6" stroke-opacity="0.46" stroke-dasharray="5 4" />
    `,
    detailLayer: `
      <line x1="180" y1="16" x2="180" y2="194" stroke="#16366B" stroke-width="1.4" stroke-opacity="0.34" stroke-dasharray="4 4" />
      <path d="M 180 68 A 52 52 0 0 0 202.7 62.8" fill="none" stroke="#975A16" stroke-width="1.6" stroke-opacity="0.62" />
      <line x1="246" y1="165" x2="246" y2="206" stroke="#6C3FD1" stroke-width="2" stroke-opacity="0.68" />
      ${svgArrowHead(246, 206, 90, 6.5, '#6C3FD1', 0.72)}
      <text x="196" y="88" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="#975A16" fill-opacity="0.88">θ</text>
      <text x="256" y="198" text-anchor="start" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="#6C3FD1" fill-opacity="0.88">mg</text>
      <text x="86" y="112" text-anchor="middle" font-family="var(--font-sans)" font-size="15" font-weight="700" fill="#16366B" fill-opacity="0.88">T = 2π√(L/g)</text>
    `
  }
};
