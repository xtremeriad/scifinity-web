/* ==========================================================================
   MOBILE NAVIGATION DRAWER COMPONENT
   Phase 3.2 — Consistent Grouped Hierarchy Across All Applicable Public Routes
   ========================================================================== */

import { store } from '../../state/store.ts';

function renderProtoDrawerGroup(
  id: string,
  titleEn: string,
  titleBn: string,
  links: Array<{ labelEn: string; labelBn: string; route: string; isGold?: boolean }>,
  defaultOpen: boolean,
  isBn: boolean,
  currentRoute: string
): string {
  return `
    <div class="proto-drawer-group">
      <button
        type="button"
        class="proto-drawer-toggle"
        aria-expanded="${defaultOpen}"
        aria-controls="proto-drawer-panel-${id}"
        data-drawer-toggle="${id}"
      >
        <span>${isBn ? titleBn : titleEn}</span>
        <span aria-hidden="true">${defaultOpen ? '−' : '+'}</span>
      </button>
      <div class="proto-drawer-panel ${defaultOpen ? 'open' : ''}" id="proto-drawer-panel-${id}">
        ${links.map(l => {
          const isActive = currentRoute === l.route;
          return `
            <a
              href="${l.route}"
              class="proto-drawer-link ${l.isGold ? 'is-gold' : ''} ${isActive ? 'active' : ''}"
              data-nav-link
              data-route="${l.route}"
              ${isActive ? 'aria-current="page"' : ''}
            >
              <span>${isBn ? l.labelBn : l.labelEn}</span>
              ${l.isGold ? '<span style="font-size: 10px; font-weight: 800; letter-spacing: 0.05em;">SCHOLARSHIP</span>' : ''}
            </a>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderMobileNav(currentRoute: string): string {
  const isBn = store.language === 'bn';

  const isAboutActive = ['/why-scifinity', '/founder', '/success', '/locations'].includes(currentRoute);
  const isProgramsActive = currentRoute === '/' || currentRoute.startsWith('/programs') || currentRoute === '/golden-seat';
  const isResourcesActive = ['/vault', '/collaboration'].includes(currentRoute);

  return `
    <div class="mobile-drawer proto-drawer ${store.isMobileNavOpen ? 'open' : ''}" id="mobileDrawer" aria-hidden="${!store.isMobileNavOpen}" role="dialog" aria-modal="true" aria-label="Mobile Navigation" lang="${isBn ? 'bn' : 'en'}">
      <div class="mobile-drawer-content">
        <div class="flex items-center justify-between mb-4">
          <a href="/" class="brand-logo" data-route="/" aria-label="SCIFINITY Home">
            <span class="brand-wordmark" aria-hidden="true">SCIFINITY</span>
          </a>
          <button type="button" id="mobileDrawerClose" class="btn btn-secondary btn-sm" aria-label="Close menu" style="min-width: 48px; min-height: 48px;">
            ✕
          </button>
        </div>

        <nav class="proto-drawer-scroll" role="navigation" aria-label="Mobile Navigation Links">
          <a
            href="/"
            class="proto-drawer-link ${currentRoute === '/' ? 'active' : ''}"
            data-nav-link
            data-route="/"
            style="color: ${currentRoute === '/' ? 'var(--color-navy)' : 'var(--color-ink)'}; font-weight: 700;"
            ${currentRoute === '/' ? 'aria-current="page"' : ''}
          >
            ${isBn ? 'হোম' : 'Home'}
          </a>

          ${renderProtoDrawerGroup('about', 'About', 'আমাদের সম্পর্কে', [
            { labelEn: 'Why SCIFINITY', labelBn: 'কেন সাইফিনিটি', route: '/why-scifinity' },
            { labelEn: 'Founder & Mentor', labelBn: 'প্রতিষ্ঠাতা ও মেন্টর', route: '/founder' },
            { labelEn: 'Success & Stories', labelBn: 'সাফল্য ও গল্প', route: '/success' },
            { labelEn: 'Locations', labelBn: 'লোকেশনসমূহ', route: '/locations' }
          ], isAboutActive, isBn, currentRoute)}

          <a
            href="/system"
            class="proto-drawer-link ${currentRoute === '/system' ? 'active' : ''}"
            data-nav-link
            data-route="/system"
            style="color: ${currentRoute === '/system' ? 'var(--color-navy)' : 'var(--color-ink)'}; font-weight: 700; border-bottom: 1px solid var(--color-border);"
            ${currentRoute === '/system' ? 'aria-current="page"' : ''}
          >
            ${isBn ? 'আমাদের পদ্ধতি' : 'Our System'}
          </a>

          ${renderProtoDrawerGroup('programs', 'Programs', 'প্রোগ্রামসমূহ', [
            { labelEn: 'Programs', labelBn: 'প্রোগ্রামসমূহ', route: '/programs' },
            { labelEn: 'SSC Batch', labelBn: 'এসএসসি প্রোগ্রাম', route: '/programs/ssc' },
            { labelEn: 'HSC Batch', labelBn: 'এইচএসসি প্রোগ্রাম', route: '/programs/hsc' },
            { labelEn: 'Admission Batch', labelBn: 'অ্যাডমিশন টেস্ট', route: '/programs/admission' },
            { labelEn: 'FINAL SPRINT Batch', labelBn: 'ফাইনাল স্প্রিন্ট ব্যাচ', route: '/programs/final-sprint' },
            { labelEn: 'The Golden Seat', labelBn: 'দ্য গোল্ডেন সিট', route: '/golden-seat', isGold: true }
          ], isProgramsActive, isBn, currentRoute)}

          ${renderProtoDrawerGroup('resources', 'Resources', 'রিসোর্সসমূহ', [
            { labelEn: 'The Vault', labelBn: 'দ্য ভল্ট', route: '/vault' },
            { labelEn: 'Collaboration', labelBn: 'সহযোগিতা', route: '/collaboration' }
          ], isResourcesActive, isBn, currentRoute)}

          <a
            href="/connect"
            class="proto-drawer-link ${currentRoute === '/connect' ? 'active' : ''}"
            data-nav-link
            data-route="/connect"
            style="color: ${currentRoute === '/connect' ? 'var(--color-navy)' : 'var(--color-ink)'}; font-weight: 700;"
            ${currentRoute === '/connect' ? 'aria-current="page"' : ''}
          >
            ${isBn ? 'সাইফিনিটি কানেক্ট' : 'SCIFINITY Connect'}
          </a>
        </nav>

        <div class="proto-drawer-footer flex flex-col gap-3">
          <div class="flex items-center justify-between" style="background: var(--color-surface-muted); border-radius: var(--radius-sm); padding: 12px 16px;">
            <span class="text-small" style="font-weight: 600;">Language / ভাষা</span>
            <div class="lang-toggle" role="group" aria-label="Language selector">
              <button type="button" class="lang-btn ${!isBn ? 'active' : ''}" data-lang="en" aria-pressed="${!isBn}">EN</button>
              <button type="button" class="lang-btn ${isBn ? 'active' : ''}" data-lang="bn" lang="bn" aria-pressed="${isBn}">বাংলা</button>
            </div>
          </div>

          <a href="/admission" class="btn btn-primary w-full" data-route="/admission" style="min-height: 48px;">
            ${isBn ? 'ভর্তি আবেদন করুন' : 'Apply for Admission'}
          </a>
        </div>
      </div>
    </div>
  `;
}

export function bindPrototypeMobileNavEvents(): () => void {
  const drawer = document.getElementById('mobileDrawer');
  if (!drawer || !drawer.classList.contains('proto-drawer')) return () => {};

  const onClick = (e: Event) => {
    const toggle = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-drawer-toggle]');
    if (!toggle) return;
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    const nextOpen = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(nextOpen));
    panel.classList.toggle('open', nextOpen);
    const symbolEl = toggle.querySelector('span[aria-hidden="true"]');
    if (symbolEl) symbolEl.textContent = nextOpen ? '−' : '+';
  };

  drawer.addEventListener('click', onClick);
  return () => drawer.removeEventListener('click', onClick);
}
