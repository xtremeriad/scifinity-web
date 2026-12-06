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

interface LoadedRouteModule {
  render: () => string;
  onMount?: () => void | (() => void);
}

interface RouteDefinition {
  title: string;
  description: string;
  load: () => Promise<LoadedRouteModule>;
}

const ROUTE_MAP: Record<string, RouteDefinition> = {
  '/': {
    title: 'SCIFINITY — Where Learning Becomes Understanding',
    description: 'SCIFINITY is a mentor-led educational ecosystem for SSC, HSC and Admission Test students—built to make learning meaningful, analytical and engaging.',
    load: () => Promise.resolve({
      render: renderHomePage,
      onMount: bindHomePageInteractions
    })
  },
  '/why-scifinity': {
    title: 'Why SCIFINITY — Educational Philosophy & Origin',
    description: 'Learn why SCIFINITY was founded in 2014 to replace rote-learning routines with first-principles comprehension and direct mentorship.',
    load: () => import('../pages/WhyScifinityPage.ts').then(m => ({ render: m.renderWhyScifinityPage }))
  },
  '/system': {
    title: 'Our System — Student-Centered Learning & Debugging',
    description: 'Discover the 9-stage learning loop, 10-Minute Bridge, semicircular classroom architecture, and error debugging pedagogy at SCIFINITY.',
    load: () => import('../pages/SystemPage.ts').then(m => ({
      render: m.renderSystemPage,
      onMount: m.bindSystemPageInteractions
    }))
  },
  '/programs': {
    title: 'Academic Programs — SSC, HSC & Admission Test',
    description: 'Structured small-batch preparation (max 15 students) in General Mathematics, Higher Mathematics, Physics, and Chemistry.',
    load: () => import('../pages/ProgramsPage.ts').then(m => ({
      render: m.renderProgramsPage,
      onMount: m.bindProgramsPageEvents
    }))
  },
  '/collaboration': {
    title: 'Collaboration — Academic & Institutional Partnerships',
    description: 'Fostering academic synergy between educators, institutions, guardians, and passionate learners.',
    load: () => import('../pages/CollaborationPage.ts').then(m => ({ render: m.renderCollaborationPage }))
  },
  '/connect': {
    title: 'SCIFINITY Connect — Student & Guardian Consultation',
    description: 'A private consultation opportunity for students and guardians to discuss academic challenges, motivation, and study guidance with a mentor.',
    load: () => import('../pages/ConnectPage.ts').then(m => ({ render: m.renderConnectPage }))
  },
  '/programs/ssc': {
    title: 'SSC Program (Classes 9–10) — SCIFINITY',
    description: 'Build robust conceptual foundations behind the SSC syllabus instead of memorizing formulas blindly.',
    load: () => import('../pages/SscProgramPage.ts').then(m => ({
      render: m.renderSscProgramPage,
      onMount: m.bindSscProgramEvents
    }))
  },
  '/programs/hsc': {
    title: 'HSC Program (Classes 11–12) — SCIFINITY',
    description: 'Rigorous Higher Math, Physics, and Chemistry for HSC board excellence and early university admission integration.',
    load: () => import('../pages/HscProgramPage.ts').then(m => ({
      render: m.renderHscProgramPage,
      onMount: m.bindHscProgramEvents
    }))
  },
  '/programs/admission': {
    title: 'Admission Test Program — SCIFINITY',
    description: 'Engineering university and university A-Unit admission preparation grounded in first-principles analytical intuition.',
    load: () => import('../pages/AdmissionProgramPage.ts').then(m => ({
      render: m.renderAdmissionProgramPage,
      onMount: m.bindAdmissionProgramEvents
    }))
  },
  '/programs/final-sprint': {
    title: 'FINAL SPRINT Batch (SSC & HSC) — SCIFINITY',
    description: 'Intensive final-stage preparation program for SSC and HSC candidates after Test Examinations. Revision, problem-solving, and exam strategy.',
    load: () => import('../pages/FinalSprintPage.ts').then(m => ({ render: m.renderFinalSprintPage }))
  },
  '/founder': {
    title: 'Founder & Mentor — Leadership & Teaching Background',
    description: 'Meet the founder: BSc in EEE from IUT, mentoring Dhaka students since 2014 across core physics and mathematics.',
    load: () => import('../pages/FounderPage.ts').then(m => ({ render: m.renderFounderPage }))
  },
  '/success': {
    title: 'Success & Stories — Evidence & Mastery Outcomes',
    description: 'How SCIFINITY defines genuine student mastery beyond raw test scores through understanding, diagnosis, and long-term independence.',
    load: () => import('../pages/SuccessPage.ts').then(m => ({ render: m.renderSuccessPage }))
  },
  '/golden-seat': {
    title: 'The Golden Seat — Tuition Support Opportunity',
    description: 'Tuition support for one deserving, determined student in every batch through direct application or peer nomination.',
    load: () => import('../pages/GoldenSeatPage.ts').then(m => ({ render: m.renderGoldenSeatPage }))
  },
  '/vault': {
    title: 'The Vault — Free Study, Exam, Physics & Math Tips',
    description: 'Free public repository of analytical frameworks, examination strategies, and problem-solving tips for secondary and higher-secondary learners.',
    load: () => import('../pages/VaultPage.ts').then(m => ({ render: m.renderVaultPage }))
  },
  '/locations': {
    title: 'Locations — Uttara & Patuatuli Centers (Dhaka)',
    description: 'Explore SCIFINITY’s dual Dhaka hubs operating on shared alternate-day schedules with strict 15-student batch limits.',
    load: () => import('../pages/LocationsPage.ts').then(m => ({ render: m.renderLocationsPage }))
  },
  '/admission': {
    title: 'Admission Application — Apply for SCIFINITY Cohorts',
    description: 'Apply for a selective 15-student batch at our Uttara or Patuatuli centers. Mindset-driven application and evaluation.',
    load: async () => {
      const [{ renderAdmissionPage }, { bindAdmissionFormEvents }] = await Promise.all([
        import('../pages/AdmissionPage.ts'),
        import('../components/functional/AdmissionForm.ts')
      ]);
      return { render: renderAdmissionPage, onMount: bindAdmissionFormEvents };
    }
  },
  '/privacy': {
    title: 'Privacy Policy — SCIFINITY',
    description: 'Information management and student data privacy practices at SCIFINITY.',
    load: () => import('../pages/PrivacyPage.ts').then(m => ({ render: m.renderPrivacyPage }))
  },
  '/terms': {
    title: 'Terms of Admission — SCIFINITY',
    description: 'Academic expectations, batch attendance, and code of conduct.',
    load: () => import('../pages/TermsPage.ts').then(m => ({ render: m.renderTermsPage }))
  },
  '/legal': {
    title: 'Legal Information — SCIFINITY',
    description: 'Access SCIFINITY Privacy Policy and Terms & Conditions.',
    load: () => import('../pages/LegalPage.ts').then(m => ({ render: m.renderLegalPage }))
  }
};

