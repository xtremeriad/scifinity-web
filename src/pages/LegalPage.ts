/* ==========================================================================
   LEGAL LANDING PAGE VIEW CONTROLLER
   Minimal navigation landing page linking to /privacy and /terms
   ========================================================================== */

export function renderLegalPage(): string {
  return `
    <main id="main-content">
      <section class="section section-hero">
        <div class="container container-prose text-center">
          <span class="text-label mb-2" style="display: inline-block;">INSTITUTIONAL GOVERNANCE</span>
          <h1 class="text-h1 display-title mb-3" style="color: var(--color-ink);">Legal Information</h1>
          <p class="text-lead max-w-prose mx-auto" style="color: var(--color-text-secondary);">
            Access SCIFINITY's institutional governance documents below.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container container-prose">
          <div class="grid grid-2 gap-6">
            <div class="card card-interactive flex flex-col justify-between" style="padding: var(--space-6); background: #FFFFFF;">
              <div>
                <h2 class="text-h3 mb-2" style="font-size: 20px; color: var(--color-ink);">Privacy Policy</h2>
                <p class="text-body text-muted mb-6" style="line-height: 1.65;">
                  Information management and student data privacy practices at SCIFINITY.
                </p>
              </div>
              <a href="/privacy" class="btn btn-secondary btn-sm w-full" data-route="/privacy">
                Read Privacy Policy &rarr;
              </a>
            </div>

            <div class="card card-interactive flex flex-col justify-between" style="padding: var(--space-6); background: #FFFFFF;">
              <div>
                <h2 class="text-h3 mb-2" style="font-size: 20px; color: var(--color-ink);">Terms &amp; Conditions</h2>
                <p class="text-body text-muted mb-6" style="line-height: 1.65;">
                  Academic expectations, batch attendance, and code of conduct.
                </p>
              </div>
              <a href="/terms" class="btn btn-secondary btn-sm w-full" data-route="/terms">
                Read Terms &amp; Conditions &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}
