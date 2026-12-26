/* ==========================================================================
   SCIFINITY CLIENT ROUTER
   Maps all 13 canonical routes + legal views with SEO & lifecycle hooks
   ========================================================================== */

import { renderHeader, bindPrototypeHeaderEvents } from '../components/global/Header.ts';
import { renderMobileNav, bindPrototypeMobileNavEvents } from '../components/global/MobileNav.ts';
import { renderFooter } from '../components/global/Footer.ts';
import { renderHomePage, bindHomePageInteractions } from '../pages/HomePage.ts';

import { updatePageSEO } from '../utils/seo.ts';
import { store } from '../state/store.ts';
import {
  ROUTE_METADATA_MAP,
  REDIRECT_MAP,
  normalizeRoutePath,
  type RouteMetadata
} from './routes.ts';

interface LoadedRouteModule {
  render: () => string;
  onMount?: () => void | (() => void);
}

type RouteLoader = () => Promise<LoadedRouteModule>;

interface RouteDefinition extends RouteMetadata {
  load: RouteLoader;
}

const ROUTE_LOADERS: Record<string, RouteLoader> = {
  '/': () => Promise.resolve({
    render: renderHomePage,
    onMount: bindHomePageInteractions
  }),
  '/why-scifinity': () => import('../pages/WhyScifinityPage.ts').then(m => ({ render: m.renderWhyScifinityPage })),
  '/system': () => import('../pages/SystemPage.ts').then(m => ({
    render: m.renderSystemPage,
    onMount: m.bindSystemPageInteractions
  })),
  '/programs': () => import('../pages/ProgramsPage.ts').then(m => ({
    render: m.renderProgramsPage,
    onMount: m.bindProgramsPageEvents
  })),
  '/collaboration': () => import('../pages/CollaborationPage.ts').then(m => ({ render: m.renderCollaborationPage })),
  '/connect': () => import('../pages/ConnectPage.ts').then(m => ({ render: m.renderConnectPage })),
  '/programs/ssc': () => import('../pages/SscProgramPage.ts').then(m => ({
    render: m.renderSscProgramPage,
    onMount: m.bindSscProgramEvents
  })),
  '/programs/hsc': () => import('../pages/HscProgramPage.ts').then(m => ({
    render: m.renderHscProgramPage,
    onMount: m.bindHscProgramEvents
  })),
  '/programs/admission': () => import('../pages/AdmissionProgramPage.ts').then(m => ({
    render: m.renderAdmissionProgramPage,
    onMount: m.bindAdmissionProgramEvents
  })),
  '/programs/final-sprint': () => import('../pages/FinalSprintPage.ts').then(m => ({ render: m.renderFinalSprintPage })),
  '/founder': () => import('../pages/FounderPage.ts').then(m => ({ render: m.renderFounderPage })),
  '/success': () => import('../pages/SuccessPage.ts').then(m => ({ render: m.renderSuccessPage })),
  '/golden-seat': () => import('../pages/GoldenSeatPage.ts').then(m => ({ render: m.renderGoldenSeatPage })),
  '/vault': () => import('../pages/VaultPage.ts').then(m => ({ render: m.renderVaultPage })),
  '/locations': () => import('../pages/LocationsPage.ts').then(m => ({ render: m.renderLocationsPage })),
  '/admission': async () => {
    const [{ renderAdmissionPage }, { bindAdmissionFormEvents }] = await Promise.all([
      import('../pages/AdmissionPage.ts'),
      import('../components/functional/AdmissionForm.ts')
    ]);
    return { render: renderAdmissionPage, onMount: bindAdmissionFormEvents };
  },
  '/privacy': () => import('../pages/PrivacyPage.ts').then(m => ({ render: m.renderPrivacyPage })),
  '/terms': () => import('../pages/TermsPage.ts').then(m => ({ render: m.renderTermsPage })),
  '/legal': () => import('../pages/LegalPage.ts').then(m => ({ render: m.renderLegalPage }))
};

function getRouteDefinition(path: string): RouteDefinition | undefined {
  const meta = ROUTE_METADATA_MAP[path];
  const load = ROUTE_LOADERS[path];
  if (!meta || !load) return undefined;
  return { ...meta, load };
}

export class Router {
  private appElement: HTMLElement;
  private shouldManageRouteFocus = false;
  private moduleCache = new Map<string, LoadedRouteModule>();
  private navigationId = 0;
  private pendingNavigationId: number | null = null;
  private currentCleanup: (() => void) | null = null;
  private shellCleanup: (() => void) | null = null;
  private isInitialMount = true;

