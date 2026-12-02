import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://localhost:4321';
const ROOT = process.cwd();

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&amp;|&quot;|&#39;|&lt;|&gt;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeHtml(str) {
  return str
    .replace(/&amp;|&#38;/g, '&')
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

async function fetchText(urlPath) {
  const res = await fetch(`${BASE}${urlPath}`);
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

async function main() {
  const visited = new Map(); // route -> pageData
  const queue = [{ route: '/', depth: 0, from: '(start)' }];
  const queued = new Set(['/']);
  const inLinks = new Map(); // route -> Set(from)
  const assetChecks = new Map(); // assetPath -> status
  const brokenAnchors = [];
  const allFragmentsByRoute = new Map();

  // First also fetch sitemap.xml, robots.txt, llms.txt, llms-full.txt, 404
  const sitemapRes = await fetchText('/sitemap.xml');
  const robotsRes = await fetchText('/robots.txt');
  const llmsRes = await fetchText('/llms.txt');
  const llmsFullRes = await fetchText('/llms-full.txt');

  // Seed queue with all sitemap URLs and /thank-you/ and /404.html so orphans are also audited
  const sitemapLocs = [...sitemapRes.text.matchAll(/<loc>https:\/\/hendii\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
  const extraKnown = [...sitemapLocs, '/thank-you/', '/404.html'];

  while (queue.length > 0) {
    const { route, depth, from } = queue.shift();
    const { status, text: html } = await fetchText(route);

    // Collect IDs on page
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/gi)].map((m) => m[1]));
    allFragmentsByRoute.set(route, ids);

    // Extract title & meta
    const title = decodeHtml((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim());
    const desc = decodeHtml((html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '').trim());
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] || '';
    const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '';
    const lang = html.match(/<html[^>]*\slang="([^"]*)"/i)?.[1] || '';
    const hasViewport = /<meta\s+name="viewport"/i.test(html);
    const hasGtmHead = html.includes('GTM-53HDXJH5') && html.includes('googletagmanager.com/gtm.js');
    const hasGtmBody = html.includes('googletagmanager.com/ns.html?id=GTM-53HDXJH5');
    const hasGsc = html.includes('TFaNQ0Rd-2HhTiuvDKDCe1dewiFvs640rcMJ8N-qa5A');

    // OG & Twitter
    const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i)?.[1] || '';
    const ogDesc = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i)?.[1] || '';
    const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] || '';
    const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]*)"/i)?.[1] || '';
    const twCard = html.match(/<meta\s+name="twitter:card"\s+content="([^"]*)"/i)?.[1] || '';

    // Headings hierarchy
    const headingMatches = [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
      level: Number(m[1]),
      text: stripTags(m[2]),
    }));
    const h1List = headingMatches.filter((h) => h.level === 1);
    let skippedHeading = false;
    for (let i = 1; i < headingMatches.length; i++) {
      if (headingMatches[i].level - headingMatches[i - 1].level > 1) {
        skippedHeading = true;
      }
    }

    // Main content word count (with JS stripped)
    const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
    const mainWords = stripTags(mainHtml).split(/\s+/).filter(Boolean).length;

    // Answer block check
    const asideMatches = [...mainHtml.matchAll(/<aside[^>]*>([\s\S]*?)<\/aside>/gi)];
    const answerAside = asideMatches.find((m) => !m[0].includes('About the Author'));
    let answerWords = null;
    if (answerAside) {
      const pText = answerAside[1].match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] || '';
      answerWords = stripTags(pText).split(/\s+/).filter(Boolean).length;
    }

    // Images audit
    const imgTags = [...html.matchAll(/<img\s+([^>]+)>/gi)].map((m) => m[1]);
    const imgIssues = [];
    for (const attrs of imgTags) {
      const src = attrs.match(/src="([^"]+)"/i)?.[1] || '';
      const alt = attrs.match(/alt="([^"]*)"/i)?.[1];
      const hasW = /\bwidth="/i.test(attrs);
      const hasH = /\bheight="/i.test(attrs);
      const hasSrcset = /\bsrcset="/i.test(attrs);
      if (!alt || alt.trim().length < 5) imgIssues.push(`weak/missing alt on ${src}`);
      if (!hasW || !hasH) imgIssues.push(`missing width/height on ${src}`);
      if (!src.endsWith('.webp') && !src.endsWith('.avif') && !src.endsWith('.svg')) {
        imgIssues.push(`non-WebP/AVIF/SVG image: ${src}`);
      }
      if (!hasSrcset && !src.endsWith('.svg')) {
        imgIssues.push(`missing srcset on ${src}`);
      }
      if (src.startsWith('/') && !assetChecks.has(src)) {
        const aRes = await fetch(`${BASE}${src}`);
        assetChecks.set(src, aRes.status);
      }
    }

    // Check stylesheet, script, favicon, manifest assets
    const assetRefs = [
      ...[...html.matchAll(/<link[^>]+href="(\/[^"]+)"/gi)].map((m) => m[1]),
      ...[...html.matchAll(/<script[^>]+src="(\/[^"]+)"/gi)].map((m) => m[1]),
    ];
    for (const ref of assetRefs) {
      if (!assetChecks.has(ref)) {
        const aRes = await fetch(`${BASE}${ref}`);
        assetChecks.set(ref, aRes.status);
      }
    }
    if (ogImage.startsWith('https://hendii.com/')) {
      const ogPath = ogImage.replace('https://hendii.com', '');
      if (!assetChecks.has(ogPath)) {
        const aRes = await fetch(`${BASE}${ogPath}`);
        assetChecks.set(ogPath, aRes.status);
      }
    }

    // JSON-LD Schemas
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    const schemaTypes = [];
    const schemaErrors = [];
    for (const b of ldBlocks) {
      try {
        const parsed = JSON.parse(b[1]);
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of nodes) {
          if (node['@type']) schemaTypes.push(node['@type']);
          if (node['@type'] === 'Person' && node.name !== 'Hendii') {
            schemaErrors.push(`Person.name is "${node.name}"`);
          }
          if (node['@type'] === 'Organization' || node['@type'] === 'Review' || node['@type'] === 'AggregateRating') {
            schemaErrors.push(`Disallowed schema type: ${node['@type']}`);
          }
        }
      } catch (e) {
        schemaErrors.push(`JSON parse error: ${e.message}`);
      }
    }

    // Breadcrumb check on non-home pages
    const hasBreadcrumbs = route === '/' || route === '/404.html' || route === '/thank-you/' ? true : html.includes('aria-label="Breadcrumb"');

    // Forbidden voice / localhost checks
    const visibleText = stripTags(html);
    const voiceFlags = [];
    const checks = [
      ['Abhishek', /\babhishek\b/i],
      ['Kumawat', /\bkumawat\b/i],
      ['abhikumawat', /abhikumawat/i],
      ['hendii.kumar', /hendii\.kumar/i],
      ['hendii.ai.studio', /hendii\.ai\.studio/i],
      ['NEXUS DIGITAL', /nexus\s+digital/i],
      ['our team', /\bour team\b/i],
      ['our company', /\bour company\b/i],
      ['we ', /\bwe\s+(?:are|offer|provide|build|create|help|manage|run|deliver|handle|work)\b/i],
      ['localhost link in HTML', /localhost|127\.0\.0\.1/i],
    ];
    for (const [label, rx] of checks) {
      if (rx.test(html)) voiceFlags.push(label);
    }
    const agencyMatches = visibleText.match(/\bagency\b/gi) || [];

    // Internal links out
    const outInternal = new Set();
    const linkMatches = [...html.matchAll(/<a[^>]+href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of linkMatches) {
      if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
      if (href.startsWith('#')) {
        brokenAnchors.push({ source: route, targetRoute: route, fragment: href.slice(1) });
        continue;
      }
      if (!href.startsWith('/')) continue;
      const [rawPath, frag] = href.split('#');
      if (frag) {
        brokenAnchors.push({ source: route, targetRoute: rawPath, fragment: frag });
      }
      outInternal.add(rawPath);
      if (!rawPath.includes('.') && !rawPath.startsWith('/_astro/')) {
        if (!inLinks.has(rawPath)) inLinks.set(rawPath, new Set());
        inLinks.get(rawPath).add(route);
        if (!queued.has(rawPath)) {
          queued.add(rawPath);
          queue.push({ route: rawPath, depth: depth + 1, from: route });
        }
      } else if (rawPath.includes('.')) {
        if (!assetChecks.has(rawPath)) {
          const aRes = await fetch(`${BASE}${rawPath}`);
          assetChecks.set(rawPath, aRes.status);
        }
      }
    }

    visited.set(route, {
      route,
      status,
      depth,
      from,
      title,
      titleLen: title.length,
      desc,
      descLen: desc.length,
      canonical,
      robots,
      lang,
      hasViewport,
      hasGtmHead,
      hasGtmBody,
      hasGsc,
      ogComplete: Boolean(ogTitle && ogDesc && ogImage && ogUrl && twCard),
      h1Count: h1List.length,
      h1Text: h1List[0]?.text || '',
      skippedHeading,
      mainWords,
      answerWords,
      imgCount: imgTags.length,
      imgIssues,
      schemaTypes: [...new Set(schemaTypes)],
      schemaErrors,
      hasBreadcrumbs,
      voiceFlags,
      agencyCount: agencyMatches.length,
      outLinksCount: outInternal.size,
      inLinksCount: 0,
    });

    // If queue becomes empty, enqueue any unvisited known routes (orphans)
    if (queue.length === 0) {
      for (const kr of extraKnown) {
        if (!queued.has(kr)) {
          queued.add(kr);
          queue.push({ route: kr, depth: 99, from: '(orphan-seed)' });
        }
      }
    }
  }

  // Populate inLinksCount & resolve fragments
  const unresolvedFragments = [];
  for (const b of brokenAnchors) {
    const ids = allFragmentsByRoute.get(b.targetRoute);
    if (!ids || !ids.has(b.fragment)) {
      unresolvedFragments.push(`${b.source} -> ${b.targetRoute}#${b.fragment}`);
    }
  }
  for (const [r, data] of visited.entries()) {
    data.inLinksCount = (inLinks.get(r) || new Set()).size;
  }

  // Write JSON artifact for inspection
  const report = {
    totalVisited: visited.size,
    sitemapCount: sitemapLocs.length,
    robotsStatus: robotsRes.status,
    robotsText: robotsRes.text,
    llmsStatus: llmsRes.status,
    llmsFullStatus: llmsFullRes.status,
    brokenAssets: [...assetChecks.entries()].filter(([, s]) => s !== 200),
    totalAssetsChecked: assetChecks.size,
    unresolvedFragments,
    pages: [...visited.values()].sort((a, b) => a.route.localeCompare(b.route)),
  };

  fs.mkdirSync(path.join(ROOT, 'scratch-audit'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'scratch-audit', 'crawl-report.json'), JSON.stringify(report, null, 2));

  console.log(`Crawled pages: ${report.totalVisited} | Sitemap URLs: ${report.sitemapCount}`);
  console.log(`Assets checked: ${report.totalAssetsChecked} | Broken assets: ${report.brokenAssets.length}`);
  console.log(`Unresolved #fragments: ${report.unresolvedFragments.length}`);
  report.unresolvedFragments.forEach((f) => console.log('  [FRAG]', f));
  report.brokenAssets.forEach(([p, s]) => console.log('  [ASSET]', p, s));

  // Print concise problem summary
  for (const p of report.pages) {
    const issues = [];
    if (p.status !== 200 && p.route !== '/404.html') issues.push(`HTTP ${p.status}`);
    if (p.depth > 3 && p.route !== '/404.html') issues.push(`depth=${p.depth}`);
    if (p.titleLen < 50 || p.titleLen > 60) issues.push(`titleLen=${p.titleLen}`);
    if (p.descLen < 150 || p.descLen > 160) issues.push(`descLen=${p.descLen}`);
    if (p.h1Count !== 1) issues.push(`h1Count=${p.h1Count}`);
    if (p.skippedHeading) issues.push('skippedHeadingLevel');
    if (p.imgIssues.length > 0) issues.push(`imgIssues(${p.imgIssues.length})`);
    if (p.voiceFlags.length > 0) issues.push(`voiceFlags(${p.voiceFlags.join(',')})`);
    if (p.schemaErrors.length > 0) issues.push(`schemaErr(${p.schemaErrors.join(',')})`);
    if (!p.hasBreadcrumbs) issues.push('missingBreadcrumbs');
    if (p.answerWords !== null && (p.answerWords < 40 || p.answerWords > 60)) {
      issues.push(`answerWords=${p.answerWords}`);
    }
    if (issues.length > 0) {
      console.log(`  [${p.route}] ${issues.join(' | ')}`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
