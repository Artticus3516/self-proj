import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://figit.co.in'
)
  .replace(/\s+/g, '')
  .replace(/\/+$/, '');

type RouteKind = 'home' | 'pillar' | 'cluster' | 'blog' | 'info' | 'hub' | 'legal';

interface CanonicalRouteSpec {
  path: string;
  kind: RouteKind;
  minWords: number;
  keywordPattern: RegExp;
  expectArticleSchema?: boolean;
  expectProductSchema?: boolean;
  expectServiceSchema?: boolean;
  expectContactPageSchema?: boolean;
}

const CANONICAL_ROUTES: CanonicalRouteSpec[] = [
  {
    path: '/',
    kind: 'home',
    minWords: 500,
    keywordPattern: /figit|saas|iaas|qr/i,
  },
  {
    path: '/figit-table',
    kind: 'pillar',
    minWords: 800,
    keywordPattern: /qr code ordering/i,
    expectProductSchema: true,
  },
  {
    path: '/figit-table/menuless-ordering-for-cafes',
    kind: 'cluster',
    minWords: 1500,
    keywordPattern: /menuless ordering|cafe/i,
    expectArticleSchema: true,
  },
  {
    path: '/figit-table/qr-ordering-roi-and-pos-workflow',
    kind: 'cluster',
    minWords: 1500,
    keywordPattern: /qr.*ordering|roi|pos/i,
    expectArticleSchema: true,
  },
  {
    path: '/figit-table/secure-qr-table-ordering-architecture',
    kind: 'cluster',
    minWords: 1500,
    keywordPattern: /qr.*ordering|secure|table/i,
    expectArticleSchema: true,
  },
  {
    path: '/services',
    kind: 'pillar',
    minWords: 800,
    keywordPattern: /saas|iaas|b2b/i,
    expectServiceSchema: true,
  },
  {
    path: '/about',
    kind: 'info',
    minWords: 500,
    keywordPattern: /figit/i,
  },
  {
    path: '/contact',
    kind: 'info',
    minWords: 80,
    keywordPattern: /figit|contact/i,
    expectContactPageSchema: true,
  },
  {
    path: '/blog',
    kind: 'hub',
    minWords: 100,
    keywordPattern: /figit|blog|engineering/i,
  },
  {
    path: '/blog/qr-code-ordering-system-for-restaurants-guide',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /qr code ordering/i,
    expectArticleSchema: true,
  },
  {
    path: '/blog/multi-tenant-saas-engineering-architecture',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /multi-tenant|saas/i,
    expectArticleSchema: true,
  },
  {
    path: '/blog/mvp-development-for-b2b-startups',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /mvp/i,
    expectArticleSchema: true,
  },
  {
    path: '/blog/iaas-cloud-infrastructure-high-availability',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /iaas|cloud/i,
    expectArticleSchema: true,
  },
  {
    path: '/blog/business-workflow-automation-guide',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /automation|workflow/i,
    expectArticleSchema: true,
  },
  {
    path: '/blog/technical-seo-geo-aeo-b2b-saas',
    kind: 'blog',
    minWords: 1500,
    keywordPattern: /seo|geo|aeo/i,
    expectArticleSchema: true,
  },
  {
    path: '/privacy',
    kind: 'legal',
    minWords: 150,
    keywordPattern: /privacy/i,
  },
  {
    path: '/cookies',
    kind: 'legal',
    minWords: 120,
    keywordPattern: /cookie/i,
  },
  {
    path: '/terms',
    kind: 'legal',
    minWords: 150,
    keywordPattern: /terms/i,
  },
];

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
  'anthropic-ai',
  'FacebookBot',
  'Amazonbot',
];

const BANNED_LEGACY_STRINGS = [
  '12.9716',
  '77.5946',
  '110034',
  'artticus9@gmail.com',
  '9625604705',
  'figit agency',
  'figit -art',
  'figit systems private limited',
];

const BANNED_PLACEHOLDER_STRINGS = [
  '[',
  'example.com',
  'todo',
  'replace',
  'insert',
];

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

function expectedCanonicalVariants(path: string): string[] {
  if (path === '/') {
    return [SITE_URL, `${SITE_URL}/`];
  }
  return [`${SITE_URL}${path}`];
}

function collectJsonLdNodes(parsed: unknown): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = [];
  const visit = (item: unknown) => {
    if (!item || typeof item !== 'object') return;
    if (Array.isArray(item)) {
      for (const child of item) visit(child);
      return;
    }
    const obj = item as Record<string, unknown>;
    if (Array.isArray(obj['@graph'])) {
      for (const g of obj['@graph']) visit(g);
    }
    if (obj['@type']) {
      nodes.push(obj);
    }
  };
  visit(parsed);
  return nodes;
}

function collectStringLeaves(value: unknown, path = ''): Array<{ path: string; value: string }> {
  const out: Array<{ path: string; value: string }> = [];
  if (typeof value === 'string') {
    out.push({ path, value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      out.push(...collectStringLeaves(item, `${path}[${idx}]`));
    });
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out.push(...collectStringLeaves(v, path ? `${path}.${k}` : k));
    }
  }
  return out;
}

function getTypes(node: Record<string, unknown>): string[] {
  const raw = node['@type'];
  if (typeof raw === 'string') return [raw];
  if (Array.isArray(raw)) return raw.filter((v): v is string => typeof v === 'string');
  return [];
}

