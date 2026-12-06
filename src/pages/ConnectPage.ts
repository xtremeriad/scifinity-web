/* ==========================================================================
   PAGE — SCIFINITY CONNECT VIEW CONTROLLER (PHASE 4.2 WAVE 2)
   Student & Guardian Consultation
   ========================================================================== */

import { CONNECT_CONTENT } from '../content/en/connect.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export function renderConnectPage(): string {
  const c = CONNECT_CONTENT;
  const contact = SCIFINITY_OWNER_DATA.contact;
  const loc = SCIFINITY_OWNER_DATA.locations;
  const whatsappDigits = contact.whatsapp.replace(/\D/g, '');
  const whatsappBookingHref = `https://wa.me/88${whatsappDigits}?text=Hello%20SCIFINITY,%20I%20would%20like%20to%20request%20a%20Consultation%20Appointment`;

  return `
    <main id="main-content" class="proto-connect">
      <!-- ================================================================= -->
      <!-- 1. EDITORIAL HERO                                                 -->
      <!-- ================================================================= -->
      <section class="proto-connect-hero">
        <div class="container">
          <div class="proto-connect-hero-grid">
            <div>
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
                ${c.identity.eyebrow} &middot; ${c.hero.appointmentLabel.toUpperCase()}
              </span>
              <h1 class="text-display mb-3" style="color: var(--color-ink);">
                ${c.identity.heading}
              </h1>
              <p class="text-lead mb-6" style="color: var(--color-navy); font-weight: 600;">
                ${c.identity.subheading}
              </p>

              <div class="flex gap-3 flex-wrap">
                <a href="#book-consultation" class="btn btn-primary btn-lg">
                  ${c.hero.cta} &rarr;
                </a>
                <a href="${whatsappBookingHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-lg">
                  Direct WhatsApp Request
                </a>
              </div>
            </div>

            <div class="proto-connect-hero-statement">
              <h2 class="text-h2 mb-4" style="color: var(--color-ink); line-height: 1.25;">
                ${c.hero.headline}
              </h2>
              <p class="text-body mb-4" style="color: var(--color-text-secondary); line-height: 1.7;">
                ${c.hero.supportingParagraphs[0]}
              </p>
              <p class="text-body mb-0" style="color: var(--color-text-secondary); line-height: 1.7;">
                ${c.hero.supportingParagraphs[1]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 2. WHO CAN BOOK A CONSULTATION? (3-COLUMN EDITORIAL LEDGER)       -->
      <!-- ================================================================= -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 36px;">
            <span class="text-label" style="color: var(--color-navy);">ELIGIBILITY &amp; REACH</span>
            <h2 class="text-h2 mt-2 mb-0" style="color: var(--color-ink);">${c.whoCanBook.heading}</h2>
          </div>

          <div class="proto-connect-ledger-3">
            ${c.whoCanBook.cards.map((card, idx) => `
              <div class="proto-connect-ledger-item">
                <span class="proto-connect-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="color: var(--color-ink);">${card.title}</h3>
                <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">
                  ${card.desc}
                </p>
              </div>
            `).join('')}
          </div>

          <div class="proto-connect-note">
            <p class="text-small text-muted mb-0" style="line-height: 1.6;">
              ${c.whoCanBook.eligibilityNote}
            </p>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 3. WHAT HAPPENS BEYOND THE CLASSROOM?                             -->
      <!-- ================================================================= -->
      <section class="proto-section" id="beyond-classroom" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: 760px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              OPENNESS &amp; EMOTIONAL REASSURANCE
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">
              ${c.beyondTheClassroom.heading}
            </h2>

            <blockquote class="proto-connect-pullquote">
              <p>“${c.beyondTheClassroom.supportingLine}”</p>
            </blockquote>

            <p class="text-body mb-0" style="font-size: 16.5px; line-height: 1.75; color: var(--color-text-secondary); max-width: var(--measure-prose);">
              ${c.beyondTheClassroom.body}
            </p>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 4. THE SCIFINITY CONNECT SUPPORT CYCLE (7-STAGE TIMELINE LEDGER)  -->
      <!-- ================================================================= -->
      <section class="proto-section" id="support-cycle" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-connect-split">
            <div class="proto-connect-sticky">
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 10px;">
                STRUCTURED METHODOLOGY
              </span>
              <h2 class="text-h2 mb-4" style="color: var(--color-ink);">${c.supportCycle.heading}</h2>
              <p class="text-body text-muted mb-0" style="font-size: 15.5px; line-height: 1.7;">
                An ongoing, mentor-led support process designed to identify root causes, adapt guidance, and monitor meaningful progress.
              </p>
            </div>

            <div class="proto-connect-timeline">
              ${c.supportCycle.stages.map(stage => `
                <div class="proto-connect-timeline-row">
                  <span class="proto-connect-timeline-step">${stage.step}</span>
                  <div>
                    <h3 class="text-h4 mb-1" style="color: var(--color-ink); font-size: 17px;">${stage.title}</h3>
                    <p class="text-body text-muted mb-0" style="font-size: 14.5px; line-height: 1.65;">
                      ${stage.desc}
                    </p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 5. THE SCIFINITY FEEDBACK LOOP                                    -->
      <!-- ================================================================= -->
      <section class="proto-section proto-connect-loop-band" id="feedback-loop">
        <div class="container">
          <div style="max-width: var(--measure-prose);">
            <span class="text-label" style="color: var(--color-gold-dark); display: block; margin-bottom: 10px;">
              FOLLOW-THROUGH PEDAGOGY
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.feedbackLoop.heading}</h2>
          </div>

          <div class="proto-connect-loop-track" aria-label="The SCIFINITY Feedback Loop steps">
            ${c.feedbackLoop.steps.map((step, idx) => `
              <span class="proto-connect-loop-node">
                <span style="font-size: 11px; opacity: 0.75;">0${idx + 1}</span>
                <span>${step}</span>
              </span>
              ${idx < c.feedbackLoop.steps.length - 1 ? '<span class="proto-connect-loop-arrow" aria-hidden="true">&rarr;</span>' : ''}
            `).join('')}
          </div>

          <div class="proto-connect-prose-2col">
            <p class="text-body mb-0" style="font-size: 15.5px; line-height: 1.7; color: var(--color-text);">
              ${c.feedbackLoop.explanation[0]}
            </p>
            <p class="text-body mb-0" style="font-size: 15.5px; line-height: 1.7; color: var(--color-text);">
              ${c.feedbackLoop.explanation[1]}
            </p>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 6. WHAT SCIFINITY MAY DO (3x3 HAIRLINE MATRIX)                    -->
      <!-- ================================================================= -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div style="max-width: var(--measure-prose); margin-bottom: 32px;">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              RESPONSIVE ACTION
            </span>
            <h2 class="text-h2 mb-2" style="color: var(--color-ink);">${c.practicalMeasures.heading}</h2>
            <p class="text-body text-muted mb-0">${c.practicalMeasures.subheading}</p>
          </div>

          <div class="proto-connect-matrix">
            ${c.practicalMeasures.measures.map((m, idx) => `
              <div class="proto-connect-matrix-cell">
                <span class="proto-connect-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="font-size: 15.5px; color: var(--color-navy);">${m.title}</h3>
                <p class="text-body text-muted mb-0" style="font-size: 14px; line-height: 1.6;">
                  ${m.desc}
                </p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 7. A PRIVATE CONVERSATION                                         -->
      <!-- ================================================================= -->
      <section class="proto-section" id="privacy" style="background: #FAFBFD; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-connect-split">
            <div>
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 10px;">
                CONFIDENTIALITY &amp; TRUST
              </span>
              <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.privacy.heading}</h2>
            </div>

            <div>
              <p class="text-lead mb-4" style="font-size: 17px; line-height: 1.7; color: var(--color-ink);">
                ${c.privacy.lead}
              </p>
              <p class="text-body text-muted mb-0" style="font-size: 15px; line-height: 1.7;">
                ${c.privacy.statement}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 8. BOOK A CONSULTATION & CAMPUS HUBS                              -->
      <!-- ================================================================= -->
      <section class="proto-section" id="book-consultation" style="background: #FFFFFF;">
        <div class="container">
          <div class="proto-connect-booking-grid">
            <!-- Left: Appointment Request -->
            <div>
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
                APPOINTMENT REQUEST
              </span>
              <h2 class="text-h2 mb-3" style="color: var(--color-ink);">${c.booking.heading}</h2>
              <p class="text-body text-muted mb-0" style="font-size: 15.5px; line-height: 1.65;">
                ${c.booking.supporting}
              </p>

              <ul class="proto-connect-checklist">
                ${c.booking.points.map(p => `
                  <li>
                    <span style="color: var(--color-teal-dark); font-weight: 700;" aria-hidden="true">&#10003;</span>
                    <span>${p}</span>
                  </li>
                `).join('')}
              </ul>

              <div class="flex flex-col gap-3">
                <a href="/admission?type=consultation" class="btn btn-primary btn-md w-full text-center" data-route="/admission?type=consultation">
                  Open Consultation Booking Form &rarr;
                </a>
                <a href="${whatsappBookingHref}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-md w-full text-center">
                  Request Appointment via WhatsApp: ${contact.whatsapp}
                </a>
              </div>
            </div>

            <!-- Right: Consultation Locations -->
            <div>
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 10px;">
                CAMPUS HUBS
              </span>
              <h2 class="text-h2 mb-3" style="color: var(--color-ink);">${c.locations.heading}</h2>
              <p class="text-body text-muted mb-0" style="font-size: 15px; line-height: 1.65;">
                ${c.locations.supporting}
              </p>

              <div class="proto-connect-hub-list">
                <div class="proto-connect-hub-row">
                  <div class="flex items-center justify-between gap-2 mb-1 flex-wrap">
                    <h3 class="text-h4 mb-0" style="color: var(--color-ink);">Uttara Center</h3>
                    <span class="text-label" style="color: var(--color-teal-dark);">By appointment</span>
                  </div>
                  <p class="text-body text-muted mb-1" style="font-size: 14.5px;">${loc.uttara.fullLocation}</p>
                  <span class="text-small" style="color: var(--color-text-secondary); font-weight: 600;">
                    Class Days: ${loc.uttara.scheduleDays}
                  </span>
                </div>

                <div class="proto-connect-hub-row">
                  <div class="flex items-center justify-between gap-2 mb-1 flex-wrap">
                    <h3 class="text-h4 mb-0" style="color: var(--color-ink);">Patuatuli Center</h3>
                    <span class="text-label" style="color: var(--color-teal-dark);">By appointment</span>
                  </div>
                  <p class="text-body text-muted mb-1" style="font-size: 14.5px;">${loc.patuatuli.fullLocation}</p>
                  <span class="text-small" style="color: var(--color-text-secondary); font-weight: 600;">
                    Class Days: ${loc.patuatuli.scheduleDays}
                  </span>
                </div>
              </div>

              <p class="text-small text-muted mb-0" style="line-height: 1.6;">
                For general questions before booking, you can also reach us via email at
                <a href="mailto:${contact.email}" style="color: var(--color-navy); font-weight: 600;">${contact.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 9. FINAL DIRECT CONTACT CTA                                       -->
      <!-- ================================================================= -->
      <section class="proto-section section-dark text-center">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">
            Have a Question or Concern to Discuss?
          </h2>
          <p class="text-lead mb-6 mx-auto" style="color: #94A3B8; max-width: 620px;">
            Consultations are open to students and guardians seeking thoughtful educational direction, academic debugging, and practical support.
          </p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="/admission?type=consultation" class="btn btn-primary btn-lg" data-route="/admission?type=consultation">
              Book a Consultation
            </a>
            <a href="https://wa.me/88${whatsappDigits}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white btn-lg">
              WhatsApp: ${contact.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}
