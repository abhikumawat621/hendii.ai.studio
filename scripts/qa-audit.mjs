import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, files);
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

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

function getMainHtml(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  return m ? m[1] : html;
}

function toRoute(filePath) {
  let rel = path.relative(DIST, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  return '/' + rel.replace(/index\.html$/, '');
}

const htmlFiles = walkHtml(DIST);
const titles = new Map();
const descriptions = new Map();
const brokenLinks = [];
const schemaErrors = [];
const seoWarnings = [];
const forbiddenHits = [];
const wordCountIssues = [];

const forbiddenPatterns = [
  { label: 'Abhishek', regex: /\babhishek\b/i },
  { label: 'Kumawat', regex: /\bkumawat\b/i },
  { label: 'old email abhikumawat621', regex: /abhikumawat621/i },
  { label: 'old email hendii.kumar', regex: /hendii\.kumar/i },
  { label: 'old domain hendii.ai.studio', regex: /hendii\.ai\.studio/i },
  { label: 'our team', regex: /\bour team\b/i },
  { label: 'our agency', regex: /\bour agency\b/i },
  { label: 'our company', regex: /\bour company\b/i },
  { label: 'our employees', regex: /\bour employees\b/i },
  { label: 'our offices', regex: /\bour offices\b/i },
  { label: 'numberOfEmployees', regex: /numberOfEmployees/i },
  { label: 'Organization schema type', regex: /"@type"\s*:\s*"Organization"/i },
  { label: 'Review schema without real data', regex: /"@type"\s*:\s*"(Review|AggregateRating)"/i },
  { label: 'we are a/an agency', regex: /\bwe are (a|an) [^.]*agency\b/i },
];

const routeSet = new Set(htmlFiles.map(toRoute));

for (const file of htmlFiles) {
  const route = toRoute(file);
  const html = fs.readFileSync(file, 'utf-8');
  const mainHtml = getMainHtml(html);
  const mainWords = stripTags(mainHtml).split(/\s+/).filter(Boolean).length;

  // 1. Word count thresholds
  if (route === '/') {
    if (mainWords < 1500) wordCountIssues.push(`${route}: ${mainWords} words (< 1500)`);
  } else if (route.startsWith('/services/') && route !== '/services/') {
    if (mainWords < 1500) wordCountIssues.push(`${route}: ${mainWords} words (< 1500)`);
  } else if (route.startsWith('/locations/') && route !== '/locations/') {
    if (mainWords < 900) wordCountIssues.push(`${route}: ${mainWords} words (< 900)`);
  } else if (route.startsWith('/industries/') && route !== '/industries/') {
    if (mainWords < 900) wordCountIssues.push(`${route}: ${mainWords} words (< 900)`);
  } else if (route.startsWith('/blog/') && route !== '/blog/') {
    if (mainWords < 1500) wordCountIssues.push(`${route}: ${mainWords} words (< 1500)`);
  } else if (route === '/portfolio/' || route.startsWith('/case-studies')) {
    if (mainWords < 250) wordCountIssues.push(`${route}: ${mainWords} words (< 250)`);
  } else if (!['/thank-you/', '/404.html', '/sitemap/', '/html-sitemap/'].includes(route)) {
    if (mainWords < 700) wordCountIssues.push(`${route}: ${mainWords} words (< 700)`);
  }

  // 2. Title & Description uniqueness + length
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/&amp;/g, '&').replace(/&#38;/g, '&').trim() : '';
  if (!title) seoWarnings.push(`${route}: missing <title>`);
  if (titles.has(title)) seoWarnings.push(`${route}: duplicate title with ${titles.get(title)} (${title})`);
  titles.set(title, route);
  if (title.length < 35 || title.length > 60) {
    seoWarnings.push(`${route}: title length ${title.length} ("${title}")`);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) seoWarnings.push(`${route}: missing meta description`);
  if (descriptions.has(desc)) seoWarnings.push(`${route}: duplicate description with ${descriptions.get(desc)}`);
  descriptions.set(desc, route);
  if (desc.length < 110 || desc.length > 170) {
    seoWarnings.push(`${route}: meta description length ${desc.length}`);
  }

  // 3. Single H1 check
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) seoWarnings.push(`${route}: found ${h1Count} <h1> tags (expected 1)`);

  // 4. Canonical & GTM & GSC check
  if (!html.includes('GTM-53HDXJH5')) seoWarnings.push(`${route}: missing GTM-53HDXJH5`);
  if (route === '/' && !html.includes('TFaNQ0Rd-2HhTiuvDKDCe1dewiFvs640rcMJ8N-qa5A')) {
    seoWarnings.push(`${route}: missing Search Console verification tag`);
  }
  if (!html.includes('<link rel="canonical"')) seoWarnings.push(`${route}: missing canonical tag`);
  if (route === '/thank-you/' && !html.includes('noindex')) seoWarnings.push(`${route}: missing noindex`);

  // 5. JSON-LD validation
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) schemaErrors.push(`${route}: no JSON-LD schema found`);
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      schemaErrors.push(`${route}: invalid JSON-LD (${e.message})`);
    }
  }

  // 6. Forbidden strings check (visible text + metadata)
  const fullCheckText = stripTags(html) + ' ' + ldMatches.map((m) => m[1]).join(' ');
  for (const pat of forbiddenPatterns) {
    if (pat.regex.test(fullCheckText)) {
      forbiddenHits.push(`${route}: matched "${pat.label}"`);
    }
  }

  // 7. Internal links + image assets check
  const hrefMatches = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)"/gi)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/_astro/')) {
      const diskPath = path.join(DIST, target);
      if (!fs.existsSync(diskPath)) brokenLinks.push(`${route} -> missing asset ${target}`);
      continue;
    }
    if (target.includes('.')) {
      const diskPath = path.join(DIST, target);
      if (!fs.existsSync(diskPath)) brokenLinks.push(`${route} -> missing static file ${target}`);
      continue;
    }
    const normalized = target.endsWith('/') ? target : `${target}/`;
    if (!routeSet.has(normalized)) {
      brokenLinks.push(`${route} -> broken internal route ${target}`);
    }
  }

  // Check OG image exists
  const ogMatch = html.match(/<meta\s+property="og:image"\s+content="https:\/\/hendii\.com([^"]+)"/i);
  if (ogMatch && !fs.existsSync(path.join(DIST, ogMatch[1]))) {
    brokenLinks.push(`${route} -> missing OG image ${ogMatch[1]}`);
  }
}

