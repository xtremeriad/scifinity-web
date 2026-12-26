/* ==========================================================================
   HEADER & NAVIGATION COMPONENT
   Official Brand System v1.0 + Phase 3.2 Global Grouped Navigation Consistency
   ========================================================================== */

import { store } from '../../state/store.ts';

interface ProtoDropdownItem {
  labelEn: string;
  labelBn: string;
  route: string;
  isGold?: boolean;
}

const ABOUT_ITEMS: ProtoDropdownItem[] = [
  { labelEn: 'Why SCIFINITY', labelBn: 'কেন সাইফিনিটি', route: '/why-scifinity' },
  { labelEn: 'Founder & Mentor', labelBn: 'প্রতিষ্ঠাতা ও মেন্টর', route: '/founder' },
  { labelEn: 'Success & Stories', labelBn: 'সাফল্য ও গল্প', route: '/success' },
  { labelEn: 'Locations', labelBn: 'লোকেশনসমূহ', route: '/locations' }
];

const PROGRAM_ITEMS: ProtoDropdownItem[] = [
  { labelEn: 'Programs', labelBn: 'প্রোগ্রামসমূহ', route: '/programs' },
  { labelEn: 'SSC Batch', labelBn: 'এসএসসি প্রোগ্রাম', route: '/programs/ssc' },
  { labelEn: 'HSC Batch', labelBn: 'এইচএসসি প্রোগ্রাম', route: '/programs/hsc' },
  { labelEn: 'Admission Batch', labelBn: 'অ্যাডমিশন টেস্ট', route: '/programs/admission' },
  { labelEn: 'FINAL SPRINT Batch', labelBn: 'ফাইনাল স্প্রিন্ট ব্যাচ', route: '/programs/final-sprint' },
  { labelEn: 'The Golden Seat', labelBn: 'দ্য গোল্ডেন সিট', route: '/golden-seat', isGold: true }
];

const RESOURCE_ITEMS: ProtoDropdownItem[] = [
  { labelEn: 'The Vault', labelBn: 'দ্য ভল্ট', route: '/vault' },
  { labelEn: 'Collaboration', labelBn: 'সহযোগিতা', route: '/collaboration' }
];

function renderChevron(): string {
  return `<svg class="proto-nav-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>`;
}

