/* ==========================================================================
   SEO & METADATA UTILITY
   Manages page titles, meta descriptions, OpenGraph properties, and canonical tags
   ========================================================================== */

import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export interface SEOUpdateOptions {
  noindex?: boolean;
  routePath?: string;
}

export const SITE_ORIGIN = 'https://scifinity.vercel.app';

export function buildSchemaGraph(routePath: string, title: string, description: string): Record<string, unknown> {
  const c = SCIFINITY_OWNER_DATA.contact;
  const loc = SCIFINITY_OWNER_DATA.locations;
  const cleanPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  const pageUrl = `${SITE_ORIGIN}${cleanPath}`;

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'SCIFINITY',
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/assets/scifinity-logo-web.webp`,
      foundingDate: '2014',
      email: c.email,
      telephone: c.phoneFormatted,
      sameAs: [c.facebookUrl, c.instagramUrl],
      founder: { '@id': `${SITE_ORIGIN}/#founder` }
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: 'SCIFINITY',
      url: `${SITE_ORIGIN}/`,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE_ORIGIN}/#founder`,
      name: 'Rashed-Uz-Zaman Noor',
      jobTitle: 'Founder & Mentor',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Islamic University of Technology (IUT)'
      },
      worksFor: { '@id': `${SITE_ORIGIN}/#organization` }
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      about: { '@id': `${SITE_ORIGIN}/#organization` }
    }
  ];

  if (cleanPath === '/' || cleanPath === '/locations') {
    graph.push(
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_ORIGIN}/locations#uttara`,
        name: 'SCIFINITY — Uttara Center',
        url: `${SITE_ORIGIN}/locations`,
        telephone: c.phoneFormatted,
        email: c.email,
        parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: loc.uttara.address,
          addressLocality: 'Uttara, Dhaka',
          postalCode: '1230',
          addressCountry: 'BD'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday', 'Monday', 'Wednesday'],
            opens: '07:00',
            closes: '18:45'
          }
        ]
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_ORIGIN}/locations#patuatuli`,
        name: 'SCIFINITY — Patuatuli Center',
        url: `${SITE_ORIGIN}/locations`,
        telephone: c.phoneFormatted,
        email: c.email,
        parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: loc.patuatuli.address,
          addressLocality: 'Kotwali, Dhaka',
          postalCode: '1100',
          addressCountry: 'BD'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday', 'Tuesday', 'Thursday'],
            opens: '07:00',
            closes: '18:45'
          }
        ]
      }
    );
  }

  const courseMap: Record<string, { name: string; description: string }> = {
    '/programs/ssc': {
      name: 'SCIFINITY SSC Program (Classes 9–10)',
      description: 'Small-batch (max 15 students) conceptual mentorship in General Mathematics, Higher Mathematics, Physics, and Chemistry for SSC candidates.'
    },
    '/programs/hsc': {
      name: 'SCIFINITY HSC Program (Classes 11–12)',
      description: 'Small-batch (max 15 students) Higher Mathematics, Physics, and Chemistry preparation for HSC board mastery and university admission.'
    },
    '/programs/admission': {
      name: 'SCIFINITY Admission Test Program',
      description: 'First-principles engineering university and university A-Unit admission test preparation.'
    },
    '/programs/final-sprint': {
      name: 'SCIFINITY FINAL SPRINT Batch (SSC & HSC)',
      description: 'Intensive post-Test Examination revision, problem-solving, and exam strategy program.'
    }
  };

  if (courseMap[cleanPath]) {
    graph.push({
      '@type': 'Course',
      name: courseMap[cleanPath].name,
      description: courseMap[cleanPath].description,
      provider: { '@id': `${SITE_ORIGIN}/#organization` }
    });
  }

  if (cleanPath !== '/') {
    const segments = cleanPath.split('/').filter(Boolean);
    const itemListElement = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` }
    ];
    let acc = '';
    segments.forEach((seg, i) => {
      acc += `/${seg}`;
      itemListElement.push({
        '@type': 'ListItem',
        position: i + 2,
        name: seg.replace(/-/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase()),
        item: `${SITE_ORIGIN}${acc}`
      });
    });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

export function updatePageSEO(title: string, description: string, options: SEOUpdateOptions = {}) {
  // 1. Page Title
  document.title = title.includes('SCIFINITY') ? title : `${title} — SCIFINITY`;

  // 2. Meta Description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', description);

  // 3. Robots Meta (noindex for 404 / error states)
  let metaRobots = document.querySelector('meta[name="robots"]');
  if (options.noindex) {
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'noindex, nofollow');
  } else if (metaRobots) {
    metaRobots.remove();
  }

  const rawPath = options.routePath || window.location.pathname || '/';
  const cleanPath = rawPath === '/' ? '/' : (rawPath.replace(/\/+$/, '') || '/');
  const cleanUrl = `${SITE_ORIGIN}${cleanPath}`;

  // 4. OpenGraph Title, Description & URL
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', document.title);
  }

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', description);
  }

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) {
    ogUrl.setAttribute('content', cleanUrl);
  }

  // 5. Canonical URL Link Tag (omit on noindex pages)
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (options.noindex) {
    canonical?.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', cleanUrl);
  }

  // 6. Structured Data (JSON-LD)
  let schemaScript = document.getElementById('scifinity-schema') as HTMLScriptElement | null;
  if (options.noindex) {
    schemaScript?.remove();
  } else {
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'scifinity-schema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(buildSchemaGraph(cleanPath, document.title, description));
  }
}
