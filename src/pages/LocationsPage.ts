/* ==========================================================================
   PAGE 12 — LOCATIONS VIEW CONTROLLER (PHASE 4.2 WAVE 2)
   Source: 13_LOCATIONS.md
   Editorial campus dossiers, honest 4:3 schematic frames, tabular batch schedule.
   ========================================================================== */

import { LOCATIONS_CONTENT } from '../content/en/locations.ts';

function renderCampusSchematicFrame(campusId: string, campusName: string, address: string): string {
  const isUttara = campusId === 'uttara';
  const sectorLabel = isUttara ? 'NORTH DHAKA · SECTOR 9' : 'OLD DHAKA · KOTWALI';
  const pinCx = isUttara ? 245 : 155;
  const pinCy = isUttara ? 88 : 112;

  return `
    <div class="proto-loc-frame" role="img" aria-label="${campusName} schematic campus locator placeholder (${address})">
      <svg viewBox="0 0 400 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="grid-${campusId}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#CBD5E1" stroke-width="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill="url(#grid-${campusId})" />
        <path d="M24 140 C110 132, 168 92, 260 88 C312 86, 352 64, 384 48" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4" />
        <path d="M40 42 L356 144" stroke="#CBD5E1" stroke-width="1.2" />
        <circle cx="${pinCx}" cy="${pinCy}" r="26" fill="rgba(8, 126, 139, 0.12)" stroke="#087E8B" stroke-width="1.2" />
        <circle cx="${pinCx}" cy="${pinCy}" r="7" fill="#16366B" />
        <rect x="${pinCx - 54}" y="${pinCy + 16}" width="108" height="22" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="${pinCx}" y="${pinCy + 31}" text-anchor="middle" fill="#172033" font-size="10" font-weight="700" font-family="Manrope, sans-serif">
          ${campusName.toUpperCase()}
        </text>
      </svg>
      <div class="proto-loc-frame-caption">
        <span>${sectorLabel}</span>
        <span>Campus photography pending</span>
      </div>
    </div>
  `;
}

export function renderLocationsPage(): string {
  const c = LOCATIONS_CONTENT;

  return `
    <main id="main-content" class="proto-locations">
      <!-- ================================================================= -->
      <!-- 1. EDITORIAL HERO                                                 -->
      <!-- ================================================================= -->
      <section class="proto-loc-hero">
        <div class="container">
          <div style="max-width: 780px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
            <p class="text-lead mb-0" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
              ${c.hero.supporting}
            </p>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 2. SHARED SYSTEM PRINCIPLES (4-COLUMN HAIRLINE STRIP)             -->
      <!-- ================================================================= -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 32px;">
            <span class="text-label" style="color: var(--color-navy);">${c.sharedSystemPrinciples.eyebrow}</span>
            <h2 class="text-h2 mt-2 mb-0" style="color: var(--color-ink);">${c.sharedSystemPrinciples.headline}</h2>
          </div>

          <div class="proto-loc-standards">
            ${c.sharedSystemPrinciples.points.map((p, idx) => `
              <div class="proto-loc-standard-item">
                <span class="text-label" style="color: var(--color-teal-dark); font-size: 11px; display: block; margin-bottom: 8px;">
                  STANDARD 0${idx + 1}
                </span>
                <h3 class="text-h4 mb-2" style="font-size: 17px; color: var(--color-ink);">${p.title}</h3>
                <p class="text-small text-muted mb-0" style="line-height: 1.6;">${p.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 3. CAMPUS HUBS COMPARISON (EDITORIAL DOSSIERS)                    -->
      <!-- ================================================================= -->
      <section class="proto-section" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-loc-dossier-grid">
            ${c.locationsList.map(loc => `
              <article class="proto-loc-dossier">
                <div>
                  <!-- Campus Header -->
                  <div class="mb-2">
                    <h2 class="text-h2 mb-1" style="font-size: 28px; color: var(--color-ink);">${loc.name}</h2>
                    <span class="text-small text-muted" style="font-weight: 600;">${loc.city}</span>
                  </div>

                  <!-- Honest 4:3 Schematic Campus Frame -->
                  ${renderCampusSchematicFrame(loc.id, loc.name, loc.addressRequired)}

                  <!-- Structured Campus Metadata Ledger -->
                  <div class="proto-loc-meta-ledger">
                    <div class="proto-loc-meta-row">
                      <span class="text-label" style="font-size: 11px; display: block; margin-bottom: 4px; color: var(--color-text-muted);">
                        Official Location
                      </span>
                      <span style="font-size: 15.5px; font-weight: 600; color: var(--color-ink);">
                        ${loc.addressRequired}
                      </span>
                    </div>

                    <div class="proto-loc-meta-row">
                      <span class="text-label" style="font-size: 11px; display: block; margin-bottom: 4px; color: var(--color-teal-dark);">
                        Class Days
                      </span>
                      <strong style="font-size: 15px; color: var(--color-ink);">${loc.daysSchedule}</strong>
                    </div>

                    <div class="proto-loc-meta-row">
                      <span class="text-label" style="font-size: 11px; display: block; margin-bottom: 4px; color: var(--color-text-muted);">
                        Daily Batch Timings
                      </span>
                      <div class="proto-loc-batch-grid">
                        ${loc.batches.map(b => `
                          <div class="proto-loc-batch-chip">${b}</div>
                        `).join('')}
                      </div>
                    </div>
                  </div>

                  <!-- Existing Campus Narrative Paragraphs -->
                  <p class="proto-loc-story">${loc.story}</p>

                  <!-- THE ENVIRONMENT -->
                  <div class="proto-loc-environment">
                    <span class="text-label" style="font-size: 11px; display: block; color: var(--color-teal-dark);">
                      THE ENVIRONMENT
                    </span>
                    <div class="proto-loc-env-list">
                      ${loc.environment.map(item => `
                        <div class="proto-loc-env-item">
                          <span style="color: var(--color-teal-dark); font-weight: 700;" aria-hidden="true">&#10022;</span>
                          <span>${item}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                </div>

                <!-- Application CTA -->
                <div class="mt-6 pt-4" style="border-top: 1px solid var(--color-border);">
                  <a href="/admission?loc=${loc.id}" class="btn btn-primary btn-md w-full text-center" data-route="/admission">
                    Apply for ${loc.name} Placement &rarr;
                  </a>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 4. MASTER DAILY SCHEDULE BAR (4-COLUMN TABULAR)                   -->
      <!-- ================================================================= -->
      <section class="proto-section" style="background: #FFFFFF;">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 24px;">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 6px;">
              STANDARDIZED TIME SLOTS
            </span>
            <h2 class="text-h3 mb-0" style="color: var(--color-ink);">Master Daily Schedule Across Batches</h2>
          </div>

          <div class="proto-loc-schedule-bar">
            ${c.standardTimings.map(st => `
              <div class="proto-loc-schedule-cell">
                <span class="proto-loc-schedule-name">${st.name}</span>
                <span class="proto-loc-schedule-time">${st.time}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 5. FINAL DARK CTA                                                 -->
      <!-- ================================================================= -->
      <section class="proto-section section-dark text-center">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">${c.cta.headline}</h2>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.cta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.cta.primary.route}">
              ${c.cta.primary.label}
            </a>
            <a href="${c.cta.secondary.route}" class="btn btn-outline-white btn-lg" data-route="${c.cta.secondary.route}">
              ${c.cta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}
