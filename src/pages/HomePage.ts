/* ==========================================================================
   PAGE 01 — HOME VIEW CONTROLLER (PHASE 3.1 PROTOTYPE 1)
   Editorial Experience: Reduced card count (10 cards), <= 6,500px height,
   <= 4 centered sections, interactive Hero/Loop/Bridge, preserved verbatim copy.
   ========================================================================== */

import { HOME_CONTENT } from '../content/en/home.ts';
import { BANGLA_CONTENT } from '../content/bn/index.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';
import { renderHeroVisual, bindHeroVisualEvents } from '../components/signature/HeroVisual.ts';
import { renderHomeLearningLoopPreview, bindHomeLearningLoopEvents } from '../components/signature/LearningSystemFlow.ts';
import { renderHomeBridgePreview, bindHomeBridgeEvents } from '../components/signature/TenMinuteBridge.ts';
import { store } from '../state/store.ts';

export function renderHomePage(): string {
  const c = HOME_CONTENT;
  const isBn = store.language === 'bn';
  const bn = BANGLA_CONTENT;

  return `
    <main id="main-content" class="proto-home">
      <!-- 1. Asymmetric Hero + Institutional Ledger Strip -->
      <section class="proto-hero">
        <div class="container">
          <div class="proto-hero-grid">
            <div ${isBn ? 'lang="bn"' : ''}>
              <span class="text-label" style="color: var(--color-navy); display: inline-block; margin-bottom: 14px;">
                ${isBn ? 'শিক্ষামূলক ইকোসিস্টেম &bull; প্রতিষ্ঠাকাল ২০১৪' : 'EDUCATIONAL ECOSYSTEM &bull; EST. 2014'}
              </span>
              <h1 class="proto-display-title">
                ${isBn ? bn.home.heroHeadline : c.hero.headline}
              </h1>
              <p class="text-lead mb-6" style="max-width: 560px; color: var(--color-text-secondary);">
                ${isBn ? bn.home.heroSupporting : c.hero.supporting}
              </p>
              <div class="flex gap-4 flex-wrap">
                <a href="${c.hero.primaryCta.route}" class="btn btn-primary btn-lg" data-route="${c.hero.primaryCta.route}">
                  ${isBn ? bn.global.applyCta : c.hero.primaryCta.label} &rarr;
                </a>
                <a href="${c.hero.secondaryCta.route}" class="btn btn-secondary btn-lg" data-route="${c.hero.secondaryCta.route}">
                  ${isBn ? bn.global.exploreSystemCta : c.hero.secondaryCta.label}
                </a>
              </div>
            </div>

            <div>
              ${renderHeroVisual()}
            </div>
          </div>

          <!-- Hairline Institutional Ledger Strip -->
          <div class="proto-ledger-strip" aria-label="SCIFINITY Institutional Overview">
            ${c.hero.pillars.map((p) => `
              <div class="proto-ledger-item">
                <span class="text-label tabular-nums" style="color: var(--color-teal-dark); display: block; margin-bottom: 4px;">${p.label}</span>
                <span style="font-size: 13.5px; font-weight: 700; color: var(--color-ink); line-height: 1.4; display: block;">${p.detail}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 2. The Core Question (Open Editorial Pull-Quote) -->
      <section class="proto-section proto-reveal" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-editorial-quote">
            <span class="text-label" style="color: var(--color-purple); display: block; margin-bottom: 12px;">${c.fundamentalQuestion.eyebrow}</span>
            <h2 class="text-h2 mb-4" style="color: var(--color-ink);" ${isBn ? 'lang="bn"' : ''}>
              "${isBn ? bn.home.fundamentalQuestion : c.fundamentalQuestion.headline}"
            </h2>
            <p class="text-lead mb-5" style="color: var(--color-text-secondary); max-width: var(--measure-prose);">
              ${c.fundamentalQuestion.description}
            </p>
            <a href="${c.fundamentalQuestion.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.fundamentalQuestion.cta.route}">
              ${c.fundamentalQuestion.cta.label} &rarr;
            </a>
          </div>
        </div>
      </section>

      <!-- 3. Core Pedagogical Pillars (Sticky Left-Rail Split + Consolidated Development Path) -->
      <section class="proto-section proto-reveal">
        <div class="container">
          <div class="proto-editorial-split">
            <div class="proto-sticky-rail">
              <span class="text-label" style="color: var(--color-navy); display: block; margin-bottom: 10px;">${c.beliefs.eyebrow}</span>
              <h2 class="text-h2 mb-4" style="color: var(--color-ink);">${c.beliefs.headline}</h2>
              <p class="text-body text-muted mb-5" style="max-width: 340px;">
                ${c.developmentPath.description}
              </p>
              <a href="${c.beliefs.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.beliefs.cta.route}">
                ${c.beliefs.cta.label} &rarr;
              </a>
            </div>

            <div>
              <div class="proto-pillar-list">
                ${c.beliefs.principles.map((pr, idx) => `
                  <div class="proto-pillar-row" style="--stagger-idx: ${idx};">
                    <span class="text-label tabular-nums" style="color: var(--color-teal-dark); padding-top: 4px;">0${idx + 1}</span>
                    <div>
                      <h3 class="text-h3" style="font-size: 20px; margin: 0 0 6px 0; color: var(--color-ink);">${pr.title}</h3>
                      <p class="text-body text-muted" style="margin: 0; max-width: var(--measure-prose);">${pr.text}</p>
                    </div>
                  </div>
                `).join('')}
              </div>

              <!-- Consolidated Student Development Path Summary (Full 8-phase progression on /system) -->
              <div style="margin-top: 28px; padding: 20px 24px; background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-md);">
                <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <span class="text-label" style="color: var(--color-navy);">${c.developmentPath.eyebrow} &bull; ${c.developmentPath.headline}</span>
                  <a href="/system" class="text-small" style="font-weight: 700; color: var(--color-teal-dark); text-decoration: none;" data-route="/system">View Full Progression &rarr;</a>
                </div>
                <p class="text-small text-muted" style="margin: 0; line-height: 1.7;">
                  ${c.developmentPath.milestones.map((m, i) => `<strong class="tabular-nums" style="color: var(--color-ink);">0${i + 1}.</strong> ${m}`).join(' &rarr; ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Interactive 9-Stage Learning Loop + 10-Minute Bridge -->
      <section class="proto-section proto-reveal" style="background: #FFFFFF; border-top: 1px solid var(--color-border); border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="flex items-end justify-between flex-wrap gap-4 mb-2">
            <div>
              <span class="text-label" style="color: var(--color-teal-dark);">${c.learningSystem.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-2" ${isBn ? 'lang="bn"' : ''}>${isBn ? bn.home.learningSystemHeadline : c.learningSystem.headline}</h2>
              <p class="text-lead text-muted" style="max-width: var(--measure-prose); margin: 0;">${c.learningSystem.description}</p>
            </div>
            <a href="${c.learningSystem.cta.route}" class="btn btn-primary btn-sm" data-route="${c.learningSystem.cta.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.exploreSystemCta : c.learningSystem.cta.label} &rarr;
            </a>
          </div>

          ${renderHomeLearningLoopPreview()}

          <!-- Integrated 10-Minute Bridge -->
          <div style="margin-top: 36px; padding-top: 32px; border-top: 1px solid var(--color-border);">
            <span class="text-label" style="color: var(--color-purple);">${c.tenMinuteBridge.eyebrow}</span>
            <h2 class="text-h2 mt-2 mb-2" ${isBn ? 'lang="bn"' : ''}>${isBn ? bn.home.bridgeHeadline : c.tenMinuteBridge.headline}</h2>
            <p class="text-lead text-muted" style="max-width: var(--measure-prose); margin: 0;">${c.tenMinuteBridge.description}</p>
            ${renderHomeBridgePreview()}
          </div>
        </div>
      </section>

      <!-- 5. Program Discovery (4 Structured Academic Cards) -->
      <section class="proto-section proto-reveal">
        <div class="container">
          <div class="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <span class="text-label">${c.programsSummary.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-0">${c.programsSummary.headline}</h2>
            </div>
            <a href="${c.programsSummary.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.programsSummary.cta.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.exploreProgramsCta : c.programsSummary.cta.label} &rarr;
            </a>
          </div>

          <div class="grid grid-4 gap-6">
            ${c.programsSummary.programs.map((prog) => `
              <div class="card card-interactive flex flex-col justify-between" style="${prog.id === 'final-sprint' ? 'border-color: rgba(214, 158, 46, 0.55); background: #FFFDF7;' : 'background: #FFFFFF;'}">
                <div>
                  <span class="text-label tabular-nums" style="color: ${prog.id === 'final-sprint' ? '#975A16' : 'var(--color-teal-dark)'}; display: block; margin-bottom: 8px;">${prog.classes}</span>
                  <h3 class="text-h3" style="font-size: 20px; margin-bottom: 8px; color: var(--color-ink);">${prog.title}</h3>
                  <p class="text-body text-muted mb-4" style="font-size: 14px; line-height: 1.6;">${prog.summary}</p>
                  <ul class="flex flex-col gap-1 mb-6" style="padding-left: 0; list-style: none; margin: 0;">
                    ${prog.subjects.map(s => `
                      <li class="text-small" style="color: var(--color-ink); font-weight: 500;">&bull; ${s}</li>
                    `).join('')}
                  </ul>
                </div>
                <a href="${prog.route}" class="btn btn-secondary btn-sm w-full" data-route="${prog.route}">
                  ${prog.id === 'final-sprint' ? 'Explore FINAL SPRINT &rarr;' : prog.id === 'admission' ? 'Explore Admission Track &rarr;' : `Explore ${prog.title} &rarr;`}
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Founder Spotlight (#0D1B36 Midnight Band + Studio-Harmonized Portrait) -->
      <section class="proto-section section-atmosphere-founder proto-reveal">
        <div class="container">
          <div class="grid grid-sidebar gap-8 items-center">
            <div class="flex justify-center">
              <div class="proto-founder-portrait-frame">
                <img
                  src="${SCIFINITY_OWNER_DATA.founder.portraitImagePath}"
                  alt="${c.founderSummary.name} — Founder &amp; Mentor, SCIFINITY"
                  width="300"
                  height="375"
                  loading="lazy"
                  decoding="async"
                  class="proto-founder-portrait-img"
                />
                <div class="proto-founder-portrait-vignette" aria-hidden="true"></div>
              </div>
            </div>

            <div>
              <span class="text-label" style="color: #93C5FD;">${c.founderSummary.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-1" style="color: #FFFFFF;">${c.founderSummary.name}</h2>
              <p class="text-lead" style="color: #E2E8F0; font-weight: 600; margin-bottom: 4px;" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? 'প্রতিষ্ঠাতা ও মেন্টর' : c.founderSummary.title}
              </p>
              <p class="text-small mb-5" style="color: #CBD5E1;">
                ${c.founderSummary.credentials} &bull; ${c.founderSummary.experience}
              </p>

              <blockquote style="margin: 0 0 24px 0; padding-left: 20px; border-left: 3px solid var(--color-teal); max-width: var(--measure-prose);">
                <p class="text-lead" style="font-style: italic; color: #F8FAFC; line-height: 1.7; margin: 0 0 8px 0;">
                  ${c.founderSummary.quote}
                </p>
                <footer class="text-small" style="color: #94A3B8; font-weight: 600;">— ${c.founderSummary.name}, Founder &amp; Mentor</footer>
              </blockquote>

              <div class="flex items-center gap-6 flex-wrap">
                <a href="${c.founderSummary.cta.route}" class="btn btn-outline-white btn-sm" data-route="${c.founderSummary.cta.route}" ${isBn ? 'lang="bn"' : ''}>
                  ${isBn ? bn.global.meetFounderCta : c.founderSummary.cta.label} &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. Verified Evidence + Interactive Mastery Triad + The Golden Seat -->
      <section class="proto-section proto-reveal" style="background: #FFFFFF; border-bottom: 1px solid var(--color-border);">
        <div class="container">
          <div class="proto-success-split mb-8">
            <div>
              <span class="text-label" style="color: var(--color-navy);">${c.storiesNotice.eyebrow} &bull; ROADMAP</span>
              <h2 class="text-h2 mt-2 mb-3" style="color: var(--color-ink);">${c.storiesNotice.headline}</h2>
              <p class="text-body text-muted mb-5" style="max-width: var(--measure-prose);">${c.storiesNotice.text}</p>
              <a href="${c.storiesNotice.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.storiesNotice.cta.route}">
                ${c.storiesNotice.cta.label} &rarr;
              </a>
            </div>

            <!-- Interactive Mastery Triad -->
            <div class="proto-triad-card" id="protoMasteryTriad" role="region" aria-label="Interactive SCIFINITY Mastery Triad">
              <div class="flex items-center justify-between mb-2">
                <span class="text-label" style="color: var(--color-teal-dark);">MASTERY TRIAD</span>
                <span class="text-small text-muted">Select a vertex</span>
              </div>
              <svg viewBox="0 0 320 218" width="100%" role="group" aria-label="Triad of Concept Clarity, Error Diagnosis, and Independent Mastery" style="max-width: 320px; height: auto; display: block; margin: 0 auto;">
                <title>Triad of Concept Clarity, Error Diagnosis, and Independent Mastery</title>
                <g aria-hidden="true">
                  <polygon points="160,36 52,168 268,168" fill="rgba(22, 54, 107, 0.04)" stroke="#CBD5E1" stroke-width="1.5" />
                  <line x1="160" y1="36" x2="160" y2="124" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="3 3" />
                  <line x1="52" y1="168" x2="160" y2="124" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="3 3" />
                  <line x1="268" y1="168" x2="160" y2="124" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="3 3" />
                  <circle cx="160" cy="124" r="22" fill="#16366B" />
                  <text x="160" y="127" fill="#FFFFFF" font-size="8.5" font-weight="800" text-anchor="middle" font-family="'Manrope', sans-serif">MASTERY</text>
                </g>
                <g class="proto-triad-node active" data-triad-node="clarity" tabindex="0" role="button" aria-label="Concept Clarity" aria-pressed="true">
                  <circle class="proto-triad-focus-ring" cx="160" cy="36" r="19" fill="none" stroke="#087E8B" stroke-width="2.5" stroke-dasharray="3 2" />
                  <circle cx="160" cy="36" r="14" fill="#FFFFFF" stroke="#087E8B" stroke-width="2.5" />
                  <circle cx="160" cy="36" r="5" fill="#087E8B" />
                  <text x="160" y="11" fill="#172033" font-size="10.5" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">Concept Clarity</text>
                </g>
                <g class="proto-triad-node" data-triad-node="diagnosis" tabindex="0" role="button" aria-label="Error Diagnosis" aria-pressed="false">
                  <circle class="proto-triad-focus-ring" cx="52" cy="168" r="19" fill="none" stroke="#6C3FD1" stroke-width="2.5" stroke-dasharray="3 2" />
                  <circle cx="52" cy="168" r="14" fill="#FFFFFF" stroke="#6C3FD1" stroke-width="2" />
                  <circle cx="52" cy="168" r="5" fill="#6C3FD1" />
                  <text x="52" y="205" fill="#172033" font-size="10.5" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">Error Diagnosis</text>
                </g>
                <g class="proto-triad-node" data-triad-node="independence" tabindex="0" role="button" aria-label="Independent Thinking" aria-pressed="false">
                  <circle class="proto-triad-focus-ring" cx="268" cy="168" r="19" fill="none" stroke="#D69E2E" stroke-width="2.5" stroke-dasharray="3 2" />
                  <circle cx="268" cy="168" r="14" fill="#FFFFFF" stroke="#D69E2E" stroke-width="2" />
                  <circle cx="268" cy="168" r="5" fill="#D69E2E" />
                  <text x="268" y="205" fill="#172033" font-size="10.5" font-weight="700" text-anchor="middle" font-family="'Manrope', sans-serif">Independence</text>
                </g>
              </svg>
              <div class="proto-schematic-caption" id="protoTriadCaption" aria-live="polite" style="margin-top: 10px; min-height: 46px;">
                <strong style="color: var(--color-navy);">Concept Clarity:</strong> Understanding why a formula works before applying it.
              </div>
            </div>
          </div>

          <!-- Warm Fellowship Banner (Non-card flat editorial band) -->
          <div style="background: #FEF9EC; border: 1px solid rgba(214, 158, 46, 0.45); border-left: 4px solid var(--color-gold); border-radius: var(--radius-md); padding: 22px 28px;">
            <div class="flex items-center justify-between flex-wrap gap-4 mb-3">
              <div>
                <span class="text-label" style="color: #854D0E;">${c.goldenSeat.eyebrow}</span>
                <h2 class="text-h2 mt-1 mb-0" style="color: #452102;">${c.goldenSeat.headline}</h2>
              </div>
              <a href="${c.goldenSeat.cta.route}" class="btn btn-gold" data-route="${c.goldenSeat.cta.route}" ${isBn ? 'lang="bn"' : ''}>
                ${isBn ? bn.global.exploreGoldenSeatCta : c.goldenSeat.cta.label} &rarr;
              </a>
            </div>
            <p class="text-lead" style="color: #582C03; margin: 0; max-width: var(--measure-prose);">
              ${c.goldenSeat.description}
            </p>
          </div>
        </div>
      </section>

      <!-- 8. The Vault Preview -->
      <section class="proto-section proto-reveal">
        <div class="container">
          <div class="flex items-end justify-between mb-6 flex-wrap gap-4">
            <div>
              <span class="text-label">${c.vaultSummary.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-1">${c.vaultSummary.headline}</h2>
              <p class="text-body text-muted mb-0" style="max-width: var(--measure-prose);">${c.vaultSummary.description}</p>
            </div>
            <a href="${c.vaultSummary.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.vaultSummary.cta.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.enterVaultCta : c.vaultSummary.cta.label} &rarr;
            </a>
          </div>

          <div class="grid grid-4 gap-4">
            ${c.vaultSummary.categories.map((cat, idx) => `
              <div class="card card-interactive" style="padding: var(--space-5); background: #FFFFFF;">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-label tabular-nums" style="color: var(--color-teal-dark);">0${idx + 1} &bull; FREE</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16366B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
                </div>
                <h3 class="text-h4" style="font-size: 17px; margin: 0; color: var(--color-ink);">${cat}</h3>
              </div>
            `).join('')}
          </div>
          <p class="text-small text-muted mt-4 mb-0">
            <strong style="color: var(--color-navy);">Roadmap:</strong> ${c.vaultSummary.plannedFeature}
          </p>
        </div>
      </section>

      <!-- 9. Editorial Collaboration & SCIFINITY Connect Diptych -->
      <section class="proto-reveal">
        <div class="container">
          <div class="proto-diptych">
            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-purple);">${c.collaborationIntro.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-3">${c.collaborationIntro.headline}</h2>
              <p class="text-lead mb-3" style="color: var(--color-purple); font-weight: 600;">${c.collaborationIntro.supportingLine}</p>
              <p class="text-body text-muted mb-5">${c.collaborationIntro.description}</p>
              <a href="${c.collaborationIntro.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.collaborationIntro.cta.route}">
                ${c.collaborationIntro.cta.label} &rarr;
              </a>
            </div>

            <div class="proto-diptych-col">
              <span class="text-label" style="color: var(--color-teal-dark);">${c.connectIntro.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-3">${c.connectIntro.headline}</h2>
              <p class="text-lead mb-3" style="color: var(--color-teal-dark); font-weight: 600;">${c.connectIntro.supportingLine}</p>
              <p class="text-body text-muted mb-3">${c.connectIntro.body}</p>
              <p class="text-body mb-5" style="font-weight: 700; color: var(--color-ink);">${c.connectIntro.subtext}</p>
              <a href="${c.connectIntro.cta.route}" class="btn btn-primary btn-sm" data-route="${c.connectIntro.cta.route}">
                ${c.connectIntro.cta.label} &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 10. Two Dhaka Locations -->
      <section class="proto-section proto-reveal">
        <div class="container">
          <div class="flex items-end justify-between mb-6 flex-wrap gap-4">
            <div>
              <span class="text-label">${c.locationsSummary.eyebrow}</span>
              <h2 class="text-h2 mt-2 mb-1">${c.locationsSummary.headline}</h2>
              <p class="text-body text-muted mb-0">${c.locationsSummary.description}</p>
            </div>
            <a href="${c.locationsSummary.cta.route}" class="btn btn-secondary btn-sm" data-route="${c.locationsSummary.cta.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.viewLocationsCta : c.locationsSummary.cta.label} &rarr;
            </a>
          </div>

          <div class="grid grid-2 gap-6">
            ${c.locationsSummary.locations.map(loc => `
              <div class="card card-interactive" style="padding: var(--space-6); background: #FFFFFF;">
                <div class="flex items-center justify-between mb-2">
                  <h3 class="text-h3" style="font-size: 20px; color: var(--color-ink); margin: 0;">${loc.name}</h3>
                  <span class="status-tag confirmed">Confirmed Hub</span>
                </div>
                <p class="text-small text-muted mb-3"><strong>Batches:</strong> ${loc.batches}</p>
                <p class="text-small mb-0" style="color: var(--color-ink);"><strong>Address:</strong> ${loc.address}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 11. Final Dark CTA Banner (Only centered section band) -->
      <section class="proto-section section-dark text-center" style="background: linear-gradient(180deg, #0D1B36 0%, #081020 100%);">
        <div class="container container-narrow">
          <h2 class="text-h2 mb-4" style="color: #FFFFFF;">${c.finalCta.headline}</h2>
          <p class="text-lead mb-6 mx-auto" style="color: #CBD5E1; max-width: 600px;">
            ${c.finalCta.description}
          </p>
          <div class="flex gap-4 justify-center flex-wrap">
            <a href="${c.finalCta.primary.route}" class="btn btn-primary btn-lg" data-route="${c.finalCta.primary.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.applyCta : c.finalCta.primary.label} &rarr;
            </a>
            <a href="${c.finalCta.secondary.route}" class="btn btn-outline-white btn-lg" data-route="${c.finalCta.secondary.route}" ${isBn ? 'lang="bn"' : ''}>
              ${isBn ? bn.global.exploreSystemCta : c.finalCta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  `;
}

function bindMasteryTriadEvents(): () => void {
  const root = document.getElementById('protoMasteryTriad');
  if (!root) return () => {};
  const captionEl = document.getElementById('protoTriadCaption');
  const details: Record<string, { title: string; text: string }> = {
    clarity: {
      title: 'Concept Clarity',
      text: 'Understanding why a formula works before applying it.'
    },
    diagnosis: {
      title: 'Error Diagnosis',
      text: 'Isolating the exact conceptual or calculation slip behind every mistake.'
    },
    independence: {
      title: 'Independent Thinking',
      text: 'Solving unfamiliar board and admission problems without memorized templates.'
    }
  };

  const activate = (key: string) => {
    const info = details[key];
    if (!info) return;
    root.querySelectorAll<HTMLElement>('[data-triad-node]').forEach(node => {
      const match = node.getAttribute('data-triad-node') === key;
      node.classList.toggle('active', match);
      node.setAttribute('aria-pressed', String(match));
      const outer = node.querySelector('circle');
      if (outer) outer.setAttribute('stroke-width', match ? '2.5' : '2');
    });
    if (captionEl) {
      captionEl.innerHTML = `<strong style="color: var(--color-navy);">${info.title}:</strong> ${info.text}`;
    }
  };

  const onClick = (e: Event) => {
    const target = (e.target as HTMLElement).closest('[data-triad-node]') as HTMLElement | null;
    const key = target?.getAttribute('data-triad-node');
    if (key) activate(key);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const target = (e.target as HTMLElement).closest('[data-triad-node]') as HTMLElement | null;
    if (!target) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const key = target.getAttribute('data-triad-node');
      if (key) activate(key);
    }
  };

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}

export function bindHomePageInteractions(): () => void {
  const cleanHero = bindHeroVisualEvents();
  const cleanLoop = bindHomeLearningLoopEvents();
  const cleanBridge = bindHomeBridgeEvents();
  const cleanTriad = bindMasteryTriadEvents();

  // Single shared IntersectionObserver for progressive reveals
  const revealNodes = Array.from(document.querySelectorAll<HTMLElement>('.proto-reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let observer: IntersectionObserver | null = null;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach(el => el.classList.add('is-visible'));
  } else {
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    revealNodes.forEach(el => observer?.observe(el));
  }

  return () => {
    cleanHero();
    cleanLoop();
    cleanBridge();
    cleanTriad();
    observer?.disconnect();
  };
}