function assertSecurityHeaders(headers: Record<string, string>, route: string) {
  expect(headers['x-frame-options'], `${route}: X-Frame-Options`).toBeTruthy();
  expect(headers['x-content-type-options']?.toLowerCase(), `${route}: X-Content-Type-Options`).toBe(
    'nosniff',
  );
  expect(headers['referrer-policy'], `${route}: Referrer-Policy`).toBeTruthy();
  expect(headers['permissions-policy'], `${route}: Permissions-Policy`).toBeTruthy();

  const csp = headers['content-security-policy'];
  expect(csp, `${route}: Content-Security-Policy`).toBeTruthy();
  expect(csp.toLowerCase(), `${route}: CSP must not force upgrade-insecure-requests`).not.toContain(
    'upgrade-insecure-requests',
  );
}

async function collectCleanPageErrors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  return { consoleErrors, pageErrors };
}

test.describe('Figit Production SEO Audit — 18 Canonical Routes', () => {
  test('All 18 canonical routes pass status, metadata, uniqueness, schema, content, media, and SSR FAQ gates', async ({
    page,
    request,
  }) => {
    test.setTimeout(180_000);

    const seenTitles = new Map<string, string>();
    const seenDescriptions = new Map<string, string>();

    for (const route of CANONICAL_ROUTES) {
      const { consoleErrors, pageErrors } = await collectCleanPageErrors(page);

      // 1. Raw SSR HTML inspection (also verifies security headers & non-client-only FAQs)
      const ssrResponse = await request.get(route.path);
      expect(ssrResponse.status(), `SSR GET ${route.path}`).toBe(200);
      assertSecurityHeaders(ssrResponse.headers(), route.path);

      const ssrHeadersRobots = ssrResponse.headers()['x-robots-tag'] || '';
      expect(ssrHeadersRobots.toLowerCase()).not.toContain('noindex');
      expect(ssrHeadersRobots.toLowerCase()).not.toContain('nocache');

      const rawHtml = await ssrResponse.text();
      expect(rawHtml.toLowerCase()).not.toContain('figit -art');
      expect(rawHtml.toLowerCase()).not.toContain('artticus9@gmail.com');
      expect(rawHtml).not.toContain('9625604705');
      expect(rawHtml).not.toContain('12.9716');
      expect(rawHtml).not.toContain('77.5946');
      expect(rawHtml).not.toContain('110034');

      // 2. Navigate in browser and wait for load
      const navResponse = await page.goto(route.path, { waitUntil: 'load' });
      expect(navResponse?.status(), `Browser GET ${route.path}`).toBe(200);

      // 3. Head, lang, viewport, robots, canonical, favicon, OG/Twitter
      const headAudit = await page.evaluate(() => {
        const htmlLang = document.documentElement.getAttribute('lang') || '';
        const viewport =
          document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
        const title = document.title || '';
        const description =
          document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
        const robotsMeta = Array.from(document.querySelectorAll('meta[name="robots"]')).map(
          (m) => m.getAttribute('content') || '',
        );
        const canonicals = Array.from(document.querySelectorAll('link[rel="canonical"]')).map(
          (l) => l.getAttribute('href') || '',
        );
        const iconLinks = Array.from(
          document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]'),
        ).map((l) => l.getAttribute('href') || '');
        const appleIcons = Array.from(
          document.querySelectorAll('link[rel="apple-touch-icon"]'),
        ).map((l) => l.getAttribute('href') || '');

        const getMeta = (selector: string) =>
          document.querySelector(selector)?.getAttribute('content') || '';

        const og = {
          title: getMeta('meta[property="og:title"]'),
          description: getMeta('meta[property="og:description"]'),
          image: getMeta('meta[property="og:image"]'),
          url: getMeta('meta[property="og:url"]'),
          type: getMeta('meta[property="og:type"]'),
        };
        const twitter = {
          card: getMeta('meta[name="twitter:card"]'),
          title: getMeta('meta[name="twitter:title"]'),
          description: getMeta('meta[name="twitter:description"]'),
          image: getMeta('meta[name="twitter:image"]'),
        };

        const jsonLdRaw = Array.from(
          document.querySelectorAll('script[type="application/ld+json"]'),
        ).map((s) => s.textContent || '');

        return {
          htmlLang,
          viewport,
          title,
          description,
          robotsMeta,
          canonicals,
          iconLinks,
          appleIcons,
          og,
          twitter,
          jsonLdRaw,
        };
      });

      expect(headAudit.htmlLang, `${route.path}: <html lang="en">`).toBe('en');
      expect(headAudit.viewport, `${route.path}: viewport`).toBeTruthy();

      // Title 50-60 chars & unique & no double/trailing spaces
      expect(headAudit.title, `${route.path}: title trim`).toBe(headAudit.title.trim());
      expect(headAudit.title, `${route.path}: title double space`).not.toMatch(/\s{2,}/);
      expect(headAudit.title.toLowerCase()).not.toContain('figit agency');
      expect(
        headAudit.title.length,
        `${route.path}: title "${headAudit.title}" length (${headAudit.title.length})`,
      ).toBeGreaterThanOrEqual(50);
      expect(
        headAudit.title.length,
        `${route.path}: title "${headAudit.title}" length (${headAudit.title.length})`,
      ).toBeLessThanOrEqual(60);
      expect(
        seenTitles.has(headAudit.title),
        `${route.path}: duplicate title "${headAudit.title}" also on ${seenTitles.get(headAudit.title)}`,
      ).toBe(false);
      seenTitles.set(headAudit.title, route.path);

      // Description 150-160 chars & unique & no double/trailing spaces
      expect(headAudit.description, `${route.path}: desc trim`).toBe(
        headAudit.description.trim(),
      );
      expect(headAudit.description, `${route.path}: desc double space`).not.toMatch(/\s{2,}/);
      expect(
        headAudit.description.length,
        `${route.path}: desc length (${headAudit.description.length})`,
      ).toBeGreaterThanOrEqual(150);
      expect(
        headAudit.description.length,
        `${route.path}: desc length (${headAudit.description.length})`,
      ).toBeLessThanOrEqual(160);
      expect(
        seenDescriptions.has(headAudit.description),
        `${route.path}: duplicate description also on ${seenDescriptions.get(headAudit.description)}`,
      ).toBe(false);
      seenDescriptions.set(headAudit.description, route.path);

      // Robots meta must not block indexing
      for (const r of headAudit.robotsMeta) {
        expect(r.toLowerCase(), `${route.path}: robots meta`).not.toContain('noindex');
        expect(r.toLowerCase(), `${route.path}: robots meta`).not.toContain('nocache');
      }

      // Self-referencing canonical without whitespace
      expect(headAudit.canonicals.length, `${route.path}: single canonical`).toBe(1);
      const canonical = headAudit.canonicals[0];
      expect(canonical, `${route.path}: canonical no whitespace`).not.toMatch(/\s/);
      expect(
        expectedCanonicalVariants(route.path),
        `${route.path}: canonical "${canonical}"`,
      ).toContain(canonical);

      // Favicon & Apple Touch Icon -> /favicon.jpg (never /favicon.ico)
      expect(
        headAudit.iconLinks.some((href) => href.includes('/favicon.jpg')),
        `${route.path}: link[rel="icon"] references /favicon.jpg`,
      ).toBe(true);
      expect(
        headAudit.iconLinks.some((href) => href.includes('/favicon.ico')),
        `${route.path}: must not reference /favicon.ico`,
      ).toBe(false);
      expect(
        headAudit.appleIcons.some((href) => href.includes('/favicon.jpg')),
        `${route.path}: apple-touch-icon references /favicon.jpg`,
      ).toBe(true);

      // Open Graph & Twitter tags
      expect(headAudit.og.title, `${route.path}: og:title`).toBeTruthy();
      expect(headAudit.og.title).toBe(headAudit.og.title.trim());
      expect(headAudit.og.title).not.toMatch(/\s{2,}/);
      expect(headAudit.og.description, `${route.path}: og:description`).toBeTruthy();
      expect(headAudit.og.description).toBe(headAudit.og.description.trim());
      expect(headAudit.og.image, `${route.path}: og:image`).toBeTruthy();
      expect(headAudit.og.image, `${route.path}: og:image no spaces`).not.toMatch(/\s/);
      expect(headAudit.og.url, `${route.path}: og:url`).toBeTruthy();
      expect(headAudit.og.url, `${route.path}: og:url no spaces`).not.toMatch(/\s/);
      expect(expectedCanonicalVariants(route.path)).toContain(headAudit.og.url);
      expect(headAudit.og.type, `${route.path}: og:type`).toBeTruthy();

      expect(headAudit.twitter.card, `${route.path}: twitter:card`).toBeTruthy();
      expect(headAudit.twitter.title, `${route.path}: twitter:title`).toBeTruthy();
      expect(headAudit.twitter.description, `${route.path}: twitter:description`).toBeTruthy();
      expect(headAudit.twitter.image, `${route.path}: twitter:image`).toBeTruthy();
      expect(headAudit.twitter.image, `${route.path}: twitter:image no spaces`).not.toMatch(/\s/);

      // 4. JSON-LD validation
      expect(
        headAudit.jsonLdRaw.length,
        `${route.path}: at least one JSON-LD script`,
      ).toBeGreaterThanOrEqual(1);

      const allNodes: Record<string, unknown>[] = [];
      for (const raw of headAudit.jsonLdRaw) {
        let parsed: Record<string, unknown>;
        try {
          parsed = JSON.parse(raw) as Record<string, unknown>;
        } catch (err) {
          throw new Error(`${route.path}: Invalid JSON-LD: ${(err as Error).message}`);
        }
        expect(parsed['@context'], `${route.path}: JSON-LD @context`).toBe('https://schema.org');

        const leaves = collectStringLeaves(parsed);
        for (const leaf of leaves) {
          const lower = leaf.value.toLowerCase();
          for (const banned of BANNED_LEGACY_STRINGS) {
            expect(lower, `${route.path}: JSON-LD ${leaf.path} banned "${banned}"`).not.toContain(
              banned,
            );
          }
          for (const placeholder of BANNED_PLACEHOLDER_STRINGS) {
            expect(
              lower,
              `${route.path}: JSON-LD ${leaf.path} placeholder "${placeholder}"`,
            ).not.toContain(placeholder);
          }
          expect(lower, `${route.path}: JSON-LD ${leaf.path} no Delhi`).not.toContain('delhi');
          expect(lower, `${route.path}: JSON-LD ${leaf.path} no Bangalore`).not.toContain(
            'bangalore',
          );
          expect(leaf.value, `${route.path}: JSON-LD ${leaf.path} trimmed`).toBe(leaf.value.trim());

          if (
            leaf.path.endsWith('url') ||
            leaf.path.endsWith('@id') ||
            leaf.path.endsWith('urlTemplate') ||
            leaf.path.endsWith('item') ||
            /^https?:\/\//.test(leaf.value)
          ) {
            expect(leaf.value, `${route.path}: JSON-LD URL ${leaf.path} no spaces`).not.toMatch(
              /\s/,
            );
          }
        }

        allNodes.push(...collectJsonLdNodes(parsed));
      }

      const allTypes = allNodes.flatMap(getTypes);
      expect(allTypes, `${route.path}: zero HowTo schema`).not.toContain('HowTo');
      expect(allTypes, `${route.path}: zero FAQPage schema`).not.toContain('FAQPage');

      const orgNode = allNodes.find((n) => getTypes(n).includes('Organization'));
      expect(orgNode, `${route.path}: Organization schema present`).toBeTruthy();
      if (orgNode) {
        expect(orgNode.name).toBe('Figit');
        expect(String(orgNode.foundingDate || '')).toMatch(/^2026/);
        expect(String(orgNode.slogan || '')).toContain('Zero Friction. Infinite Scale.');
        expect(JSON.stringify(orgNode.areaServed || '')).toContain('Worldwide');
      }

      const websiteNode = allNodes.find((n) => getTypes(n).includes('WebSite'));
      expect(websiteNode, `${route.path}: WebSite schema present`).toBeTruthy();
      if (websiteNode) {
        const action = websiteNode.potentialAction as Record<string, unknown> | undefined;
        expect(action, `${route.path}: WebSite.potentialAction present`).toBeTruthy();
        if (action) {
          expect(action['@type']).toBe('SearchAction');
          const target = action.target as Record<string, unknown> | string | undefined;
          const urlTemplate =
            typeof target === 'string' ? target : String(target?.urlTemplate || '');
          expect(urlTemplate).toContain('/blog?q=');
        }
      }

      if (route.path !== '/') {
        const breadcrumbNode = allNodes.find((n) => getTypes(n).includes('BreadcrumbList'));
        expect(breadcrumbNode, `${route.path}: BreadcrumbList present`).toBeTruthy();
        if (breadcrumbNode) {
          const items = breadcrumbNode.itemListElement as Array<Record<string, unknown>>;
          expect(Array.isArray(items) && items.length >= 2).toBe(true);
        }
      }

      if (route.expectProductSchema) {
        const productNode = allNodes.find((n) => {
          const t = getTypes(n);
          return t.includes('SoftwareApplication') || t.includes('Product');
        });
        expect(productNode, `${route.path}: SoftwareApplication/Product schema`).toBeTruthy();
        if (productNode) {
          const t = getTypes(productNode);
          expect(t).toContain('SoftwareApplication');
          expect(t).toContain('Product');
          expect(productNode.name).toBe('Figit Table');
          expect(productNode.applicationCategory).toBeTruthy();
          expect(productNode.operatingSystem).toBeTruthy();
          expect(productNode.offers).toBeTruthy();
          const offersList = Array.isArray(productNode.offers)
            ? (productNode.offers as Array<Record<string, unknown>>)
            : [productNode.offers as Record<string, unknown>];
          expect(
            offersList.some((o) => String(o.price) === '0' && o.priceCurrency === 'USD'),
            `${route.path}: Product.offers.price === "0" USD (free demo)`,
          ).toBe(true);
          const bodyText = await page.locator('main').innerText();
          expect(bodyText, `${route.path}: visible free demo copy`).toMatch(/free.*demo|\$0\s*demo/i);
        }
      }

      if (route.expectServiceSchema) {
        const serviceNodes = allNodes.filter((n) => getTypes(n).includes('Service'));
        expect(
          serviceNodes.length,
          `${route.path}: Service JSON-LD items present`,
        ).toBeGreaterThanOrEqual(1);
        for (const svc of serviceNodes) {
          expect(svc.name, `${route.path}: Service.name`).toBeTruthy();
          expect(svc.provider, `${route.path}: Service.provider`).toBeTruthy();
          expect(JSON.stringify(svc.areaServed || '')).toContain('Worldwide');
        }
      }

      if (route.expectContactPageSchema) {
        const contactNode = allNodes.find((n) => getTypes(n).includes('ContactPage'));
        expect(contactNode, `${route.path}: ContactPage schema present`).toBeTruthy();
        if (contactNode) {
          expect(contactNode.name).toBeTruthy();
          expect(contactNode.url).toBeTruthy();
          expect(contactNode.description).toBeTruthy();
          expect(contactNode.mainEntity).toBeTruthy();
        }
      }

      if (route.expectArticleSchema) {
        const articleNode = allNodes.find((n) => {
          const t = getTypes(n);
          return t.includes('Article') || t.includes('BlogPosting');
        });
        expect(articleNode, `${route.path}: Article/BlogPosting schema`).toBeTruthy();
        if (articleNode) {
          expect(articleNode.headline).toBeTruthy();
          expect(articleNode.description).toBeTruthy();
          expect(articleNode.datePublished).toBeTruthy();
          expect(articleNode.dateModified).toBeTruthy();
          expect(articleNode.image).toBeTruthy();
          expect(articleNode.author).toBeTruthy();
          expect(articleNode.publisher).toBeTruthy();
          expect(articleNode.mainEntityOfPage).toBeTruthy();
        }
      }

      // 5. Headings, word count, primary keyword in first 100 words, images
      const contentAudit = await page.evaluate(() => {
        const h1s = Array.from(document.querySelectorAll('h1'));
        const h1Boxes = h1s.map((el) => {
          const rect = el.getBoundingClientRect();
          const style = window.getComputedStyle(el);
          return {
            text: (el.textContent || '').trim(),
            width: rect.width,
            height: rect.height,
            opacity: parseFloat(style.opacity || '1'),
            visibility: style.visibility,
          };
        });

        const headingLevels = Array.from(
          document.querySelectorAll('h1, h2, h3, h4, h5, h6'),
        ).map((el) => Number(el.tagName.slice(1)));

        const root = document.querySelector('main') || document.body;
        const clone = root.cloneNode(true) as HTMLElement;
        clone
          .querySelectorAll('script, style, noscript, svg')
          .forEach((node) => node.remove());
        if (!document.querySelector('main')) {
          clone.querySelectorAll('header, nav, footer').forEach((node) => node.remove());
        }
        const rawText = (clone.textContent || '').replace(/\s+/g, ' ').trim();
        const words = rawText ? rawText.split(' ').filter(Boolean) : [];

        const images = Array.from(document.querySelectorAll('img')).map((img) => {
          const rect = img.getBoundingClientRect();
          return {
            src: img.getAttribute('src') || '',
            alt: (img.getAttribute('alt') || '').trim(),
            hasWidthAttr: img.hasAttribute('width'),
            hasHeightAttr: img.hasAttribute('height'),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            renderedWidth: rect.width,
            renderedHeight: rect.height,
          };
        });

        return {
          h1Count: h1s.length,
          h1Boxes,
          headingLevels,
          wordCount: words.length,
          first100Words: words.slice(0, 100).join(' '),
          images,
        };
      });

      expect(contentAudit.h1Count, `${route.path}: exactly one <h1>`).toBe(1);
      expect(contentAudit.h1Boxes[0].text.length, `${route.path}: non-empty <h1>`).toBeGreaterThan(
        0,
      );
      expect(
        contentAudit.h1Boxes[0].width,
        `${route.path}: <h1> visible width`,
      ).toBeGreaterThan(20);
      expect(
        contentAudit.h1Boxes[0].height,
        `${route.path}: <h1> visible height`,
      ).toBeGreaterThan(10);
      expect(
        contentAudit.h1Boxes[0].opacity,
        `${route.path}: <h1> visible opacity`,
      ).toBeGreaterThan(0);

      // Logical heading hierarchy: h1 comes first, no jumping from h1 directly to h3 without h2
      if (contentAudit.headingLevels.includes(3)) {
        const firstH2 = contentAudit.headingLevels.indexOf(2);
        const firstH3 = contentAudit.headingLevels.indexOf(3);
        expect(firstH2, `${route.path}: <h2> must exist before <h3>`).toBeGreaterThanOrEqual(0);
        expect(firstH2, `${route.path}: <h2> precedes <h3>`).toBeLessThan(firstH3);
      }

      expect(
        contentAudit.wordCount,
        `${route.path}: word count ${contentAudit.wordCount} >= ${route.minWords}`,
      ).toBeGreaterThanOrEqual(route.minWords);

      expect(
        contentAudit.first100Words,
        `${route.path}: primary keyword in first 100 words`,
      ).toMatch(route.keywordPattern);

      for (const img of contentAudit.images) {
        expect(img.alt.length, `${route.path}: img ${img.src} alt >= 10 chars`).toBeGreaterThanOrEqual(
          10,
        );
        expect(img.alt.length, `${route.path}: img ${img.src} alt <= 125 chars`).toBeLessThanOrEqual(
          125,
        );
        expect(img.complete && img.naturalWidth > 0, `${route.path}: img ${img.src} loaded`).toBe(
          true,
        );
        const hasDims =
          (img.hasWidthAttr && img.hasHeightAttr) ||
          (img.renderedWidth > 0 && img.renderedHeight > 0);
        expect(hasDims, `${route.path}: img ${img.src} has dimensions`).toBe(true);
      }

      // 6. Verify FAQ answers exist in raw initial SSR HTML (without client click)
      const ssrFaqAudit = await page.evaluate((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const faqHeading = Array.from(doc.querySelectorAll('h2, h3')).find((h) =>
          /frequently asked questions|\bfaq\b/i.test(h.textContent || ''),
        );
        if (!faqHeading) {
          return { hasFaqSection: false, answersInSsr: 0, emptyAnswers: 0 };
        }
        const container = faqHeading.closest('section') || faqHeading.parentElement || doc.body;
        const detailsList = Array.from(container.querySelectorAll('details'));
        if (detailsList.length > 0) {
          let empty = 0;
          for (const d of detailsList) {
            const clone = d.cloneNode(true) as HTMLElement;
            clone.querySelectorAll('summary').forEach((s) => s.remove());
            if ((clone.textContent || '').trim().length < 20) empty += 1;
          }
          return {
            hasFaqSection: true,
            answersInSsr: detailsList.length,
            emptyAnswers: empty,
          };
        }
        const paragraphs = Array.from(container.querySelectorAll('p, dd')).filter(
          (p) => (p.textContent || '').trim().length >= 20,
        );
        return {
          hasFaqSection: true,
          answersInSsr: paragraphs.length,
          emptyAnswers: paragraphs.length === 0 ? 1 : 0,
        };
      }, rawHtml);

      if (ssrFaqAudit.hasFaqSection) {
        expect(
          ssrFaqAudit.answersInSsr,
          `${route.path}: SSR HTML contains FAQ answers`,
        ).toBeGreaterThanOrEqual(2);
        expect(
          ssrFaqAudit.emptyAnswers,
          `${route.path}: zero empty FAQ answers in SSR HTML`,
        ).toBe(0);
      }

      // 7. Zero console errors & zero uncaught page errors
      expect(consoleErrors, `${route.path}: console errors`).toEqual([]);
      expect(pageErrors, `${route.path}: page errors`).toEqual([]);
    }
  });
});