const REDIRECT_MAP: Record<string, string> = {
  '/programs/admission-test': '/programs/admission'
};

export class Router {
  private appElement: HTMLElement;
  private shouldManageRouteFocus = false;
  private moduleCache = new Map<string, LoadedRouteModule>();
  private navigationId = 0;
  private pendingNavigationId: number | null = null;
  private currentCleanup: (() => void) | null = null;
  private shellCleanup: (() => void) | null = null;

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
      if (this.pendingNavigationId !== null) {
        // An async route chunk is currently loading; the winning commitRouteRender()
        // will read the latest store state when it resolves.
        return;
      }
      const currentPath = window.location.pathname || '/';
      const routeKey = ROUTE_MAP[currentPath] ? currentPath : '/';
      const cached = this.moduleCache.get(routeKey);
      if (cached) {
        this.commitRouteRender(currentPath, ROUTE_MAP[routeKey], cached);
      }
    });

    this.handleRoute();
  }

  public navigate(path: string) {
    if (window.location.pathname + window.location.search !== path) {
      this.shouldManageRouteFocus = true;
      window.history.pushState({}, '', path);
      this.handleRoute();
    }
  }

  private handleLinkClick(e: MouseEvent) {
    const target = (e.target as HTMLElement).closest('[data-route], [data-nav-link]') as HTMLAnchorElement | null;
    if (target && target.getAttribute('href') && !target.getAttribute('href')?.startsWith('http')) {
      e.preventDefault();
      const route = target.getAttribute('data-route') || target.getAttribute('href') || '/';
      
      // Close mobile drawer if open
      if (store.isMobileNavOpen) {
        store.setMobileNavOpen(false);
      }

      this.navigate(route);
    }
  }

  private handleRoute() {
    const rawPath = window.location.pathname || '/';
    const redirectTarget = REDIRECT_MAP[rawPath];
    if (redirectTarget) {
      window.history.replaceState({}, '', `${redirectTarget}${window.location.search}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });

    const currentPath = window.location.pathname || '/';
    const routeKey = ROUTE_MAP[currentPath] ? currentPath : '/';
    const routeDef = ROUTE_MAP[routeKey];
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

    updatePageSEO(routeDef.title, routeDef.description);

    this.appElement.innerHTML = `
      ${renderHeader(currentPath)}
      ${renderMobileNav(currentPath)}
      ${loaded.render()}
      ${renderFooter(currentPath)}
    `;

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