  constructor(appElement: HTMLElement) {
    this.appElement = appElement;
    // Keep HomePage synchronous on startup and during store-triggered re-renders
    this.moduleCache.set('/', {
      render: renderHomePage,
      onMount: bindHomePageInteractions
    });
    this.init();
  }

  private init() {
    window.addEventListener('popstate', () => {
      this.shouldManageRouteFocus = true;
      this.handleRoute();
    });
    document.addEventListener('click', (e) => this.handleLinkClick(e));

    // Keyboard accessibility: Close mobile drawer on Escape key and restore focus
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && store.isMobileNavOpen) {
        store.setMobileNavOpen(false);
        document.getElementById('mobileNavToggle')?.focus();
      }
    });

    // Subscribe to language / drawer changes to re-render synchronously when route is cached
    store.subscribe(() => {
      this.isInitialMount = false;
      if (this.pendingNavigationId !== null) {
        // An async route chunk is currently loading; the winning commitRouteRender()
        // will read the latest store state when it resolves.
        return;
      }
      const currentPath = normalizeRoutePath(window.location.pathname);
      const routeDef = getRouteDefinition(currentPath);
      if (!routeDef) {
        this.renderNotFound(currentPath);
        return;
      }
      const cached = this.moduleCache.get(currentPath);
      if (cached) {
        this.commitRouteRender(currentPath, routeDef, cached);
      }
    });

    this.handleRoute();
  }

  public navigate(path: string) {
    this.isInitialMount = false;
    const [rawPathname, rawSearch] = path.split('?');
    const normalizedPathname = normalizeRoutePath(rawPathname);
    const normalizedTarget = rawSearch ? `${normalizedPathname}?${rawSearch}` : normalizedPathname;
    const currentFull = `${normalizeRoutePath(window.location.pathname)}${window.location.search}`;
    if (currentFull !== normalizedTarget) {
      this.shouldManageRouteFocus = true;
      window.history.pushState({}, '', normalizedTarget);
      this.handleRoute();
    }
  }

  private handleLinkClick(e: MouseEvent) {
    const target = (e.target as HTMLElement).closest('[data-route], [data-nav-link]') as HTMLAnchorElement | null;
    if (target && target.getAttribute('href') && !target.getAttribute('href')?.startsWith('http')) {
      e.preventDefault();
      const href = target.getAttribute('href');
      const dataRoute = target.getAttribute('data-route');
      const route = (href && href.includes('?')) ? href : (dataRoute || href || '/');
      
      // Close mobile drawer if open
      if (store.isMobileNavOpen) {
        store.setMobileNavOpen(false);
      }

      this.navigate(route);
    }
  }

  private handleRoute() {
    const rawPath = window.location.pathname || '/';
    const normalizedRaw = normalizeRoutePath(rawPath);
    const redirectTarget = REDIRECT_MAP[normalizedRaw];
    if (redirectTarget) {
      this.isInitialMount = false;
      window.history.replaceState({}, '', `${redirectTarget}${window.location.search}`);
    } else if (rawPath !== normalizedRaw) {
      window.history.replaceState({}, '', `${normalizedRaw}${window.location.search}`);
    }

    if (!this.isInitialMount) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const currentPath = normalizeRoutePath(window.location.pathname);
    const routeDef = getRouteDefinition(currentPath);
    if (!routeDef) {
      this.isInitialMount = false;
      this.pendingNavigationId = null;
      this.renderNotFound(currentPath);
      return;
    }
    const routeKey = currentPath;
    const navId = ++this.navigationId;

    const cached = this.moduleCache.get(routeKey);
    if (cached) {
      this.pendingNavigationId = null;
      this.commitRouteRender(currentPath, routeDef, cached);
      return;
    }

    this.pendingNavigationId = navId;
    void this.loadAndRenderRoute(navId, currentPath, routeKey, routeDef);
  }

  private async loadAndRenderRoute(
    navId: number,
    targetPath: string,
    routeKey: string,
    routeDef: RouteDefinition
  ) {
    try {
      const loaded = await routeDef.load();
      if (navId !== this.navigationId) {
        return;
      }
      this.pendingNavigationId = null;
      this.moduleCache.set(routeKey, loaded);
      this.commitRouteRender(targetPath, routeDef, loaded);
    } catch {
      if (navId !== this.navigationId) {
        return;
      }
      this.pendingNavigationId = null;
      this.renderLoadError(targetPath);
    }
  }

  private commitRouteRender(
    currentPath: string,
    routeDef: RouteDefinition,
    loaded: LoadedRouteModule
  ) {
    this.currentCleanup?.();
    this.currentCleanup = null;

    updatePageSEO(routeDef.title, routeDef.description, { routePath: currentPath });

    const canHydrateInPlace =
      this.isInitialMount &&
      this.appElement.children.length > 0 &&
      Boolean(this.appElement.querySelector('#main-content')) &&
      this.appElement.getAttribute('data-prerendered-route') === currentPath;

    this.isInitialMount = false;

    if (!canHydrateInPlace) {
      this.appElement.removeAttribute('data-prerendered-route');
      this.appElement.innerHTML = `
        ${renderHeader(currentPath)}
        ${renderMobileNav(currentPath)}
        ${loaded.render()}
        ${renderFooter(currentPath)}
      `;
    }

    this.attachEventListeners();
    const cleanup = loaded.onMount?.();
    if (typeof cleanup === 'function') {
      this.currentCleanup = cleanup;
    }

    if (this.shouldManageRouteFocus) {
      this.shouldManageRouteFocus = false;
      this.announceAndFocusRoute(routeDef.title);
    }
  }

  private renderNotFound(currentPath: string) {
    this.currentCleanup?.();
    this.currentCleanup = null;

    const notFoundTitle = 'Page Not Found (404) — SCIFINITY';
    updatePageSEO(
      notFoundTitle,
      'The requested page could not be found on SCIFINITY. Explore our SSC, HSC, and Admission Test programs or return home.',
      { noindex: true }
    );

    this.appElement.innerHTML = `
      ${renderHeader(currentPath)}
      ${renderMobileNav(currentPath)}
      <main id="main-content" class="container section" style="padding-top: var(--space-16); padding-bottom: var(--space-16);">
        <div class="card card-elevated" style="max-width: 640px; margin: 0 auto; padding: var(--space-8); text-align: center;">
          <span class="text-label" style="color: var(--color-teal-dark); display: block; margin-bottom: 8px;">404 &bull; PAGE NOT FOUND</span>
          <h1 class="text-h2" style="margin-bottom: var(--space-3); color: var(--color-ink);">We could not find that page</h1>
          <p class="text-body text-muted" style="margin-bottom: var(--space-6);">
            The link may be outdated or the address may have been mistyped. You can return home or explore our programs below.
          </p>
          <div class="flex items-center justify-center gap-3 flex-wrap">
            <a href="/" class="btn btn-primary" data-route="/">Return Home</a>
            <a href="/programs" class="btn btn-secondary" data-route="/programs">Explore Programs</a>
            <a href="/admission" class="btn btn-secondary" data-route="/admission">Apply for Admission</a>
          </div>
        </div>
      </main>
      ${renderFooter(currentPath)}
    `;

    this.attachEventListeners();

    if (this.shouldManageRouteFocus) {
      this.shouldManageRouteFocus = false;
      this.announceAndFocusRoute(notFoundTitle);
    }
  }

  private renderLoadError(currentPath: string) {
    const errorTitle = 'Page Could Not Be Loaded — SCIFINITY';
    updatePageSEO(errorTitle, 'Please check your internet connection and try loading this page again.');

    this.appElement.innerHTML = `
      ${renderHeader(currentPath)}
      ${renderMobileNav(currentPath)}
      <main id="main-content" class="container section" style="padding-top: var(--space-16); padding-bottom: var(--space-16);">
        <div class="card card-elevated" role="alert" style="max-width: 600px; margin: 0 auto; padding: var(--space-8); text-align: center;">
          <h1 class="text-h2" style="margin-bottom: var(--space-3); color: var(--color-ink);">Page could not be loaded</h1>
          <p class="text-body text-muted" style="margin-bottom: var(--space-6);">
            We could not load this page right now. Please check your connection and try again.
          </p>
          <div class="flex items-center justify-center gap-3 flex-wrap">
            <button type="button" class="btn btn-primary" id="routeRetryBtn">Retry</button>
            <a href="/" class="btn btn-secondary" data-route="/">Return Home</a>
          </div>
        </div>
      </main>
      ${renderFooter()}
    `;

    this.attachEventListeners();
    document.getElementById('routeRetryBtn')?.addEventListener('click', () => {
      this.shouldManageRouteFocus = true;
      this.handleRoute();
    });

    if (this.shouldManageRouteFocus) {
      this.shouldManageRouteFocus = false;
      this.announceAndFocusRoute(errorTitle);
    }
  }

  private announceAndFocusRoute(title: string) {
    let announcer = document.getElementById('routeAnnouncer');
    if (!announcer) {
      announcer = document.createElement('div');
      announcer.id = 'routeAnnouncer';
      announcer.className = 'sr-only';
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('aria-atomic', 'true');
      document.body.appendChild(announcer);
    }
    announcer.textContent = title;

    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      if (!mainEl.hasAttribute('tabindex')) {
        mainEl.setAttribute('tabindex', '-1');
      }
      mainEl.focus({ preventScroll: true });
    }
  }

  private attachEventListeners() {
    this.shellCleanup?.();
    this.shellCleanup = null;
    const cleanHeader = bindPrototypeHeaderEvents();
    const cleanDrawer = bindPrototypeMobileNavEvents();
    this.shellCleanup = () => {
      cleanHeader();
      cleanDrawer();
    };

    // Language buttons
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = (e.currentTarget as HTMLElement).getAttribute('data-lang') as 'en' | 'bn';
        store.setLanguage(lang);
      });
    });

    // Mobile nav toggle & close
    const mobileToggle = document.getElementById('mobileNavToggle');
    const mobileClose = document.getElementById('mobileDrawerClose');
    const mobileDrawer = document.getElementById('mobileDrawer');

    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => {
        store.toggleMobileNav();
        if (store.isMobileNavOpen) {
          document.getElementById('mobileDrawerClose')?.focus();
        } else {
          document.getElementById('mobileNavToggle')?.focus();
        }
      });
    }

    if (mobileClose) {
      mobileClose.addEventListener('click', () => {
        store.setMobileNavOpen(false);
        document.getElementById('mobileNavToggle')?.focus();
      });
    }

    // Close mobile drawer when clicking backdrop outside content
    if (mobileDrawer) {
      mobileDrawer.addEventListener('click', (e) => {
        if (e.target === mobileDrawer) {
          store.setMobileNavOpen(false);
          document.getElementById('mobileNavToggle')?.focus();
        }
      });
    }

    // Interactive step card click highlight for Learning System Flow
    const flowCards = document.querySelectorAll('.flow-step-card');
    flowCards.forEach(card => {
      card.addEventListener('click', () => {
        flowCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // Scroll reveal observer
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      document.querySelectorAll('.reveal-init').forEach(el => {
        revealObserver.observe(el);
      });
    }

    // Vault Filter buttons & ?cat= query pre-selection
    const filterBtns = document.querySelectorAll('.vault-filter-btn');
    const resultCountEl = document.getElementById('vaultResultCount');
    const emptyStateEl = document.getElementById('vaultEmptyState') as HTMLElement | null;
    const resetFilterBtn = document.getElementById('vaultResetFilterBtn');

    const applyVaultFilter = (cat: string | null) => {
      if (!cat) return;
      filterBtns.forEach(b => {
        const isMatch = b.getAttribute('data-category') === cat;
        b.classList.toggle('btn-primary', isMatch);
        b.classList.toggle('btn-secondary', !isMatch);
        b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      const cards = document.querySelectorAll('#vaultGrid .card');
      let visibleCount = 0;
      cards.forEach(c => {
        const cardEl = c as HTMLElement;
        const cardCat = cardEl.getAttribute('data-category');
        const show = cat === 'All Resources' || cardCat === cat;
        cardEl.style.display = show ? 'flex' : 'none';
        if (show) visibleCount++;
      });

      if (resultCountEl) {
        resultCountEl.textContent = `Showing ${visibleCount} of ${cards.length} resources`;
      }
      if (emptyStateEl) {
        emptyStateEl.hidden = visibleCount > 0;
      }
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        applyVaultFilter(target.getAttribute('data-category'));
      });
    });

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener('click', () => {
        applyVaultFilter('All Resources');
      });
    }

    if (filterBtns.length > 0) {
      const catParam = new URLSearchParams(window.location.search).get('cat');
      if (catParam) {
        const matchedBtn = Array.from(filterBtns).find(
          b => b.getAttribute('data-cat-id') === catParam
        );
        if (matchedBtn) {
          applyVaultFilter(matchedBtn.getAttribute('data-category'));
        }
      }
    }
  }
}
