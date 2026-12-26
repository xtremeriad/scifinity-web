import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.resolve(ROOT, 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const importTs = (relPath) => import(pathToFileURL(path.resolve(ROOT, relPath)).href);

const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeText = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function replaceOrThrow(html, pattern, replacement, label, context) {
  if (!pattern.test(html)) {
    throw new Error(`[prerender] Failed to match ${label} for ${context}`);
  }
  return html.replace(pattern, replacement);
}

function renderNotFoundShell(renderHeader, renderMobileNav, renderFooter) {
  return `
    ${renderHeader('/404')}
    ${renderMobileNav('/404')}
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
    ${renderFooter('/404')}
  `.trim();
}

async function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`dist/index.html not found at ${TEMPLATE_PATH}`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

  const [
    { ROUTE_METADATA_LIST },
    { renderHeader },
    { renderMobileNav },
    { renderFooter },
    { buildSchemaGraph, SITE_ORIGIN },
    { renderHomePage },
    { renderWhyScifinityPage },
    { renderSystemPage },
    { renderProgramsPage },
    { renderSscProgramPage },
    { renderHscProgramPage },
    { renderAdmissionProgramPage },
    { renderFinalSprintPage },
    { renderFounderPage },
    { renderSuccessPage },
    { renderGoldenSeatPage },
    { renderVaultPage },
    { renderCollaborationPage },
    { renderConnectPage },
    { renderLocationsPage },
    { renderAdmissionPage },
    { renderPrivacyPage },
    { renderTermsPage },
    { renderLegalPage }
  ] = await Promise.all([
    importTs('src/router/routes.ts'),
    importTs('src/components/global/Header.ts'),
    importTs('src/components/global/MobileNav.ts'),
    importTs('src/components/global/Footer.ts'),
    importTs('src/utils/seo.ts'),
    importTs('src/pages/HomePage.ts'),
    importTs('src/pages/WhyScifinityPage.ts'),
    importTs('src/pages/SystemPage.ts'),
    importTs('src/pages/ProgramsPage.ts'),
    importTs('src/pages/SscProgramPage.ts'),
    importTs('src/pages/HscProgramPage.ts'),
    importTs('src/pages/AdmissionProgramPage.ts'),
    importTs('src/pages/FinalSprintPage.ts'),
    importTs('src/pages/FounderPage.ts'),
    importTs('src/pages/SuccessPage.ts'),
    importTs('src/pages/GoldenSeatPage.ts'),
    importTs('src/pages/VaultPage.ts'),
    importTs('src/pages/CollaborationPage.ts'),
    importTs('src/pages/ConnectPage.ts'),
    importTs('src/pages/LocationsPage.ts'),
    importTs('src/pages/AdmissionPage.ts'),
    importTs('src/pages/PrivacyPage.ts'),
    importTs('src/pages/TermsPage.ts'),
    importTs('src/pages/LegalPage.ts')
  ]);

  const RENDERERS = {
    '/': renderHomePage,
    '/why-scifinity': renderWhyScifinityPage,
    '/system': renderSystemPage,
    '/programs': renderProgramsPage,
    '/programs/ssc': renderSscProgramPage,
    '/programs/hsc': renderHscProgramPage,
    '/programs/admission': renderAdmissionProgramPage,
    '/programs/final-sprint': renderFinalSprintPage,
    '/founder': renderFounderPage,
    '/success': renderSuccessPage,
    '/golden-seat': renderGoldenSeatPage,
    '/vault': renderVaultPage,
    '/collaboration': renderCollaborationPage,
    '/connect': renderConnectPage,
    '/locations': renderLocationsPage,
    '/admission': renderAdmissionPage,
    '/privacy': renderPrivacyPage,
    '/terms': renderTermsPage,
    '/legal': renderLegalPage
  };

  for (const route of ROUTE_METADATA_LIST) {
    const renderPage = RENDERERS[route.path];
    if (!renderPage) {
      throw new Error(`[prerender] Missing renderer for route ${route.path}`);
    }

    const cleanUrl = `${SITE_ORIGIN}${route.path}`;
    const schemaJson = JSON.stringify(buildSchemaGraph(route.path, route.title, route.description));
    const appHtml = `${renderHeader(route.path)}${renderMobileNav(route.path)}${renderPage()}${renderFooter(route.path)}`;

    let html = template;
    html = replaceOrThrow(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(route.title)}</title>`, 'title', route.path);
    html = replaceOrThrow(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(route.description)}">`, 'meta description', route.path);
    html = replaceOrThrow(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeAttr(cleanUrl)}">`, 'canonical link', route.path);
    html = replaceOrThrow(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${escapeAttr(cleanUrl)}">`, 'og:url', route.path);
    html = replaceOrThrow(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(route.title)}">`, 'og:title', route.path);
    html = replaceOrThrow(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(route.description)}">`, 'og:description', route.path);
    html = replaceOrThrow(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttr(route.title)}">`, 'twitter:title', route.path);
    html = replaceOrThrow(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttr(route.description)}">`, 'twitter:description', route.path);
    html = replaceOrThrow(html, /<\/head>/, `  <script id="scifinity-schema" type="application/ld+json">${schemaJson}</script>\n</head>`, 'closing head', route.path);
    html = replaceOrThrow(html, /<div\s+id="app"><\/div>/, () => `<div id="app" data-prerendered-route="${escapeAttr(route.path)}">${appHtml}</div>`, '#app container', route.path);

    const outPath = route.path === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, route.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  }

  // Generate static 404.html (noindex, no canonical, no JSON-LD)
  const notFoundTitle = 'Page Not Found (404) — SCIFINITY';
  const notFoundDesc = 'The requested page could not be found on SCIFINITY. Explore our SSC, HSC, and Admission Test programs or return home.';
  const notFoundAppHtml = renderNotFoundShell(renderHeader, renderMobileNav, renderFooter);

  let html404 = template;
  html404 = replaceOrThrow(html404, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(notFoundTitle)}</title>`, 'title', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(notFoundDesc)}">`, 'meta description', '/404');
  html404 = replaceOrThrow(html404, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/, '', 'canonical removal', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>\s*/, '', 'og:url removal', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(notFoundTitle)}">`, 'og:title', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(notFoundDesc)}">`, 'og:description', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttr(notFoundTitle)}">`, 'twitter:title', '/404');
  html404 = replaceOrThrow(html404, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttr(notFoundDesc)}">`, 'twitter:description', '/404');
  html404 = replaceOrThrow(html404, /<\/head>/, `  <meta name="robots" content="noindex, nofollow">\n</head>`, 'robots noindex', '/404');
  html404 = replaceOrThrow(html404, /<div\s+id="app"><\/div>/, () => `<div id="app" data-prerendered-route="/404">${notFoundAppHtml}</div>`, '#app container', '/404');

  fs.writeFileSync(path.join(DIST_DIR, '404.html'), html404, 'utf8');

  console.log(`[prerender] Successfully pre-rendered ${ROUTE_METADATA_LIST.length} routes + 404.html into dist/.`);
}

main().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