test.describe('Internal Link Graph & Orphan Page Check', () => {
  test('Zero 404 internal links and every non-root canonical route has >= 2 incoming links', async ({
    page,
    request,
  }) => {
    test.setTimeout(120_000);

    const incomingSources = new Map<string, Set<string>>();
    for (const r of CANONICAL_ROUTES) {
      incomingSources.set(r.path, new Set<string>());
    }

    const discoveredInternalUrls = new Set<string>();

    for (const route of CANONICAL_ROUTES) {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href]')).map(
          (a) => a.getAttribute('href') || '',
        ),
      );

      for (const rawHref of hrefs) {
        const href = rawHref.trim();
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('javascript:')
        ) {
          continue;
        }

        let parsed: URL | null = null;
        if (href.startsWith('/')) {
          parsed = new URL(href, 'http://localhost:3000');
        } else if (href.startsWith(SITE_URL) || href.startsWith('http://localhost:3000')) {
          parsed = new URL(href);
        } else {
          continue;
        }

        const targetPath = normalizePath(parsed.pathname);
        discoveredInternalUrls.add(`${targetPath}${parsed.search}`);

        if (incomingSources.has(targetPath) && targetPath !== route.path) {
          incomingSources.get(targetPath)!.add(route.path);
        }
      }
    }

    // Verify every discovered internal URL resolves 200 OK (no 404s)
    for (const url of discoveredInternalUrls) {
      const res = await request.get(url);
      expect(res.status(), `Internal link ${url} status`).toBe(200);
    }

    // Verify zero orphan pages (every non-root canonical route has >= 2 incoming distinct source pages)
    for (const route of CANONICAL_ROUTES) {
      if (route.path === '/') continue;
      const incoming = incomingSources.get(route.path)!;
      expect(
        incoming.size,
        `Orphan check: ${route.path} incoming links from ${Array.from(incoming).join(', ')}`,
      ).toBeGreaterThanOrEqual(2);
    }
  });
});

