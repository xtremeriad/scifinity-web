/* ==========================================================================
   PAGE 08 — FOUNDER & MENTOR VIEW CONTROLLER (PHASE 4.3 WAVE 3)
   Source: 09_FOUNDER_AND_MENTOR.md
   Editorial Leadership Dossier preserving portrait, signature & approved copy
   ========================================================================== */

import { FOUNDER_CONTENT } from '../content/en/founder.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export function renderFounderPage(): string {
  const c = FOUNDER_CONTENT;
  const portraitUrl = SCIFINITY_OWNER_DATA.founder.portraitImagePath;
  const signatureUrl = SCIFINITY_OWNER_DATA.founder.signatureImagePath;

  return `
    <main id="main-content" class="proto-founder">
      <!-- ==================================================================
           1. Editorial Hero with 4:5 Portrait Frame & Signature
           ================================================================== -->
      <section class="proto-w3-hero">
        <div class="container">
          <div class="proto-founder-hero-grid">
            <div class="proto-founder-portrait-frame">
              <img
                src="${portraitUrl}"
                alt="Rashed-Uz-Zaman Noor — Founder &amp; Mentor, SCIFINITY"
                width="320"
                height="400"
                fetchpriority="high"
              />
            </div>

            <div>
              <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
                ${c.hero.eyebrow}
              </span>
              <h1 class="text-display mb-2" style="color: var(--color-ink);">
                ${c.hero.name}
              </h1>
              <p class="text-lead mb-3" style="color: var(--color-navy); font-weight: 700;">
                ${c.hero.headline}
              </p>
              <p class="text-lead proto-w3-prose mb-3" style="font-size: 17.5px; color: var(--color-ink); line-height: 1.65;">
                ${c.hero.credentials}
              </p>
              <p class="text-body text-muted mb-5" style="font-weight: 500;">
                ${c.hero.mentoringSpan}
              </p>

              <div>
                <img src="${signatureUrl}" alt="Signature of ${c.hero.name}" style="height: 52px; width: auto; object-fit: contain;" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           2. Approved Founder Statement
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF;">
        <div class="container">
          <div class="proto-founder-statement">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 14px;">
              ${c.approvedStatement.eyebrow}
            </span>
            <blockquote class="text-h3 mb-5" style="font-style: italic; font-weight: 600; line-height: 1.65; color: var(--color-ink);">
              ${c.approvedStatement.quote}
            </blockquote>
            <div class="flex flex-col items-center gap-2">
              <img src="${signatureUrl}" alt="Signature of ${c.hero.name}" style="height: 44px; width: auto; object-fit: contain;" />
              <p class="text-small mb-0" style="font-weight: 700; color: var(--color-navy);">
                — ${c.hero.name}, Founder &amp; Mentor
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           3. Origin Story (680 px Measure)
           ================================================================== -->
      <section class="proto-section" style="background: #FAFBFD; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-prose mx-auto">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 10px;">
              ${c.originStory.eyebrow}
            </span>
            <h2 class="text-h2 mb-6" style="color: var(--color-ink);">${c.originStory.headline}</h2>

            <div class="proto-founder-origin">
              ${c.originStory.paragraphs.map((p, idx) => `
                <p class="text-body ${idx < c.originStory.paragraphs.length - 1 ? 'mb-4' : 'mb-0'}" style="font-size: 17px; line-height: 1.75; color: var(--color-ink);">
                  ${p}
                </p>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           4. Mentorship Statement (High-Contrast Dark Band)
           ================================================================== -->
      <section class="proto-section section-dark">
        <div class="container">
          <div class="proto-w3-prose mx-auto">
            <span class="text-label" style="color: #93C5FD; display: block; margin-bottom: 10px;">
              ${c.philosophyStatement.eyebrow}
            </span>
            <h2 class="text-h2 mb-6" style="color: #FFFFFF;">${c.philosophyStatement.headline}</h2>

            <div class="proto-founder-dark-quotes">
              ${c.philosophyStatement.quote.map(q => `
                <div class="proto-founder-dark-quote-row">
                  <p class="text-lead mb-0" style="font-style: italic; color: #F8FAFC; line-height: 1.7;">
                    “${q}”
                  </p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- ==================================================================
           5. Subjects Personally Mentored (4-Column Hairline Strip)
           ================================================================== -->
      <section class="proto-section" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 8px;">
              ${c.subjectsTaught.eyebrow}
            </span>
            <h2 class="text-h2 mb-3" style="color: var(--color-ink);">${c.subjectsTaught.headline}</h2>
            <p class="text-body text-muted mb-0" style="line-height: 1.65;">${c.subjectsTaught.description}</p>
          </div>

          <div class="proto-w3-grid-4">
            ${c.subjectsTaught.subjects.map((s, idx) => `
              <div class="proto-w3-ruled-item proto-w3-ruled-item--navy">
                <span class="proto-w3-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-1" style="font-size: 18px; color: var(--color-ink);">${s.name}</h3>
                <p class="text-small text-muted mb-0" style="font-weight: 600;">${s.level}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           6. Credibility Standards (3-Column Hairline Ledger)
           ================================================================== -->
      <section class="proto-section" style="background: #FAFBFD;">
        <div class="container">
          <div class="proto-w3-prose mb-8">
            <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">
              ${c.credibilityStandards.eyebrow}
            </span>
            <h2 class="text-h2 mb-0" style="color: var(--color-ink);">${c.credibilityStandards.headline}</h2>
          </div>

          <div class="proto-w3-grid-3">
            ${c.credibilityStandards.points.map((pt, idx) => `
              <div class="proto-w3-ruled-item">
                <span class="proto-w3-index">0${idx + 1}</span>
                <h3 class="text-h4 mb-2" style="font-size: 18.5px; color: var(--color-ink);">${pt.title}</h3>
                <p class="text-body text-muted mb-0" style="line-height: 1.65;">${pt.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ==================================================================
           7. Final Dark CTA
           ================================================================== -->
      <section class="proto-section section-dark text-center">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-5" style="color: #FFFFFF;">${c.cta.headline}</h2>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.cta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.cta.primary.route}">
              ${c.cta.primary.label} &rarr;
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