function renderDropdownGroup(
  id: string,
  labelEn: string,
  labelBn: string,
  items: ProtoDropdownItem[],
  isBn: boolean,
  currentRoute: string
): string {
  const hasActiveChild = items.some(it => currentRoute === it.route);
  return `
    <div class="proto-nav-group" data-proto-dropdown="${id}">
      <button
        type="button"
        class="proto-nav-trigger ${hasActiveChild ? 'active' : ''}"
        aria-expanded="false"
        aria-controls="proto-menu-${id}"
      >
        <span>${isBn ? labelBn : labelEn}</span>
        ${renderChevron()}
      </button>
      <div class="proto-dropdown-menu" id="proto-menu-${id}" role="menu">
        ${items.map(it => {
          const isChildActive = currentRoute === it.route;
          return `
            <a
              href="${it.route}"
              class="proto-dropdown-link ${it.isGold ? 'is-gold' : ''} ${isChildActive ? 'active' : ''}"
              role="menuitem"
              data-nav-link
              data-route="${it.route}"
              ${isChildActive ? 'aria-current="page"' : ''}
            >
              <span>${isBn ? it.labelBn : it.labelEn}</span>
              ${it.isGold ? '<span style="font-size: 10px; font-weight: 800; letter-spacing: 0.05em;">SCHOLARSHIP</span>' : ''}
            </a>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderHeader(currentRoute: string): string {
  const isBn = store.language === 'bn';

  return `
    <a href="#main-content" class="sr-only skip-to-content">Skip to main content</a>
    <header class="site-header proto-header" role="banner" lang="${isBn ? 'bn' : 'en'}">
      <div class="container header-inner">
        <a href="/" class="brand-logo" data-route="/" aria-label="SCIFINITY Home">
          <span class="brand-wordmark" aria-hidden="true">SCIFINITY</span>
        </a>

        <nav class="nav-desktop" id="protoDesktopNav" role="navigation" aria-label="Main Navigation">
          <a href="/" class="nav-link ${currentRoute === '/' ? 'active' : ''}" data-nav-link data-route="/" ${currentRoute === '/' ? 'aria-current="page"' : ''}>
            ${isBn ? 'হোম' : 'Home'}
          </a>
          ${renderDropdownGroup('about', 'About', 'আমাদের সম্পর্কে', ABOUT_ITEMS, isBn, currentRoute)}
          <a href="/system" class="nav-link ${currentRoute === '/system' ? 'active' : ''}" data-nav-link data-route="/system" ${currentRoute === '/system' ? 'aria-current="page"' : ''}>
            ${isBn ? 'আমাদের পদ্ধতি' : 'Our System'}
          </a>
          ${renderDropdownGroup('programs', 'Programs', 'প্রোগ্রামসমূহ', PROGRAM_ITEMS, isBn, currentRoute)}
          ${renderDropdownGroup('resources', 'Resources', 'রিসোর্সসমূহ', RESOURCE_ITEMS, isBn, currentRoute)}
          <a href="/connect" class="nav-link ${currentRoute === '/connect' ? 'active' : ''}" data-nav-link data-route="/connect" ${currentRoute === '/connect' ? 'aria-current="page"' : ''}>
            ${isBn ? 'সাইফিনিটি কানেক্ট' : 'SCIFINITY Connect'}
          </a>
        </nav>

        <div class="header-actions">
          <div class="lang-toggle" role="group" aria-label="Language selector">
            <button type="button" class="lang-btn ${!isBn ? 'active' : ''}" data-lang="en" aria-pressed="${!isBn}">EN</button>
            <button type="button" class="lang-btn ${isBn ? 'active' : ''}" data-lang="bn" lang="bn" aria-pressed="${isBn}">বাংলা</button>
          </div>

          <a href="/admission" class="btn btn-primary btn-sm" data-route="/admission">
            ${isBn ? 'ভর্তি আবেদন' : 'Apply Now'}
          </a>

          <button type="button" class="mobile-nav-toggle" id="mobileNavToggle" aria-label="Open Navigation Menu" aria-expanded="${store.isMobileNavOpen}" aria-controls="mobileDrawer">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function bindPrototypeHeaderEvents(): () => void {
  const nav = document.getElementById('protoDesktopNav');
  if (!nav) return () => {};

  const groups = Array.from(nav.querySelectorAll<HTMLElement>('[data-proto-dropdown]'));
  const hoverTimers = new WeakMap<HTMLElement, number>();
  let pinnedGroup: HTMLElement | null = null;

  const setGroupOpen = (group: HTMLElement, open: boolean, pinned = false) => {
    group.classList.toggle('open', open);
    const trigger = group.querySelector<HTMLButtonElement>('.proto-nav-trigger');
    trigger?.setAttribute('aria-expanded', String(open));
    if (open && pinned) {
      pinnedGroup = group;
    } else if (!open && pinnedGroup === group) {
      pinnedGroup = null;
    }
  };

  const closeAll = (except?: HTMLElement) => {
    groups.forEach(g => {
      if (g !== except) setGroupOpen(g, false);
    });
    if (!except) pinnedGroup = null;
  };

  const onDocumentClick = (e: Event) => {
    if (!nav.contains(e.target as Node)) closeAll();
  };

  const cleanups: Array<() => void> = [];

  groups.forEach(group => {
    const trigger = group.querySelector<HTMLButtonElement>('.proto-nav-trigger');
    const items = Array.from(group.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]'));

    const onTriggerClick = () => {
      const prev = hoverTimers.get(group);
      if (prev) window.clearTimeout(prev);
      const isCurrentlyOpen = group.classList.contains('open');
      if (isCurrentlyOpen && pinnedGroup === group) {
        setGroupOpen(group, false);
      } else {
        closeAll(group);
        setGroupOpen(group, true, true);
      }
    };

    const onMouseEnter = () => {
      const prev = hoverTimers.get(group);
      if (prev) window.clearTimeout(prev);
      const t = window.setTimeout(() => {
        if (pinnedGroup && pinnedGroup !== group) return;
        closeAll(group);
        setGroupOpen(group, true, false);
      }, 180);
      hoverTimers.set(group, t);
    };

    const onMouseLeave = () => {
      const prev = hoverTimers.get(group);
      if (prev) window.clearTimeout(prev);
      const t = window.setTimeout(() => {
        if (pinnedGroup !== group) setGroupOpen(group, false);
      }, 150);
      hoverTimers.set(group, t);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setGroupOpen(group, false);
        trigger?.focus();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!group.classList.contains('open')) {
          closeAll(group);
          setGroupOpen(group, true);
        }
        const activeIdx = items.indexOf(document.activeElement as HTMLAnchorElement);
        const nextIdx = activeIdx === -1 ? 0 : (activeIdx + 1) % items.length;
        items[nextIdx]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const activeIdx = items.indexOf(document.activeElement as HTMLAnchorElement);
        const prevIdx = activeIdx <= 0 ? items.length - 1 : activeIdx - 1;
        items[prevIdx]?.focus();
      }
    };

    const onFocusOut = (e: FocusEvent) => {
      if (!group.contains(e.relatedTarget as Node)) {
        setGroupOpen(group, false);
      }
    };

    trigger?.addEventListener('click', onTriggerClick);
    group.addEventListener('mouseenter', onMouseEnter);
    group.addEventListener('mouseleave', onMouseLeave);
    group.addEventListener('keydown', onKeyDown);
    group.addEventListener('focusout', onFocusOut);

    cleanups.push(() => {
      const prev = hoverTimers.get(group);
      if (prev) window.clearTimeout(prev);
      trigger?.removeEventListener('click', onTriggerClick);
      group.removeEventListener('mouseenter', onMouseEnter);
      group.removeEventListener('mouseleave', onMouseLeave);
      group.removeEventListener('keydown', onKeyDown);
      group.removeEventListener('focusout', onFocusOut);
    });
  });

  document.addEventListener('click', onDocumentClick);

  return () => {
    document.removeEventListener('click', onDocumentClick);
    cleanups.forEach(fn => fn());
  };
}
