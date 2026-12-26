/* ==========================================================================
   LEGAL / PRIVACY POLICY VIEW CONTROLLER
   Reflects actual client-side data collection, Google Apps Script endpoint,
   and pending backend/owner confirmations.
   ========================================================================== */

import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export function renderPrivacyPage(): string {
  const contact = SCIFINITY_OWNER_DATA.contact;
  const location = SCIFINITY_OWNER_DATA.locations.patuatuli;
  const policy = SCIFINITY_OWNER_DATA.privacyPolicy;

  return `
    <main id="main-content" class="proto-founder">
      <section class="proto-w3-hero">
        <div class="container">
          <div style="max-width: 780px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">INSTITUTIONAL GOVERNANCE</span>
            <h1 class="text-display mb-4" style="color: var(--color-ink);">Privacy Policy</h1>
            <div class="flex items-center gap-4 text-small text-muted flex-wrap">
              <span><strong>Effective Date:</strong> <span class="status-tag review">${policy.effectiveDate}</span></span>
              <span>&bull;</span>
              <span><strong>Last Updated:</strong> ${policy.lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="proto-section" style="background: #FFFFFF;">
        <div class="container">
          <div class="proto-w3-prose" style="line-height: 1.8;">

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">1. Scope of This Notice</h2>
            <p class="text-body text-muted mb-6" style="line-height: 1.7;">
              This Privacy Policy describes what personal information the SCIFINITY website collects on the client side, how that information is transmitted when you submit an admission or consultation enquiry, and which backend handling details remain subject to owner confirmation.
            </p>

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">2. Information Collected &amp; Transmitted on Submission</h2>
            <p class="text-body text-muted mb-3">When you submit the admission form on <code>/admission</code>, the website collects applicant-entered information alongside generated submission metadata:</p>
            <ul class="flex flex-col gap-2 mb-4" style="padding-left: 20px;">
              <li class="text-body text-muted">&bull; <strong>Applicant Name (Mandatory):</strong> Your full name.</li>
              <li class="text-body text-muted">&bull; <strong>Academic &amp; Batch Preferences (Mandatory):</strong> Target academic program (SSC, HSC, or Admission Test), target subjects of focus, preferred center (Uttara or Patuatuli), and preferred batch slot (Dawn, Zenith, Prime, or Vesper).</li>
              <li class="text-body text-muted">&bull; <strong>Contact Details:</strong> Contact phone number (mandatory) and email address (optional).</li>
              <li class="text-body text-muted">&bull; <strong>Statement of Motivation (Mandatory):</strong> Your free-text reason for applying (including consultation context if submitted via SCIFINITY Connect or Golden Seat links).</li>
            </ul>
            <p class="text-body text-muted mb-3">In addition to the fields above, the form includes:</p>
            <ul class="flex flex-col gap-2 mb-6" style="padding-left: 20px;">
              <li class="text-body text-muted">&bull; <strong>Generated Submission Metadata:</strong> A client-generated application reference ID, ISO submission timestamp, and submission source identifier (<code>Website</code>).</li>
              <li class="text-body text-muted">&bull; <strong>Anti-Spam Honeypot Field:</strong> A hidden form field used solely in the browser to detect and reject automated bot submissions before transmission.</li>
            </ul>

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">3. How Submissions Are Transmitted</h2>
            <p class="text-body text-muted mb-6" style="line-height: 1.7;">
              Submitted form data is sent directly from your browser over HTTPS (<code>POST</code>) to SCIFINITY’s configured <strong>Google Apps Script</strong> endpoint, along with a generated application reference ID and submission timestamp.
            </p>

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">4. Cookies, Analytics &amp; Browser Storage</h2>
            <p class="text-body text-muted mb-6" style="line-height: 1.7;">
              This website does not set advertising or analytics cookies, does not load third-party analytics pixels, and does not store personal form data in browser <code>localStorage</code>, <code>sessionStorage</code>, or <code>IndexedDB</code>. The site loads typography assets from Google Fonts.
            </p>

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">5. Backend Storage, Retention &amp; Access (Pending Owner Confirmation)</h2>
            <p class="text-body text-muted mb-3" style="line-height: 1.7;">
              Because the Google Apps Script backend operates outside this static website codebase, the following operational details are currently pending owner confirmation and backend verification:
            </p>
            <ul class="flex flex-col gap-2 mb-6" style="padding-left: 20px;">
              <li class="text-body text-muted">&bull; Specific downstream storage destination, notification workflow, and authorized personnel access controls within Google Workspace.</li>
              <li class="text-body text-muted">&bull; Exact data retention, archiving, and deletion timelines for enrolled and non-enrolled applicants.</li>
              <li class="text-body text-muted">&bull; Procedures for guardian consent verification for minor applicants (SSC/HSC) and handling data access, correction, or deletion requests.</li>
            </ul>

            <h2 class="text-h3 mb-3" style="font-size: 22px; color: var(--color-ink);">6. Official Contact Details</h2>
            <div class="p-4" style="background: var(--color-surface-muted); border-radius: var(--radius-sm); border: 1px solid var(--color-border);">
              <p class="text-body mb-2" style="color: var(--color-ink);"><strong>SCIFINITY Educational Administration</strong></p>
              <p class="text-small text-muted mb-1"><strong>Official Email:</strong> <a href="mailto:${contact.email}" style="color: var(--color-primary); font-weight: 600;">${contact.email}</a></p>
              <p class="text-small text-muted mb-1"><strong>Official Telephone:</strong> <a href="tel:${contact.phone}" style="color: var(--color-primary); font-weight: 600;">${contact.phone}</a></p>
              <p class="text-small text-muted mb-1"><strong>WhatsApp:</strong> <a href="https://wa.me/88${contact.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" style="color: var(--color-primary); font-weight: 600;">${contact.whatsapp}</a></p>
              <p class="text-small text-muted"><strong>Official Address:</strong> ${location.fullLocation}</p>
            </div>

            <div class="mt-8 pt-4" style="border-top: 1px solid var(--color-border);">
              <a href="/" class="btn btn-secondary btn-sm" data-route="/">
                &larr; Return to Home
              </a>
            </div>

          </div>
        </div>
      </section>
    </main>
  `;
}
