/* ==========================================================================
   SCIFINITY SCIENTIFIC BACKGROUND SYSTEM V3 — SHARED ATLAS RENDERER
   Pure, static-first, tree-shakeable SVG plate renderer & inline UI icons.
   All decorative background SVGs carry aria-hidden="true" and focusable="false".
   ========================================================================== */

export type AtlasDomain = 'math' | 'physics' | 'chemistry' | 'engineering' | 'abstract';
export type AtlasTheme = 'light' | 'gold' | 'dark';
export type AtlasPlacement = 'hero' | 'section' | 'left-rail' | 'right-gutter';

export interface AtlasPlateSpec {
  id: string;
  domain: AtlasDomain;
  title: string;
  viewBox: string;
  primaryLayer: string;
  detailLayer: string;
  defs?: string;
  mobile?: {
    viewBox: string;
    primaryLayer: string;
    detailLayer: string;
    defs?: string;
  };
}

export interface AtlasRenderOptions {
  theme?: AtlasTheme;
  placement?: AtlasPlacement;
}

/** Generate collision-free SVG <defs> IDs namespaced by plate ID. */
export function atlasDefId(plateId: string, suffix: string): string {
  return `atlas-${plateId.toLowerCase().replace(/[^a-z0-9-]/g, '-')}-${suffix}`;
}

/** Render equally spaced ruler/scale ticks using pure SVG path segments. */
export function svgTicks(
  start: number,
  end: number,
  step: number,
  fixedCoord: number,
  length: number,
  majorEvery: number,
  axis: 'x' | 'y',
  stroke: string,
  opacity: number
): string {
  const segs: string[] = [];
  let idx = 0;
  for (let pos = start; pos <= end + 0.001; pos += step) {
    const len = idx % majorEvery === 0 ? length : length * 0.6;
    if (axis === 'x') {
      segs.push(`M ${pos} ${fixedCoord} v ${len}`);
    } else {
      segs.push(`M ${fixedCoord} ${pos} h ${len}`);
    }
    idx += 1;
  }
  return `<path d="${segs.join(' ')}" fill="none" stroke="${stroke}" stroke-width="1" stroke-opacity="${opacity}" />`;
}

/** Render a collision-free geometric arrowhead without <marker> IDs. */
export function svgArrowHead(
  tipX: number,
  tipY: number,
  angleDeg: number,
  size: number,
  stroke: string,
  opacity: number
): string {
  return `<polyline points="${-size},${-size * 0.55} 0,0 ${-size},${size * 0.55}" transform="translate(${tipX},${tipY}) rotate(${angleDeg})" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="${opacity}" />`;
}

/** Render a restrained technical plate label inside .atlas-detail. */
export function svgLabel(
  x: number,
  y: number,
  text: string,
  fill: string,
  opacity: number,
  anchor: 'start' | 'middle' | 'end' = 'start'
): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="var(--font-sans)" font-size="11" font-weight="700" fill="${fill}" fill-opacity="${opacity}">${text}</text>`;
}

/** Render an unboxed Academic Research Atlas plate inside a section. */
export function renderAtlasPlate(
  plate: AtlasPlateSpec,
  options: AtlasRenderOptions = {}
): string {
  const theme = options.theme ?? 'light';
  const placement = options.placement ?? 'section';
  const defsBlock = plate.defs ? `<defs>${plate.defs}</defs>` : '';
  const preserveAspect =
    placement === 'left-rail'
      ? 'xMinYMid meet'
      : placement === 'right-gutter'
        ? 'xMaxYMid meet'
        : 'xMidYMid meet';

  const mobileSvg = plate.mobile
    ? `
      <svg
        viewBox="${plate.mobile.viewBox}"
        preserveAspectRatio="xMidYMax meet"
        class="atlas-plate-svg atlas-plate-svg--mobile"
        aria-hidden="true"
        focusable="false"
      >
        ${plate.mobile.defs ? `<defs>${plate.mobile.defs}</defs>` : ''}
        <g class="atlas-primary">${plate.mobile.primaryLayer}</g>
        <g class="atlas-detail">${plate.mobile.detailLayer}</g>
      </svg>`
    : '';

  return `
    <div
      class="atlas-plate atlas-plate--${theme} atlas-plate--${placement}"
      data-atlas-plate="${plate.id}"
      data-atlas-domain="${plate.domain}"
      aria-hidden="true"
    >
      <svg
        viewBox="${plate.viewBox}"
        preserveAspectRatio="${preserveAspect}"
        class="atlas-plate-svg${plate.mobile ? ' atlas-plate-svg--desktop' : ''}"
        aria-hidden="true"
        focusable="false"
      >
        ${defsBlock}
        <g class="atlas-primary">${plate.primaryLayer}</g>
        <g class="atlas-detail">${plate.detailLayer}</g>
      </svg>
      ${mobileSvg}
    </div>
  `;
}

/** Render crisp inline UI micro-icons (arrows, stars, dots) replacing fragile Unicode glyphs. */
export function renderInlineIcon(
  name: 'arrow-right' | 'star' | 'dot',
  color = 'currentColor'
): string {
  if (name === 'arrow-right') {
    return `<svg class="atlas-ui-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><path d="M2 7h10M8.5 3.5L12 7l-3.5 3.5" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (name === 'star') {
    return `<svg class="atlas-ui-icon" width="12" height="12" viewBox="0 0 12 12" fill="${color}" aria-hidden="true" focusable="false"><polygon points="6,0.5 7.6,4.4 11.5,6 7.6,7.6 6,11.5 4.4,7.6 0.5,6 4.4,4.4"/></svg>`;
  }
  return `<svg class="atlas-ui-icon" width="8" height="8" viewBox="0 0 8 8" fill="${color}" aria-hidden="true" focusable="false"><circle cx="4" cy="4" r="3"/></svg>`;
}
