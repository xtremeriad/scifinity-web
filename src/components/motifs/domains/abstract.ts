/* ==========================================================================
   SCIFINITY V3 DOMAIN MODULE — ABSTRACT & ARCHITECTURAL
   Plates: ABS-01 (Isometric Blueprint), ABS-02 (Knowledge Graph),
           ABS-03 (Geodesic Dome)
   ========================================================================== */

import type { AtlasPlateSpec } from '../atlasRenderer.ts';

export const ABS_01_ISOMETRIC_BLUEPRINT: AtlasPlateSpec = {
  id: 'ABS-01',
  domain: 'abstract',
  title: 'Isometric Technical Blueprint Framing',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <polygon points="1180,140 1270,235 1180,330 1090,235" fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-opacity="0.34" />
    <polygon points="1260,180 1340,320 1180,320" fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-opacity="0.30" />
  `,
  detailLayer: `
    <circle cx="1180" cy="235" r="115" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-opacity="0.18" stroke-dasharray="5 5" />
    <circle cx="1260" cy="260" r="105" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-opacity="0.18" stroke-dasharray="5 5" />
  `
};

export const ABS_02_KNOWLEDGE_GRAPH: AtlasPlateSpec = {
  id: 'ABS-02',
  domain: 'abstract',
  title: 'Dual-Pathway Equilibrium & Ecosystem Graph',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <circle cx="1170" cy="260" r="64" fill="none" stroke="#6C3FD1" stroke-width="1.6" stroke-opacity="0.30" />
    <circle cx="1240" cy="260" r="64" fill="none" stroke="#087E8B" stroke-width="1.6" stroke-opacity="0.30" />
  `,
  detailLayer: `
    <line x1="1205" y1="184" x2="1205" y2="336" stroke="#16366B" stroke-width="1.1" stroke-opacity="0.22" stroke-dasharray="4 4" />
  `
};

export const ABS_03_GEODESIC_DOME: AtlasPlateSpec = {
  id: 'ABS-03',
  domain: 'abstract',
  title: 'Geodesic Triangulated Dome Arc',
  viewBox: '0 0 1440 520',
  primaryLayer: `
    <circle cx="1200" cy="260" r="110" fill="none" stroke="#38BDF8" stroke-width="1.6" stroke-opacity="0.32" />
    <polygon points="1200,150 1295,315 1105,315" fill="none" stroke="#38BDF8" stroke-width="1.3" stroke-opacity="0.26" />
  `,
  detailLayer: `
    <circle cx="1200" cy="260" r="64" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-opacity="0.20" stroke-dasharray="4 4" />
  `
};
