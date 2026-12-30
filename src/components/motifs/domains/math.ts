/* ==========================================================================
   SCIFINITY V3 DOMAIN MODULE — MATHEMATICS
   Plates: MTH-01 (+MTH-03), MTH-02, MTH-04, MTH-06, MTH-07, MTH-08
   ========================================================================== */

import { svgArrowHead, svgLabel, svgTicks, type AtlasPlateSpec } from '../atlasRenderer.ts';

export const MTH_01_UNIT_CIRCLE_CONIC: AtlasPlateSpec = {
  id: 'MTH-01',
  domain: 'math',
  title: 'Unit Circle Trigonometry & Conic Focus-Directrix',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <circle cx="1160" cy="260" r="148" fill="none" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.34" />
    <line x1="1160" y1="260" x2="1278" y2="171" stroke="#087E8B" stroke-width="2.2" stroke-opacity="0.42" />
    <line x1="1278" y1="260" x2="1278" y2="171" stroke="#087E8B" stroke-width="2" stroke-opacity="0.38" />
    <rect x="1268" y="250" width="10" height="10" fill="none" stroke="#087E8B" stroke-width="1.2" stroke-opacity="0.38" />
    <path d="M 1192 260 A 32 32 0 0 0 1185 241" fill="none" stroke="#087E8B" stroke-width="1.5" stroke-opacity="0.42" />
  `,
  detailLayer: `
    <line x1="970" y1="260" x2="1350" y2="260" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.20" />
    <line x1="1160" y1="84" x2="1160" y2="436" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.20" />
    <path d="M 1335 90 Q 1030 260 1335 430" fill="none" stroke="#6C3FD1" stroke-width="1.6" stroke-opacity="0.28" stroke-dasharray="5 4" />
    ${svgLabel(1286, 214, 'sin θ', '#087E8B', 0.58)}
    ${svgLabel(1206, 276, 'cos θ', '#6C3FD1', 0.58)}
  `
};

export const MTH_02_CIRCLE_THEOREM: AtlasPlateSpec = {
  id: 'MTH-02',
  domain: 'math',
  title: 'Circle Chord & Inscribed Angle Theorem',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <circle cx="1220" cy="260" r="108" fill="none" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.34" />
    <polygon points="1144,336 1296,336 1220,152" fill="none" stroke="#087E8B" stroke-width="1.8" stroke-opacity="0.38" />
    <line x1="1220" y1="260" x2="1144" y2="336" stroke="#6C3FD1" stroke-width="1.4" stroke-opacity="0.32" />
    <line x1="1220" y1="260" x2="1296" y2="336" stroke="#6C3FD1" stroke-width="1.4" stroke-opacity="0.32" />
  `,
  detailLayer: `
    <circle cx="1220" cy="260" r="3.5" fill="#16366B" fill-opacity="0.48" />
    <circle cx="1220" cy="152" r="3.5" fill="#087E8B" fill-opacity="0.48" />
    ${svgLabel(1220, 140, 'θ', '#087E8B', 0.55, 'middle')}
    ${svgLabel(1220, 286, '2θ', '#6C3FD1', 0.55, 'middle')}
  `
};

export const MTH_04_RIEMANN_INTEGRAL: AtlasPlateSpec = {
  id: 'MTH-04',
  domain: 'math',
  title: 'Riemann Definite Integral Partition',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <g fill="rgba(8, 126, 139, 0.08)" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.36">
      <rect x="1100" y="300" width="44" height="100" />
      <rect x="1144" y="256" width="44" height="144" />
      <rect x="1188" y="198" width="44" height="202" />
      <rect x="1232" y="156" width="44" height="244" />
      <rect x="1276" y="172" width="44" height="228" />
    </g>
    <path d="M 1065 344 C 1145 304, 1205 148, 1275 154 S 1335 210, 1370 228" fill="none" stroke="#16366B" stroke-width="2.2" stroke-opacity="0.42" />
  `,
  detailLayer: `
    <line x1="1050" y1="400" x2="1360" y2="400" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.22" />
    ${svgTicks(1100, 1320, 44, 400, 7, 1, 'x', '#16366B', 0.24)}
    ${svgLabel(1280, 138, '∫ f(x) dx', '#16366B', 0.58)}
  `
};

export const MTH_06_GOLDEN_SPIRAL: AtlasPlateSpec = {
  id: 'MTH-06',
  domain: 'math',
  title: 'Golden Ratio Partition & Logarithmic Spiral',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <rect x="920" y="96" width="420" height="260" fill="none" stroke="#975A16" stroke-width="1.6" stroke-opacity="0.34" />
    <path d="M 920 356 A 260 260 0 0 1 1180 96 A 160 160 0 0 1 1340 256 A 100 100 0 0 1 1240 356" fill="none" stroke="#975A16" stroke-width="2.2" stroke-opacity="0.44" />
  `,
  detailLayer: `
    <line x1="1180" y1="96" x2="1180" y2="356" stroke="#975A16" stroke-width="1.2" stroke-opacity="0.26" stroke-dasharray="4 4" />
    <line x1="1180" y1="256" x2="1340" y2="256" stroke="#975A16" stroke-width="1.2" stroke-opacity="0.24" stroke-dasharray="4 4" />
    ${svgLabel(1324, 120, 'φ = 1.618', '#78350F', 0.62, 'end')}
  `
};