// 8. Sitemap coverage check
const sitemapPath = path.join(DIST, 'sitemap.xml');
const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf-8') : '';
const missingFromSitemap = [];
for (const r of routeSet) {
  if (r === '/thank-you/' || r === '/404.html' || r === '/html-sitemap/') continue;
  if (!sitemapXml.includes(`https://hendii.com${r}</loc>`)) {
    missingFromSitemap.push(r);
  }
}

console.log('=== HENDII PHASE 9 QA AUDIT REPORT ===');
console.log(`Total built HTML pages: ${htmlFiles.length}`);
console.log(`Broken internal links / missing assets: ${brokenLinks.length}`);
brokenLinks.slice(0, 20).forEach((x) => console.log('  [LINK]', x));

console.log(`Schema validation errors: ${schemaErrors.length}`);
schemaErrors.forEach((x) => console.log('  [SCHEMA]', x));

console.log(`Forbidden voice/identity hits: ${forbiddenHits.length}`);
forbiddenHits.forEach((x) => console.log('  [VOICE]', x));

console.log(`Pages missing from sitemap.xml: ${missingFromSitemap.length}`);
missingFromSitemap.forEach((x) => console.log('  [SITEMAP]', x));

console.log(`Word count notices: ${wordCountIssues.length}`);
wordCountIssues.forEach((x) => console.log('  [WORDS]', x));

console.log(`SEO metadata notices: ${seoWarnings.length}`);
seoWarnings.forEach((x) => console.log('  [META]', x));