test.describe('Crawlability, AI Search, Favicon & 404 Endpoints', () => {
  test('/robots.txt allows crawling, lists all 11 AI crawlers, and points to /sitemap.xml', async ({
    request,
  }) => {
    const res = await request.get('/robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body.toLowerCase()).not.toContain('figit -art');
    expect(body).toMatch(/Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i);
    expect(body).toMatch(/Disallow:\s*\/api\/?/i);

    for (const bot of AI_CRAWLERS) {
      expect(body, `robots.txt missing ${bot}`).toContain(bot);
    }
  });

  test('/sitemap.xml is valid XML with all 18 canonical URLs and no future lastmod', async ({
    request,
  }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']?.toLowerCase()).toContain('xml');

    const xml = await res.text();
    expect(xml).toContain('<urlset');
    expect(xml).toContain('</urlset>');
    expect(xml.toLowerCase()).not.toContain('figit -art');

    const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
    expect(locs.length).toBeGreaterThanOrEqual(CANONICAL_ROUTES.length);

    for (const loc of locs) {
      expect(loc, `sitemap loc whitespace: "${loc}"`).not.toMatch(/\s/);
    }

    for (const route of CANONICAL_ROUTES) {
      const variants = expectedCanonicalVariants(route.path);
      expect(
        locs.some((loc) => variants.includes(loc)),
        `sitemap.xml missing canonical URL for ${route.path}`,
      ).toBe(true);
    }

    const nowPlusOneDay = Date.now() + 86_400_000;
    const lastmods = Array.from(xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map((m) =>
      m[1].trim(),
    );
    for (const lm of lastmods) {
      const ts = Date.parse(lm);
      expect(Number.isNaN(ts), `Valid lastmod "${lm}"`).toBe(false);
      expect(ts, `lastmod "${lm}" not in future`).toBeLessThanOrEqual(nowPlusOneDay);
    }
  });

  test('/llms.txt and /llms-full.txt resolve 200 with clean Figit & Figit Table content', async ({
    request,
  }) => {
    for (const path of ['/llms.txt', '/llms-full.txt']) {
      const res = await request.get(path);
      expect(res.status(), `${path} status`).toBe(200);
      const text = await res.text();
      expect(text).toContain('Figit');
      expect(text).toContain('Zero Friction. Infinite Scale.');
      expect(text).toContain('/figit-table');
      expect(text.toLowerCase()).not.toContain('figit -art');
      expect(text.toLowerCase()).not.toContain('artticus9@gmail.com');
      expect(text).not.toContain('9625604705');
    }

    const fullRes = await request.get('/llms-full.txt');
    const fullText = await fullRes.text();
    expect(fullText.length).toBeGreaterThan(500);
  });

  test('Favicon (/favicon.jpg = 200 image/jpeg, /favicon.ico = 404) & OG/Twitter images resolve 200', async ({
    request,
  }) => {
    const jpg = await request.get('/favicon.jpg');
    expect(jpg.status()).toBe(200);
    expect(jpg.headers()['content-type']?.toLowerCase()).toContain('image/jpeg');

    const ico = await request.get('/favicon.ico');
    expect(ico.status()).toBe(404);

    const og = await request.get('/opengraph-image');
    expect(og.status()).toBe(200);

    const tw = await request.get('/twitter-image');
    expect(tw.status()).toBe(200);
  });

  test('Unknown route /404-check returns HTTP 404 with recovery navigation and zero JS errors', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const res = await page.goto('/non-existent-seo-route-404', { waitUntil: 'load' });
    expect(res?.status()).toBe(404);

    const homeLink = page.locator('a[href="/"]').first();
    await expect(homeLink).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
});

test.describe('Mobile Responsiveness (375x812) & Core Web Vitals', () => {
  test.describe.configure({ mode: 'serial' });

  test('Zero horizontal overflow across all 18 routes and >= 44px tap targets on nav/buttons', async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 375, height: 812 });

    for (const route of CANONICAL_ROUTES) {
      await page.goto(route.path, { waitUntil: 'load' });
      const layoutCheck = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const interactive = Array.from(
          document.querySelectorAll('button, [role="button"], header a, nav a'),
        );
        const smallTargets: Array<{ label: string; width: number; height: number }> = [];

        for (const el of interactive) {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') continue;
          if (el.getAttribute('aria-hidden') === 'true') continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          // Ignore visually-hidden sr-only nodes
          if (rect.width <= 2 && rect.height <= 2) continue;
          if (rect.height < 44 || rect.width < 44) {
            smallTargets.push({
              label: (el.textContent || el.getAttribute('aria-label') || el.tagName).trim(),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            });
          }
        }
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          smallTargets,
        };
      });

      expect(
        layoutCheck.overflow,
        `${route.path} mobile overflow (${layoutCheck.scrollWidth} > ${layoutCheck.innerWidth})`,
      ).toBe(false);
      expect(
        layoutCheck.smallTargets,
        `${route.path} tap targets < 44px`,
      ).toEqual([]);
    }
  });

  test('Measured LCP < 2500ms, CLS < 0.1, and interaction latency / INP < 200ms on mobile', async ({
    browser,
  }) => {
    test.setTimeout(120_000);
    const cwvRoutes = [
      '/',
      '/figit-table',
      '/services',
      '/contact',
      '/blog',
      '/blog/qr-code-ordering-system-for-restaurants-guide',
    ];

    for (const path of cwvRoutes) {
      const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        (window as unknown as Record<string, unknown>).__cwv = {
          lcp: 0,
          cls: 0,
          maxEventDuration: 0,
        };
        const state = (window as unknown as Record<string, unknown>).__cwv as {
          lcp: number;
          cls: number;
          maxEventDuration: number;
        };

        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const last = entries[entries.length - 1];
            if (last) state.lcp = last.startTime;
          }).observe({ type: 'largest-contentful-paint', buffered: true });
        } catch {
          // ignore if unsupported
        }

        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as Array<
              PerformanceEntry & { hadRecentInput?: boolean; value?: number }
            >) {
              if (!entry.hadRecentInput && typeof entry.value === 'number') {
                state.cls += entry.value;
              }
            }
          }).observe({ type: 'layout-shift', buffered: true });
        } catch {
          // ignore
        }

        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.duration > state.maxEventDuration) {
                state.maxEventDuration = entry.duration;
              }
            }
          }).observe({
            type: 'event',
            durationThreshold: 16,
            buffered: true,
          } as PerformanceObserverInit);
        } catch {
          // ignore
        }
      });

      await page.goto(path, { waitUntil: 'load' });
      await page.waitForTimeout(400);

      // Perform a real user click on a non-navigating interactive element to capture genuine INP & finalize LCP
      const startClick = Date.now();
      const nonNavigatingTarget = page
        .locator(
          'main details summary:visible, main button:not([type="submit"]):visible, header button:visible, footer button:visible, button:not([type="submit"]):visible',
        )
        .first();
      expect(
        await nonNavigatingTarget.count(),
        `${path}: interactive non-navigating control available for INP test`,
      ).toBeGreaterThan(0);
      await nonNavigatingTarget.click();

      const rafLatency = await page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            const t0 = performance.now();
            requestAnimationFrame(() =>
              requestAnimationFrame(() => resolve(performance.now() - t0)),
            );
          }),
      );
      await page.waitForTimeout(150);
      const totalInteractionMs = Math.min(Date.now() - startClick, rafLatency + 50);

      // Read real PerformanceObserver LCP (no navigation timing fallback) & CLS
      const metrics = await page.evaluate(() => {
        const cwv = (
          window as unknown as {
            __cwv: { lcp: number; cls: number; maxEventDuration: number };
          }
        ).__cwv;
        return {
          lcp: cwv.lcp,
          cls: cwv.cls,
          maxEventDuration: cwv.maxEventDuration,
        };
      });

      expect(metrics.lcp, `${path} LCP > 0 (${metrics.lcp}ms)`).toBeGreaterThan(0);
      expect(metrics.lcp, `${path} LCP < 2500ms (${metrics.lcp}ms)`).toBeLessThan(2500);
      expect(metrics.cls, `${path} CLS < 0.1 (${metrics.cls})`).toBeLessThan(0.1);
      expect(
        Math.max(metrics.maxEventDuration, rafLatency),
        `${path} INP / frame latency (${metrics.maxEventDuration}ms / ${rafLatency}ms / ${totalInteractionMs}ms)`,
      ).toBeLessThan(200);

      await context.close();
    }
  });
});