export const MTH_07_ARGAND_PLANE: AtlasPlateSpec = {
  id: 'MTH-07',
  domain: 'math',
  title: 'Complex Argand Plane & Euler Rotation',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="1010" y1="300" x2="1350" y2="300" stroke="#16366B" stroke-width="1.5" stroke-opacity="0.32" />
    <line x1="1140" y1="110" x2="1140" y2="410" stroke="#16366B" stroke-width="1.5" stroke-opacity="0.32" />
    <line x1="1140" y1="300" x2="1280" y2="176" stroke="#6C3FD1" stroke-width="2.2" stroke-opacity="0.44" />
    ${svgArrowHead(1280, 176, -41.5, 7, '#6C3FD1', 0.44)}
    <path d="M 1184 300 A 44 44 0 0 0 1172 271" fill="none" stroke="#087E8B" stroke-width="1.6" stroke-opacity="0.42" />
  `,
  detailLayer: `
    <line x1="1280" y1="176" x2="1280" y2="300" stroke="#087E8B" stroke-width="1.2" stroke-opacity="0.28" stroke-dasharray="4 3" />
    <line x1="1140" y1="176" x2="1280" y2="176" stroke="#087E8B" stroke-width="1.2" stroke-opacity="0.28" stroke-dasharray="4 3" />
    ${svgLabel(1336, 290, 'Re', '#16366B', 0.56, 'end')}
    ${svgLabel(1150, 126, 'Im', '#16366B', 0.56)}
    ${svgLabel(1288, 168, 'z = r e^(iθ)', '#6C3FD1', 0.58)}
  `
};

export const MTH_08_GEOMETRIC_SERIES: AtlasPlateSpec = {
  id: 'MTH-08',
  domain: 'math',
  title: 'Infinite Geometric Series Convergence',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <rect x="1080" y="130" width="240" height="240" fill="none" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.34" />
    <rect x="1080" y="130" width="120" height="240" fill="rgba(8, 126, 139, 0.08)" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.36" />
    <rect x="1200" y="130" width="120" height="120" fill="rgba(108, 63, 209, 0.07)" stroke="#6C3FD1" stroke-width="1.4" stroke-opacity="0.34" />
    <rect x="1200" y="250" width="60" height="120" fill="rgba(8, 126, 139, 0.06)" stroke="#087E8B" stroke-width="1.2" stroke-opacity="0.32" />
    <rect x="1260" y="250" width="60" height="60" fill="none" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.30" />
  `,
  detailLayer: `
    ${svgLabel(1140, 256, '1/2', '#087E8B', 0.56, 'middle')}
    ${svgLabel(1260, 196, '1/4', '#6C3FD1', 0.56, 'middle')}
    ${svgLabel(1230, 316, '1/8', '#087E8B', 0.52, 'middle')}
    ${svgLabel(1200, 392, 'Σ 1/2ⁿ = 1', '#16366B', 0.58, 'middle')}
  `,
  mobile: {
    viewBox: '0 0 360 226',
    primaryLayer: `
      <rect x="92" y="12" width="176" height="176" fill="none" stroke="#16366B" stroke-width="2" stroke-opacity="0.56" />
      <rect x="92" y="12" width="88" height="176" fill="rgba(8, 126, 139, 0.12)" stroke="#087E8B" stroke-width="1.6" stroke-opacity="0.60" />
      <rect x="180" y="12" width="88" height="88" fill="rgba(108, 63, 209, 0.11)" stroke="#6C3FD1" stroke-width="1.6" stroke-opacity="0.56" />
      <rect x="180" y="100" width="44" height="88" fill="rgba(8, 126, 139, 0.10)" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.54" />
      <rect x="224" y="100" width="44" height="44" fill="rgba(108, 63, 209, 0.08)" stroke="#6C3FD1" stroke-width="1.2" stroke-opacity="0.48" />
      <rect x="224" y="144" width="22" height="44" fill="none" stroke="#087E8B" stroke-width="1" stroke-opacity="0.42" />
    `,
    detailLayer: `
      <text x="136" y="106" text-anchor="middle" font-family="var(--font-sans)" font-size="16" font-weight="700" fill="#087E8B" fill-opacity="0.90">1/2</text>
      <text x="224" y="62" text-anchor="middle" font-family="var(--font-sans)" font-size="15" font-weight="700" fill="#6C3FD1" fill-opacity="0.90">1/4</text>
      <text x="202" y="150" text-anchor="middle" font-family="var(--font-sans)" font-size="14" font-weight="700" fill="#087E8B" fill-opacity="0.90">1/8</text>
      <text x="180" y="214" text-anchor="middle" font-family="var(--font-sans)" font-size="16" font-weight="700" fill="#16366B" fill-opacity="0.90">Σ 1/2ⁿ = 1</text>
    `
  }
};
