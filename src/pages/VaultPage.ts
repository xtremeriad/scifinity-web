/* ==========================================================================
   PAGE 11 — THE VAULT VIEW CONTROLLER (PHASE 4.4 WAVE 4)
   Source: 12_THE_VAULT.md
   Editorial Knowledge Repository with accessible filtering & empty state
   ========================================================================== */

import { VAULT_CONTENT } from '../content/en/vault.ts';
import { renderStatusBadge } from '../components/global/StatusBadge.ts';

export function renderVaultPage(): string {
  const c = VAULT_CONTENT;
  const totalCount = c.resources.length;

  return `
    <main id="main-content" class="proto-vault">
      <!-- ==================================================================
           1. Editorial Hero
           ================================================================== -->
      <section class="proto-w4-hero">
        <div class="container">
          <div style="max-width: 780px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              ${c.hero.eyebrow}
            </span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">${c.hero.headline}</h1>
            <p class="text-lead proto-w4-prose mb-0" style="color: var(--color-text-secondary);">
              ${c.hero.supporting}
            </p>
            <div class="proto-vault-access-note">${c.hero.accessNotice}</div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. Accessible Category Filter & Resource Repository
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-vault-toolbar">
            <div>
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 6px;">
                RESOURCE REPOSITORY
              </span>
              <h2 class="text-h2 mb-0" style="color: var(--color-ink);">Analytical Tips &amp; Frameworks</h2>
            </div>

            <div class="proto-vault-filters" id="vaultCategoryFilters" role="group" aria-label="Filter Vault resources by category">
              ${c.categories.map((cat, i) => `
                <button
                  type="button"
                  class="btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-secondary'} vault-filter-btn"
                  data-category="${cat.name}"
                  data-cat-id="${cat.id}"
                  aria-pressed="${i === 0 ? 'true' : 'false'}"
                >
                  ${cat.name}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="proto-vault-status-bar" id="vaultResultCount" aria-live="polite">
            Showing ${totalCount} of ${totalCount} resources
          </div>

          <!-- Resource Entries Grid -->
          <div class="proto-vault-grid" id="vaultGrid">
            ${c.resources.map((res, idx) => `
              <article class="card proto-vault-item" data-category="${res.category}">
                <div>
                  <div class="proto-vault-meta">
                    <span class="text-label" style="color: var(--color-teal-dark); font-size: 11px;">
                      0${idx + 1} &middot; ${res.category}
                    </span>
                    <span class="text-small text-muted" style="font-weight: 600;">${res.level}</span>
                  </div>
                  <h3 class="text-h4 mb-3" style="font-size: 18.5px; color: var(--color-ink); line-height: 1.4;">
                    ${res.title}
                  </h3>
                  <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">
                    ${res.description}
                  </p>
                </div>

                <div class="proto-vault-footer">
                  <span>Full Guide Coming Soon &middot; ${res.readTime}</span>
                  <span style="color: var(--color-navy);">Free Resource</span>
                </div>
              </article>
            `).join('')}
          </div>

          <!-- Empty State for Planned / Unpopulated Categories -->
          <div class="proto-vault-empty" id="vaultEmptyState" hidden>
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
              PLANNED COLLECTION
            </span>
            <h3 class="text-h3 mb-2" style="color: var(--color-ink); font-size: 20px;">
              No Published Resources in This Category Yet
            </h3>
            <p class="text-body text-muted mb-5 mx-auto" style="max-width: 540px; line-height: 1.65;">
              This section is currently planned in our roadmap. You can explore all currently published guides in Physics, Mathematics, Study Tips, and Exam Tips.
            </p>
            <button type="button" class="btn btn-primary btn-sm" id="vaultResetFilterBtn">
              Show All Resources
            </button>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Planned Expansion Charter
           ================================================================== -->
      <section class="proto-section" style="background: #FAFBFD;">
        <div class="container">
          <div class="proto-vault-charter">
            <div class="flex items-center gap-3 flex-wrap mb-3">
              <span class="text-label" style="color: var(--color-teal-dark);">${c.plannedExpansion.eyebrow}</span>
              ${renderStatusBadge(c.plannedExpansion.status)}
            </div>
            <h2 class="text-h2 mb-3" style="color: var(--color-ink); font-size: 24px;">${c.plannedExpansion.headline}</h2>
            <p class="text-body text-muted mb-0" style="line-height: 1.7; font-size: 15.5px;">
              ${c.plannedExpansion.description}
            </p>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. Final Dark CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-5" style="color: #FFFFFF;">${c.cta.headline}</h2>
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