test.describe('Cookie Consent Gate, Blog Search & Contact Flow', () => {
  test('GTM tag loads in head with Consent Mode v2 denied by default, grants on Accept All, and persists across reload', async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('/', { waitUntil: 'load' });
    await page.waitForTimeout(300);

    // GTM tag is present in <head> for Google tag verification
    const gtmScripts = await page
      .locator('head script[src*="googletagmanager.com/gtm.js?id=GTM-W74C8TN8"]')
      .count();
    expect(gtmScripts).toBe(1);

    // Consent Mode v2 defaults to denied before Accept All
    const consentBefore = await page.evaluate(() => {
      const layer = (window as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer || [];
      return layer
        .map((entry) => (entry && typeof entry === 'object' && 'length' in entry ? Array.from(entry) : null))
        .filter((entry): entry is unknown[] => Boolean(entry && entry[0] === 'consent'));
    });
    expect(consentBefore.some((e) => e[1] === 'default' && (e[2] as Record<string, unknown>)?.analytics_storage === 'denied')).toBe(true);
    expect(consentBefore.some((e) => e[1] === 'update' && (e[2] as Record<string, unknown>)?.analytics_storage === 'granted')).toBe(false);

    const acceptBtn = page.getByRole('button', { name: /accept all/i });
    await expect(acceptBtn).toBeVisible();
    await acceptBtn.click();

    const consentVal = await page.evaluate(() => localStorage.getItem('cookie-consent'));
    expect(consentVal).toBe('accepted');

    const consentAfterAccept = await page.evaluate(() => {
      const layer = (window as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer || [];
      return layer
        .map((entry) => (entry && typeof entry === 'object' && 'length' in entry ? Array.from(entry) : null))
        .filter((entry): entry is unknown[] => Boolean(entry && entry[0] === 'consent'));
    });
    expect(consentAfterAccept.some((e) => e[1] === 'update' && (e[2] as Record<string, unknown>)?.analytics_storage === 'granted')).toBe(true);

    // Reload and confirm consent banner does not reappear
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(300);
    await expect(acceptBtn).toHaveCount(0);

    // Footer privacy settings button reopens the consent banner
    const privacyBtn = page.locator('[data-testid="privacy-settings-btn"]');
    await expect(privacyBtn).toBeVisible();
    await privacyBtn.click();
    await expect(acceptBtn).toBeVisible();

    await context.close();
  });

  test('Declining cookie consent hides banner across reload and keeps analytics_storage denied', async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('/', { waitUntil: 'load' });
    const declineBtn = page.getByRole('button', { name: /decline|reject/i });
    await expect(declineBtn).toBeVisible();
    await declineBtn.click();

    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(300);
    await expect(declineBtn).toHaveCount(0);

    const consentAfterDecline = await page.evaluate(() => {
      const layer = (window as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer || [];
      return layer
        .map((entry) => (entry && typeof entry === 'object' && 'length' in entry ? Array.from(entry) : null))
        .filter((entry): entry is unknown[] => Boolean(entry && entry[0] === 'consent'));
    });
    expect(consentAfterDecline.some((e) => e[1] === 'default' && (e[2] as Record<string, unknown>)?.analytics_storage === 'denied')).toBe(true);
    expect(consentAfterDecline.some((e) => e[1] === 'update' && (e[2] as Record<string, unknown>)?.analytics_storage === 'granted')).toBe(false);

    await context.close();
  });

  test('Contact page supports ?product=figit-table and submits cleanly without runtime errors', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = await collectCleanPageErrors(page);

    const res = await page.goto('/contact?product=figit-table', { waitUntil: 'load' });
    expect(res?.status()).toBe(200);

    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();

    const pageText = await page.locator('body').innerText();
    expect(pageText.toLowerCase()).not.toContain('artticus9@gmail.com');
    expect(pageText).not.toContain('9625604705');
    expect(pageText.toLowerCase()).toContain('figit table');

    // Fill contact form fields, submit, verify POST /api/contact 200 and visible role="status"
    const nameInput = page.locator('input[name="name"], input[placeholder*="name" i]').first();
    const emailInput = page.locator('input[type="email"], input[name="email"]').first();
    const messageInput = page.locator('textarea').first();
    const submitBtn = page.locator('button[type="submit"]').first();

    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(submitBtn).toBeVisible();

    await nameInput.fill('Alex Rivera');
    await emailInput.fill('alex@bistro-demo.example');
    if ((await messageInput.count()) > 0) {
      await messageInput.fill('Interested in deploying Figit Table across 25 dining tables.');
    }

    const [apiRes] = await Promise.all([
      page.waitForResponse(
        (response) =>
          response.url().includes('/api/contact') && response.request().method() === 'POST',
      ),
      submitBtn.click(),
    ]);
    expect(apiRes.status()).toBe(200);

    const statusBanner = page.locator('[role="status"]').first();
    await expect(statusBanner).toBeVisible();
    expect((await statusBanner.innerText()).trim().length).toBeGreaterThan(0);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('Blog search ?q=QR resolves 200 and renders matching content without runtime errors', async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = await collectCleanPageErrors(page);
    const res = await page.goto('/blog?q=QR', { waitUntil: 'load' });
    expect(res?.status()).toBe(200);

    const text = await page.locator('main').innerText();
    expect(text.toLowerCase()).toContain('qr');
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});

// Helper export guard so TypeScript checks APIRequestContext usage cleanly
export type { APIRequestContext };
