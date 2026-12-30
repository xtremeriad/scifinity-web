/* ==========================================================================
   SCIFINITY V3 DOMAIN MODULE — ENGINEERING & OPTICS
   Plates: ENG-01 (Wheatstone Bridge), ENG-02 (Vernier Scale),
           ENG-04 (Lissajous Figure), ENG-05 (Cantilever Beam), ENG-06 (Optical Bench)
   ========================================================================== */

import { svgArrowHead, svgLabel, svgTicks, type AtlasPlateSpec } from '../atlasRenderer.ts';

export const ENG_01_WHEATSTONE_BRIDGE: AtlasPlateSpec = {
  id: 'ENG-01',
  domain: 'engineering',
  title: 'Balanced Wheatstone Bridge Network',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="1180,150 1276,260 1180,370 1084,260" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-opacity="0.36" />
    <line x1="1180" y1="150" x2="1180" y2="370" stroke="#38BDF8" stroke-width="1.4" stroke-opacity="0.30" />
    <circle cx="1180" cy="260" r="22" fill="#0D1B36" stroke="#38BDF8" stroke-width="1.6" stroke-opacity="0.40" />
  `,
  detailLayer: `
    <line x1="1044" y1="260" x2="1084" y2="260" stroke="#94A3B8" stroke-width="1.3" stroke-opacity="0.28" />
    <line x1="1276" y1="260" x2="1316" y2="260" stroke="#94A3B8" stroke-width="1.3" stroke-opacity="0.28" />
    ${svgLabel(1180, 264, 'G', '#38BDF8', 0.58, 'middle')}
  `
};

export const ENG_02_VERNIER_SCALE: AtlasPlateSpec = {
  id: 'ENG-02',
  domain: 'engineering',
  title: 'Precision Vernier Caliper Scale (0.02)',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <rect x="88" y="290" width="320" height="40" fill="#FFFFFF" stroke="#16366B" stroke-width="1.4" stroke-opacity="0.34" />
    ${svgTicks(108, 388, 20, 290, 12, 2, 'x', '#16366B', 0.34)}
    <rect x="144" y="332" width="210" height="38" fill="#EBF7F9" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.38" />
    ${svgTicks(160, 340, 18, 332, 10, 5, 'x', '#087E8B', 0.38)}
  `,
  detailLayer: `
    ${svgLabel(160, 360, 'VERNIER EVIDENCE SCALE | 0.02', '#065B64', 0.68)}
  `
};

export const ENG_04_LISSAJOUS_FIGURE: AtlasPlateSpec = {
  id: 'ENG-04',
  domain: 'engineering',
  title: 'Oscilloscope Lissajous Phase Figure (1:2)',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <rect x="1080" y="140" width="240" height="240" rx="12" fill="none" stroke="#16366B" stroke-width="1.5" stroke-opacity="0.30" />
    <path d="M 1200 260 C 1270 165, 1305 355, 1200 260 C 1095 165, 1130 355, 1200 260 Z" fill="none" stroke="#087E8B" stroke-width="2.1" stroke-opacity="0.42" />
  `,
  detailLayer: `
    <line x1="1080" y1="260" x2="1320" y2="260" stroke="#16366B" stroke-width="1" stroke-opacity="0.20" stroke-dasharray="4 4" />
    <line x1="1200" y1="140" x2="1200" y2="380" stroke="#16366B" stroke-width="1" stroke-opacity="0.20" stroke-dasharray="4 4" />
    ${svgLabel(1200, 398, 'f_x : f_y = 1 : 2', '#087E8B', 0.56, 'middle')}
  `
};

export const ENG_05_CANTILEVER_BEAM: AtlasPlateSpec = {
  id: 'ENG-05',
  domain: 'engineering',
  title: 'Cantilever Beam Shear & Bending Dimensioning',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="1060" y1="170" x2="1060" y2="330" stroke="#16366B" stroke-width="3" stroke-opacity="0.38" />
    <rect x="1060" y="230" width="240" height="22" fill="rgba(22, 54, 107, 0.06)" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.36" />
    <line x1="1296" y1="170" x2="1296" y2="226" stroke="#087E8B" stroke-width="2" stroke-opacity="0.44" />
    ${svgArrowHead(1296, 226, 90, 7, '#087E8B', 0.44)}
  `,
  detailLayer: `
    <line x1="1060" y1="294" x2="1300" y2="294" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.30" />
    <line x1="1060" y1="286" x2="1060" y2="302" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.30" />
    <line x1="1300" y1="286" x2="1300" y2="302" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.30" />
    ${svgLabel(1306, 186, 'P', '#087E8B', 0.60)}
    ${svgLabel(1180, 312, 'L', '#6C3FD1', 0.58, 'middle')}
  `
};

export const ENG_06_OPTICAL_BENCH: AtlasPlateSpec = {
  id: 'ENG-06',
  domain: 'engineering',
  title: 'Biconvex Lens Ray Tracing Optical Bench',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <path d="M 1180 120 Q 1212 260 1180 400 Q 1148 260 1180 120 Z" fill="rgba(56, 189, 248, 0.08)" stroke="#38BDF8" stroke-width="1.8" stroke-opacity="0.38" />
    <line x1="1040" y1="205" x2="1180" y2="205" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.34" />
    <line x1="1180" y1="205" x2="1320" y2="305" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.34" />
    ${svgArrowHead(1250, 255, 35.5, 6, '#38BDF8', 0.40)}
  `,
  detailLayer: `
    <line x1="120" y1="260" x2="1340" y2="260" stroke="#38BDF8" stroke-width="1.2" stroke-opacity="0.22" stroke-dasharray="6 4" />
    <circle cx="1256" cy="260" r="3" fill="#38BDF8" fill-opacity="0.50" />
    ${svgLabel(1256, 248, 'F', '#38BDF8', 0.55, 'middle')}
  `
};
