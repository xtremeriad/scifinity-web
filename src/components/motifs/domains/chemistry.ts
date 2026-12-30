/* ==========================================================================
   SCIFINITY V3 DOMAIN MODULE — CHEMISTRY
   Plates: CHM-01 (Benzene Resonance), CHM-02 (Tetrahedral sp3),
           CHM-05 (Reaction Energy), CHM-06 (FCC Lattice), CHM-07 (Titration)
   ========================================================================== */

import { svgLabel, type AtlasPlateSpec } from '../atlasRenderer.ts';

export const CHM_01_BENZENE_SP3: AtlasPlateSpec = {
  id: 'CHM-01',
  domain: 'chemistry',
  title: 'Benzene Kekulé Resonance & Delocalized π-Ring',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="1220,150 1280,185 1280,255 1220,290 1160,255 1160,185" fill="none" stroke="#087E8B" stroke-width="2" stroke-opacity="0.38" />
    <circle cx="1220" cy="220" r="36" fill="none" stroke="#6C3FD1" stroke-width="1.6" stroke-opacity="0.34" stroke-dasharray="5 3" />
  `,
  detailLayer: `
    <line x1="1172" y1="192" x2="1172" y2="248" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.30" />
    <line x1="1220" y1="164" x2="1268" y2="192" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.30" />
    <line x1="1268" y1="248" x2="1220" y2="276" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.30" />
    ${svgLabel(1220, 314, 'sp² / 120°', '#087E8B', 0.56, 'middle')}
  `
};

export const CHM_02_TETRAHEDRAL_SP3: AtlasPlateSpec = {
  id: 'CHM-02',
  domain: 'chemistry',
  title: 'Tetrahedral sp³ Hybridization (109.5° Wedge-Dash)',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="1210" y1="240" x2="1210" y2="136" stroke="#16366B" stroke-width="2.2" stroke-opacity="0.40" />
    <line x1="1210" y1="240" x2="1306" y2="274" stroke="#16366B" stroke-width="2.2" stroke-opacity="0.40" />
    <polygon points="1210,240 1132,308 1144,322" fill="#087E8B" fill-opacity="0.36" stroke="#087E8B" stroke-width="1.2" stroke-opacity="0.42" />
    <g stroke="#6C3FD1" stroke-width="1.8" stroke-opacity="0.38">
      <line x1="1202" y1="246" x2="1206" y2="252" />
      <line x1="1188" y1="254" x2="1194" y2="262" />
      <line x1="1174" y1="262" x2="1182" y2="272" />
      <line x1="1160" y1="270" x2="1170" y2="282" />
    </g>
    <circle cx="1210" cy="240" r="11" fill="#FAFBFD" fill-opacity="0.92" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.35" />
    <text x="1210" y="244.5" text-anchor="middle" font-family="var(--font-sans)" font-size="13" font-weight="800" fill="#16366B" fill-opacity="0.86">C</text>
  `,
  detailLayer: `
    <path d="M 1210 202 A 38 38 0 0 1 1246 252" fill="none" stroke="#087E8B" stroke-width="1.4" stroke-opacity="0.46" />
    ${svgLabel(1210, 126, 'H', '#16366B', 0.78, 'middle')}
    ${svgLabel(1318, 282, 'H', '#16366B', 0.78)}
    ${svgLabel(1262, 224, '109.5°', '#087E8B', 0.78)}
  `
};

export const CHM_05_REACTION_ENERGY: AtlasPlateSpec = {
  id: 'CHM-05',
  domain: 'chemistry',
  title: 'Catalyzed vs Uncatalyzed Activation Energy Profile',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <path d="M 980 310 C 1060 310, 1090 156, 1145 156 S 1230 368, 1340 368" fill="none" stroke="#087E8B" stroke-width="2.2" stroke-opacity="0.38" />
    <path d="M 980 310 C 1060 310, 1095 224, 1145 224 S 1230 368, 1340 368" fill="none" stroke="#6C3FD1" stroke-width="1.6" stroke-opacity="0.30" stroke-dasharray="5 4" />
  `,
  detailLayer: `
    <line x1="980" y1="310" x2="1340" y2="310" stroke="#16366B" stroke-width="1.1" stroke-opacity="0.20" stroke-dasharray="4 4" />
    <line x1="1145" y1="156" x2="1145" y2="310" stroke="#087E8B" stroke-width="1.1" stroke-opacity="0.26" />
    ${svgLabel(1154, 188, 'E_a', '#087E8B', 0.58)}
    ${svgLabel(1300, 356, 'ΔH', '#16366B', 0.55)}
  `
};

export const CHM_06_FCC_LATTICE: AtlasPlateSpec = {
  id: 'CHM-06',
  domain: 'chemistry',
  title: 'Face-Centered Cubic Crystal Unit Cell',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="1180,185 1240,150 1300,185 1300,255 1240,290 1180,255" fill="none" stroke="#16366B" stroke-width="1.8" stroke-opacity="0.34" />
    <circle cx="1240" cy="220" r="4.5" fill="#087E8B" fill-opacity="0.48" />
    <circle cx="1240" cy="150" r="3.5" fill="#16366B" fill-opacity="0.42" />
    <circle cx="1180" cy="255" r="3.5" fill="#16366B" fill-opacity="0.42" />
    <circle cx="1300" cy="255" r="3.5" fill="#16366B" fill-opacity="0.42" />
  `,
  detailLayer: `
    <line x1="1180" y1="185" x2="1300" y2="255" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.22" stroke-dasharray="4 3" />
    <line x1="1300" y1="185" x2="1180" y2="255" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.22" stroke-dasharray="4 3" />
    <line x1="1240" y1="150" x2="1240" y2="290" stroke="#16366B" stroke-width="1.2" stroke-opacity="0.22" stroke-dasharray="4 3" />
    ${svgLabel(1240, 314, 'FCC (NaCl)', '#16366B', 0.52, 'middle')}
  `
};

export const CHM_07_TITRATION_CURVE: AtlasPlateSpec = {
  id: 'CHM-07',
  domain: 'chemistry',
  title: 'Acid-Base Titration Curve & Equivalence Point',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <line x1="1030" y1="380" x2="1340" y2="380" stroke="#16366B" stroke-width="1.3" stroke-opacity="0.30" />
    <line x1="1030" y1="130" x2="1030" y2="380" stroke="#16366B" stroke-width="1.3" stroke-opacity="0.30" />
    <path d="M 1042 350 C 1130 344, 1172 332, 1185 255 S 1236 164, 1326 156" fill="none" stroke="#087E8B" stroke-width="2.2" stroke-opacity="0.40" />
    <circle cx="1185" cy="255" r="5" fill="#6C3FD1" fill-opacity="0.55" />
  `,
  detailLayer: `
    <line x1="1030" y1="255" x2="1185" y2="255" stroke="#6C3FD1" stroke-width="1.1" stroke-opacity="0.28" stroke-dasharray="4 3" />
    <line x1="1185" y1="255" x2="1185" y2="380" stroke="#6C3FD1" stroke-width="1.1" stroke-opacity="0.28" stroke-dasharray="4 3" />
    ${svgLabel(1018, 259, 'pH 7', '#6C3FD1', 0.56, 'end')}
    ${svgLabel(1185, 398, 'V_eq', '#087E8B', 0.56, 'middle')}
  `
};
