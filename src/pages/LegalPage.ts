/* ==========================================================================
   LEGAL LANDING PAGE VIEW CONTROLLER
   Minimal navigation landing page linking to /privacy and /terms
   ========================================================================== */

export function renderLegalPage(): string {
  return `
    <main id="main-content" class="proto-founder">
      <section class="proto-w3-hero">
        <div class="container">
          <div style="max-width: 780px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">INSTITUTIONAL GOVERNANCE</span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">Legal Information</h1>
            <p class="text-lead proto-w3-prose mb-0" style="color: var(--color-text-secondary);">
              Access SCIFINITY's institutional governance documents below.
            </p>
          </div>
        </div>
      </section>

      <section class="proto-section" style="background: #FFFFFF;">
        <div class="container">
          <div class="proto-w3-grid-2">
            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy flex flex-col justify-between">
              <div>
                <span class="proto-w3-index">01 &middot; GOVERNANCE</span>
                <h2 class="text-h3 mb-2" style="font-size: 20px; color: var(--color-ink);">Privacy Policy</h2>
                <p class="text-body text-muted mb-6" style="line-height: 1.65;">
                  Information management and student data privacy practices at SCIFINITY.
                </p>
              </div>
              <div>
                <a href="/privacy" class="btn btn-secondary btn-sm" data-route="/privacy">
                  Read Privacy Policy &rarr;
                </a>
              </div>
            </div>

            <div class="proto-w3-ruled-item proto-w3-ruled-item--navy flex flex-col justify-between">
              <div>
                <span class="proto-w3-index">02 &middot; GOVERNANCE</span>
                <h2 class="text-h3 mb-2" style="font-size: 20px; color: var(--color-ink);">Terms &amp; Conditions</h2>
                <p class="text-body text-muted mb-6" style="line-height: 1.65;">
                  Academic expectations, batch attendance, and code of conduct.
                </p>
              </div>
              <div>
                <a href="/terms" class="btn btn-secondary btn-sm" data-route="/terms">
                  Read Terms &amp; Conditions &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}
