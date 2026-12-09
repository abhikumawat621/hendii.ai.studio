import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars = 34) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars && current) {
      lines.push(current.trim());
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines.slice(0, 3);
}

// Official Hendii Brand SVG (clean white background or transparent)
const hendiiLogoSvg = `<svg width="640" height="220" viewBox="0 0 220 74" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="220" height="74" rx="12" fill="#FFFFFF"/>
  <defs>
    <linearGradient id="g1" x1="8" y1="12" x2="178" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="60%" stop-color="#6D28D9"/>
      <stop offset="100%" stop-color="#4C1D95"/>
    </linearGradient>
  </defs>
  <g stroke="url(#g1)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M18 44 C20 26 24 10 27 8 C29 7 28 24 23 44 C25 32 33 27 37 29 C40 31 37 41 40 43 C42 44 45 42 48 39"/>
    <path d="M48 39 C55 37 59 32 58 28 C57 24 50 25 48 32 C46 39 50 44 57 43 C60 42 63 40 66 37"/>
    <path d="M66 43 L69 27 C71 33 76 26 80 28 C83 30 81 40 84 43 C86 44 89 41 92 38"/>
    <path d="M107 28 C100 25 93 31 93 38 C93 44 100 45 106 38 C110 31 113 13 115 8 C113 21 109 36 111 43 C113 45 117 42 120 39"/>
    <path d="M124 28 C123 34 122 40 125 43 C127 44 131 41 134 38"/>
    <path d="M139 28 C138 34 137 40 140 43 C143 44 147 40 151 35"/>
  </g>
  <path d="M126 17.5 C126 15.5 123.5 15 122.5 16.8 C121.5 15 119 15.5 119 17.5 C119 19.7 122.5 22 122.5 22 C122.5 22 126 19.7 126 17.5 Z" fill="#7C3AED"/>
  <path d="M142.5 17.5 C142.5 15.5 140 15 139 16.8 C138 15 135.5 15.5 135.5 17.5 C135.5 19.7 139 22 139 22 C139 22 142.5 19.7 142.5 17.5 Z" fill="#7C3AED"/>
  <path d="M14 55 C58 46 115 47 154 51 C160 51.5 164 47 166 41" stroke="#2E1065" stroke-width="4.2" stroke-linecap="round" fill="none"/>
  <path d="M153 33 C158 31 159 25 155 24 C151 23 151 29 156 30 C161 31 164 27 166 23" stroke="#4C1D95" stroke-width="1.6" stroke-dasharray="2.5 2.5" stroke-linecap="round" fill="none"/>
  <g transform="translate(160, 4) rotate(-8)">
    <path d="M2 16 L34 2 L20 26 L14 18 L2 16 Z" fill="#A855F7" stroke="#2E1065" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 2 L14 18 L17 24" stroke="#2E1065" stroke-width="1.8" stroke-linejoin="round" fill="#7C3AED"/>
  </g>
  <path d="M198 22 L200 26 L204 28 L200 30 L198 34 L196 30 L192 28 L196 26 Z" fill="#7C3AED"/>
  <text x="16" y="69" fill="#1E0A3C" font-family="sans-serif" font-size="10.2" font-weight="800" letter-spacing="2.2">DIGITAL MARKETING</text>
</svg>`;

const faviconSvg = `<svg width="512" height="512" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="212" height="212" rx="46" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="6"/>
  <circle cx="110" cy="110" r="88" fill="#F5F3FF" opacity="0.75"/>
  <defs>
    <linearGradient id="favGrad" x1="8" y1="12" x2="178" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="60%" stop-color="#6D28D9"/>
      <stop offset="100%" stop-color="#4C1D95"/>
    </linearGradient>
  </defs>
  <g transform="translate(0, 76)">
    <g stroke="url(#favGrad)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M18 44 C20 26 24 10 27 8 C29 7 28 24 23 44 C25 32 33 27 37 29 C40 31 37 41 40 43 C42 44 45 42 48 39"/>
      <path d="M48 39 C55 37 59 32 58 28 C57 24 50 25 48 32 C46 39 50 44 57 43 C60 42 63 40 66 37"/>
      <path d="M66 43 L69 27 C71 33 76 26 80 28 C83 30 81 40 84 43 C86 44 89 41 92 38"/>
      <path d="M107 28 C100 25 93 31 93 38 C93 44 100 45 106 38 C110 31 113 13 115 8 C113 21 109 36 111 43 C113 45 117 42 120 39"/>
      <path d="M124 28 C123 34 122 40 125 43 C127 44 131 41 134 38"/>
      <path d="M139 28 C138 34 137 40 140 43 C143 44 147 40 151 35"/>
    </g>
    <path d="M126 17.5 C126 15.5 123.5 15 122.5 16.8 C121.5 15 119 15.5 119 17.5 C119 19.7 122.5 22 122.5 22 C122.5 22 126 19.7 126 17.5 Z" fill="#7C3AED"/>
    <path d="M142.5 17.5 C142.5 15.5 140 15 139 16.8 C138 15 135.5 15.5 135.5 17.5 C135.5 19.7 139 22 139 22 C139 22 142.5 19.7 142.5 17.5 Z" fill="#7C3AED"/>
    <path d="M14 55 C58 46 115 47 154 51 C160 51.5 164 47 166 41" stroke="#2E1065" stroke-width="4.6" stroke-linecap="round" fill="none"/>
    <path d="M153 33 C158 31 159 25 155 24 C151 23 151 29 156 30 C161 31 164 27 166 23" stroke="#4C1D95" stroke-width="1.8" stroke-dasharray="2.5 2.5" stroke-linecap="round" fill="none"/>
    <g transform="translate(160, 4) rotate(-8)">
      <path d="M2 16 L34 2 L20 26 L14 18 L2 16 Z" fill="#A855F7" stroke="#2E1065" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M34 2 L14 18 L17 24" stroke="#2E1065" stroke-width="1.9" stroke-linejoin="round" fill="#7C3AED"/>
    </g>
    <path d="M198 22 L200 26 L204 28 L200 30 L198 34 L196 30 L192 28 L196 26 Z" fill="#7C3AED"/>
  </g>
</svg>`;

function buildCardIllustrationSvg({ badge, title, subtitle, metrics }) {
  const lines = wrapLines(title, 28);
  const subLines = wrapLines(subtitle, 44).slice(0, 2);
  return `<svg width="960" height="560" viewBox="0 0 960 560" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="960" y2="560" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#EDE9FE"/>
    </linearGradient>
    <linearGradient id="chartGrad" x1="560" y1="360" x2="880" y2="170" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#6D28D9" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="960" height="560" rx="28" fill="url(#bgGrad)"/>
  <g opacity="0.35">
    ${Array.from({ length: 16 }).map((_, i) => `<circle cx="${40 + i * 60}" cy="36" r="2" fill="#7C3AED"/>`).join('')}
    ${Array.from({ length: 16 }).map((_, i) => `<circle cx="${40 + i * 60}" cy="524" r="2" fill="#7C3AED"/>`).join('')}
  </g>
  <rect x="36" y="36" width="888" height="488" rx="24" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
  <rect x="68" y="72" width="${Math.max(160, badge.length * 10 + 36)}" height="34" rx="17" fill="#EDE9FE"/>
  <text x="86" y="94" fill="#5B21B6" font-family="sans-serif" font-size="14" font-weight="700" letter-spacing="1">${escapeXml(badge.toUpperCase())}</text>

  ${lines
    .map(
      (line, idx) =>
        `<text x="68" y="${158 + idx * 46}" fill="#0F172A" font-family="sans-serif" font-size="36" font-weight="800">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  ${subLines
    .map(
      (line, idx) =>
        `<text x="68" y="${308 + idx * 28}" fill="#475569" font-family="sans-serif" font-size="19" font-weight="500">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Right visual module -->
  <rect x="570" y="96" width="318" height="270" rx="20" fill="#F8FAFC" stroke="#DDD6FE" stroke-width="2"/>
  <circle cx="602" cy="124" r="6" fill="#FB7185"/>
  <circle cx="622" cy="124" r="6" fill="#FBBF24"/>
  <circle cx="642" cy="124" r="6" fill="#34D399"/>
  <path d="M598 324 L648 292 L696 300 L746 244 L798 220 L856 164 L856 324 Z" fill="url(#chartGrad)"/>
  <path d="M598 324 L648 292 L696 300 L746 244 L798 220 L856 164" stroke="#6D28D9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="856" cy="164" r="8" fill="#7C3AED"/>
  <circle cx="746" cy="244" r="6" fill="#6D28D9"/>

  <!-- Bottom metric chips -->
  ${metrics
    .slice(0, 3)
    .map((m, idx) => {
      const x = 68 + idx * 275;
      return `<rect x="${x}" y="408" width="256" height="82" rx="16" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>
  <text x="${x + 20}" y="440" fill="#6D28D9" font-family="sans-serif" font-size="13" font-weight="700">${escapeXml(m.label)}</text>
  <text x="${x + 20}" y="470" fill="#0F172A" font-family="sans-serif" font-size="20" font-weight="800">${escapeXml(m.value)}</text>`;
    })
    .join('\n  ')}

  <text x="68" y="508" fill="#64748B" font-family="sans-serif" font-size="13" font-weight="600"></text>
</svg>`;
}

function buildOgSvg({ category, title, subtitle }) {
  const lines = wrapLines(title, 34);
  const subLines = wrapLines(subtitle, 56).slice(0, 2);
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="65%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#EDE9FE"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  <circle cx="1090" cy="110" r="180" fill="#7C3AED" opacity="0.08"/>
  <circle cx="130" cy="560" r="150" fill="#6D28D9" opacity="0.06"/>
  <rect x="48" y="48" width="1104" height="534" rx="32" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>

  <!-- Hendii top-left badge -->
  <rect x="92" y="90" width="44" height="44" rx="12" fill="#6D28D9"/>
  <text x="104" y="121" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="800">H</text>
  <text x="150" y="112" fill="#0F172A" font-family="sans-serif" font-size="22" font-weight="800">Hendii</text>
  <text x="150" y="132" fill="#6D28D9" font-family="sans-serif" font-size="13" font-weight="700">Freelance Digital Marketing &amp; SEO Specialist</text>

  <rect x="820" y="94" width="286" height="36" rx="18" fill="#EDE9FE"/>
  <text x="963" y="117" text-anchor="middle" fill="#5B21B6" font-family="sans-serif" font-size="14" font-weight="700">${escapeXml(category.toUpperCase())}</text>

  ${lines
    .map(
      (line, idx) =>
        `<text x="92" y="${232 + idx * 62}" fill="#0F172A" font-family="sans-serif" font-size="50" font-weight="800">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  ${subLines
    .map(
      (line, idx) =>
        `<text x="92" y="${430 + idx * 34}" fill="#475569" font-family="sans-serif" font-size="24" font-weight="500">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <line x1="92" y1="504" x2="1108" y2="504" stroke="#E2E8F0" stroke-width="2"/>
  <text x="92" y="544" fill="#6D28D9" font-family="sans-serif" font-size="20" font-weight="700">hendii.com</text>
  <text x="310" y="544" fill="#475569" font-family="sans-serif" font-size="18" font-weight="600">Jaipur, Rajasthan • Direct 1-on-1 Freelancer Support • +91 9782546371</text>
</svg>`;
}

async function svgToWebp(svgString, outPath, width) {
  ensureDir(path.dirname(outPath));
  const resvg = new Resvg(svgString, { fitTo: { mode: 'width', value: width } });
  const pngBuffer = resvg.render().asPng();
  await sharp(pngBuffer).webp({ quality: 86 }).toFile(outPath);
  if (width >= 960 && outPath.endsWith('.webp')) {
    const resvgSmall = new Resvg(svgString, { fitTo: { mode: 'width', value: 480 } });
    await sharp(resvgSmall.render().asPng())
      .webp({ quality: 84 })
      .toFile(outPath.replace(/\.webp$/, '-480w.webp'));
  }
}

async function svgToPngBuffer(svgString, width) {
  const resvg = new Resvg(svgString, { fitTo: { mode: 'width', value: width } });
  const pngBuffer = resvg.render().asPng();
  return sharp(pngBuffer).png({ compressionLevel: 9 }).toBuffer();
}

async function svgToPng(svgString, outPath, width) {
  ensureDir(path.dirname(outPath));
  const buf = await svgToPngBuffer(svgString, width);
  fs.writeFileSync(outPath, buf);
}

function buildIcoFromPngs(entries) {
  const headerSize = 6;
  const dirEntrySize = 16;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  let offset = headerSize + dirEntrySize * entries.length;
  const dirs = [];
  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(dirEntrySize);
    dir.writeUInt8(size >= 256 ? 0 : size, 0);
    dir.writeUInt8(size >= 256 ? 0 : size, 1);
    dir.writeUInt8(0, 2);
    dir.writeUInt8(0, 3);
    dir.writeUInt16LE(1, 4);
    dir.writeUInt16LE(32, 6);
    dir.writeUInt32LE(buffer.length, 8);
    dir.writeUInt32LE(offset, 12);
    dirs.push(dir);
    offset += buffer.length;
  }
  return Buffer.concat([header, ...dirs, ...entries.map((e) => e.buffer)]);
}

async function main() {
  console.log('Generating Hendii white-theme brand, illustration, favicon, and OG assets...');

  // 1. Brand logo & favicons
  ensureDir(path.join(PUBLIC, 'images', 'brand'));
  fs.writeFileSync(path.join(PUBLIC, 'images', 'brand', 'hendii-logo.svg'), hendiiLogoSvg, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC, 'favicon.svg'), faviconSvg, 'utf-8');
  await svgToWebp(hendiiLogoSvg, path.join(PUBLIC, 'images', 'brand', 'hendii-logo.webp'), 640);
  await svgToPng(hendiiLogoSvg, path.join(PUBLIC, 'images', 'brand', 'hendii-logo.png'), 640);

  await svgToPng(faviconSvg, path.join(PUBLIC, 'favicon-16x16.png'), 16);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'favicon-32x32.png'), 32);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'favicon-48x48.png'), 48);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'favicon-96x96.png'), 96);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'apple-touch-icon.png'), 180);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'android-chrome-192x192.png'), 192);
  await svgToPng(faviconSvg, path.join(PUBLIC, 'android-chrome-512x512.png'), 512);
  // Real multi-resolution ICO container (16x16, 32x32, 48x48) for Google Search & legacy browsers
  const icoEntries = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      buffer: await svgToPngBuffer(faviconSvg, size),
    }))
  );
  fs.writeFileSync(path.join(PUBLIC, 'favicon.ico'), buildIcoFromPngs(icoEntries));

  // 2. Core Page Illustrations
  const pageCards = [
    {
      file: 'pages/about-solo-workspace.webp',
      badge: '1-on-1 Freelancer',
      title: 'Direct Execution Without Agency Middlemen',
      subtitle: 'Work directly with Hendii in Jaipur for SEO, Websites, Ads & AI Systems.',
      metrics: [
        { label: 'COMMUNICATION', value: 'Direct WhatsApp' },
        { label: 'ACCOUNTABILITY', value: '100% Personal' },
        { label: 'OVERHEAD', value: 'Zero Agency Layer' },
      ],
    },
    {
      file: 'pages/how-i-work-blueprint.webp',
      badge: '5-Step Process',
      title: 'Clear Milestones From Audit to Scale',
      subtitle: 'Structured discovery, strategy, execution, QA testing & ongoing reporting.',
      metrics: [
        { label: 'STEP 1', value: 'Free Audit Call' },
        { label: 'STEP 2–3', value: 'Build & Optimize' },
        { label: 'STEP 4–5', value: 'Track & Scale' },
      ],
    },
    {
      file: 'pages/free-seo-audit-checklist.webp',
      badge: 'Free SEO Audit',
      title: 'Find What Is Blocking Your Google Rankings',
      subtitle: 'Manual technical, on-page, Core Web Vitals & local map audit by Hendii.',
      metrics: [
        { label: 'TURNAROUND', value: '24–48 Hours' },
        { label: 'FORMAT', value: 'Action Checklist' },
        { label: 'COST', value: '100% Free' },
      ],
    },
    {
      file: 'pages/pricing-transparent-packages.webp',
      badge: 'My Packages',
      title: 'Transparent Freelance Retainers & Builds',
      subtitle: 'Pay only for real strategy and hands-on execution—no bloated retainers.',
      metrics: [
        { label: 'WEBSITES', value: '5–10 Days Build' },
        { label: 'LOCAL SEO', value: 'Maps + On-Page' },
        { label: 'ADS', value: 'Meta & Google' },
      ],
    },
    {
      file: 'pages/rajasthan-coverage-map.webp',
      badge: 'Rajasthan & India',
      title: 'Serving 9 Major Rajasthan Cities & Pan-India',
      subtitle: 'Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar, Bhilwara & Sikar.',
      metrics: [
        { label: 'BASE HUB', value: 'Jaipur, RJ' },
        { label: 'COVERAGE', value: '9+ Cities' },
        { label: 'DELIVERY', value: 'Remote Pan-India' },
      ],
    },
  ];

  for (const card of pageCards) {
    const svg = buildCardIllustrationSvg(card);
    await svgToWebp(svg, path.join(PUBLIC, 'images', card.file), 960);
  }

  // 3. Service Illustrations (13 services)
  const services = [
    ['seo-services', 'SEO Services', 'Rank Higher on Google Search & AI Overviews', 'Keyword strategy, on-page structure, authority & reporting.'],
    ['local-seo', 'Local SEO', 'Own the Google Map Pack in Your City', 'Google Business Profile, citations, local pages & map visibility.'],
    ['technical-seo', 'Technical SEO', 'Fix Crawlability, Speed & Core Web Vitals', 'Schema markup, indexation, sitemaps & LCP/CLS optimization.'],
    ['ecommerce-seo', 'Ecommerce SEO', 'Turn Product & Collection Pages Into Traffic', 'Shopify & WooCommerce architecture, schema & category SEO.'],
    ['meta-ads-management', 'Meta Ads', 'Facebook & Instagram Lead Generation Campaigns', 'Click-to-WhatsApp funnels, Pixel/CAPI tracking & ad creative testing.'],
    ['google-ads-ppc', 'Google Ads PPC', 'Capture High-Intent Search Buyers Immediately', 'Search, Call & Performance Max campaigns with negative keywords.'],
    ['social-media-management', 'Social Media', 'Consistent Brand Presence & Reels Strategy', 'Monthly calendars, English/Hinglish hooks & community growth.'],
    ['website-development', 'Web Development', 'Fast, Mobile-First, SEO-Ready Websites', 'Clean WordPress & static architectures built to convert leads.'],
    ['ai-marketing-automation', 'AI Automation', 'Save Hours With Smart AI Marketing Workflows', 'Automated lead routing, CRM sync & prompt systems tailored for SMEs.'],
    ['content-marketing', 'Content Marketing', 'Search-First Articles & Conversion Copywriting', 'English & Hinglish-friendly content engineered for SEO, GEO & AEO.'],
    ['email-and-whatsapp-marketing', 'WhatsApp & Email', 'Convert & Retain Leads on WhatsApp & Email', 'Compliant WhatsApp API flows, follow-up sequences & broadcasts.'],
    ['ai-video-and-reel-production', 'AI Video & Reels', 'Short-Form Video Scripts & AI Ad Creatives', 'Scroll-stopping Reels & YouTube Shorts built for local engagement.'],
    ['branding-and-creatives', 'Brand & Creatives', 'Clean Visual Identity & High-CTR Ad Banners', 'Logos, ad graphics & consistent brand kits for growing businesses.'],
  ];

  for (const [slug, badge, title, subtitle] of services) {
    const svg = buildCardIllustrationSvg({
      badge,
      title,
      subtitle,
      metrics: [
        { label: 'HANDLED BY', value: 'Hendii (1-on-1)' },
        { label: 'FOCUS', value: 'Leads & ROI' },
        { label: 'REPORTING', value: 'Clear Metrics' },
      ],
    });
    await svgToWebp(svg, path.join(PUBLIC, 'images', 'services', `${slug}.webp`), 960);
    await svgToPng(buildOgSvg({ category: `Service • ${badge}`, title, subtitle }), path.join(PUBLIC, 'images', 'og', `service-${slug}.png`), 1200);
  }

  // 4. Location Illustrations + OGs (9 cities)
  const cities = [
    ['jaipur', 'Jaipur, Rajasthan', 'Digital Marketing & SEO Freelancer in Jaipur', 'Local SEO, Websites, Meta & Google Ads for Jaipur businesses.'],
    ['jodhpur', 'Jodhpur, Rajasthan', 'Digital Marketing & SEO Freelancer in Jodhpur', 'Growth for handicrafts, hospitality, clinics & local brands in Jodhpur.'],
    ['udaipur', 'Udaipur, Rajasthan', 'Digital Marketing & SEO Freelancer in Udaipur', 'Maps SEO & Meta Ads for hotels, resorts, weddings & retail in Udaipur.'],
    ['kota', 'Kota, Rajasthan', 'Digital Marketing & Lead Gen in Kota', 'Student admission funnels, Google Ads & SEO for Kota institutes & SMEs.'],
    ['ajmer', 'Ajmer, Rajasthan', 'Digital Marketing & SEO Freelancer in Ajmer', 'Google Maps visibility, fast websites & lead campaigns in Ajmer.'],
    ['bikaner', 'Bikaner, Rajasthan', 'Digital Marketing & SEO Freelancer in Bikaner', 'D2C ecommerce SEO, food brands & local lead generation in Bikaner.'],
    ['alwar', 'Alwar, Rajasthan', 'Digital Marketing & SEO Freelancer in Alwar', 'B2B manufacturing SEO, industrial websites & NCR-border ads in Alwar.'],
    ['bhilwara', 'Bhilwara, Rajasthan', 'Digital Marketing & SEO Freelancer in Bhilwara', 'Textile B2B SEO, exporter websites & lead funnels in Bhilwara.'],
    ['sikar', 'Sikar, Rajasthan', 'Digital Marketing & SEO Freelancer in Sikar', 'Coaching admissions Meta Ads, Google Search & local SEO in Sikar.'],
  ];

  for (const [slug, badge, title, subtitle] of cities) {
    const svg = buildCardIllustrationSvg({
      badge,
      title,
      subtitle,
      metrics: [
        { label: 'CITY FOCUS', value: badge.split(',')[0] },
        { label: 'MODE', value: '1-on-1 Remote' },
        { label: 'CHANNELS', value: 'SEO • Ads • Web' },
      ],
    });
    await svgToWebp(svg, path.join(PUBLIC, 'images', 'locations', `${slug}.webp`), 960);
    await svgToPng(buildOgSvg({ category: `Location • ${badge}`, title, subtitle }), path.join(PUBLIC, 'images', 'og', `location-${slug}.png`), 1200);
  }

  // 5. Industry Illustrations + OGs (9 industries)
  const industries = [
    ['real-estate', 'Real Estate', 'Lead Generation & SEO for Real Estate Brands', 'Qualified property buyer leads via Meta Ads, Google Search & landing pages.'],
    ['education', 'Education & Coaching', 'Student Admission Funnels & Education SEO', 'Consistent admission inquiries for coaching institutes, schools & edtech.'],
    ['clinics-healthcare', 'Clinics & Healthcare', 'Patient Appointment Growth & Local Map SEO', 'Rank clinics & doctors on Google Maps and run compliant appointment ads.'],
    ['restaurants', 'Restaurants & Cafes', 'Local Discovery & Dine-In / Order Growth', 'Google Maps footfall, Reels creatives & local geo-targeted Meta campaigns.'],
    ['handicrafts-and-export', 'Handicrafts & Export', 'Global Buyer SEO & B2B Exporter Websites', 'Rank Rajasthan handicraft & furniture exporters in US, EU & global markets.'],
    ['jewellery', 'Jewellery Brands', 'High-Trust Ecommerce SEO & Luxury Meta Ads', 'Catalog SEO, Instagram Reels & high-intent shopping traffic for jewellers.'],
    ['ecommerce', 'Ecommerce & D2C', 'Scale Online Store Organic Traffic & ROAS', 'Shopify/WooCommerce technical SEO, collection ranking & conversion tracking.'],
    ['local-services', 'Local Services', 'Steady Daily Calls for Local Service Providers', 'Google Business Profile, WhatsApp ads & fast local landing pages.'],
    ['startups', 'Startups & SaaS', 'Lean Full-Stack Growth for Early-Stage Startups', 'Fast MVP websites, technical SEO foundations & agile ad testing.'],
  ];

  for (const [slug, badge, title, subtitle] of industries) {
    const svg = buildCardIllustrationSvg({
      badge,
      title,
      subtitle,
      metrics: [
        { label: 'INDUSTRY', value: badge },
        { label: 'STRATEGY', value: 'Custom Funnel' },
        { label: 'SUPPORT', value: 'Direct Freelancer' },
      ],
    });
    await svgToWebp(svg, path.join(PUBLIC, 'images', 'industries', `${slug}.webp`), 960);
    await svgToPng(buildOgSvg({ category: `Industry • ${badge}`, title, subtitle }), path.join(PUBLIC, 'images', 'og', `industry-${slug}.png`), 1200);
  }

  // 6. Blog Featured Images + OGs (12 posts)
  const blogs = [
    ['freelancer-vs-digital-marketing-agency-india', 'Freelancer vs Agency', 'Freelancer vs Digital Marketing Agency in India (2026)', 'Honest comparison of cost, accountability, speed & ROI for Indian SMEs.'],
    ['how-much-does-seo-cost-in-jaipur', 'SEO Pricing Guide', 'How Much Does a Freelance SEO Expert Charge in Jaipur?', 'Realistic monthly retainers, one-time audits & what you actually get.'],
    ['local-seo-checklist-google-business-profile-rajasthan', 'Local SEO Checklist', 'Google Business Profile Checklist for Rajasthan Businesses', 'Step-by-step local map pack ranking playbook for cities across Rajasthan.'],
    ['meta-ads-whatsapp-lead-generation-guide-india', 'Meta Ads Guide', 'Meta Ads + WhatsApp Lead Generation Playbook for India', 'How to lower cost per lead using Click-to-WhatsApp funnels and CAPI.'],
    ['seo-friendly-website-design-checklist-small-business', 'Web Design SEO', 'SEO-Friendly Website Design Checklist for Small Businesses', 'Core structure, mobile speed, schema & conversion blocks before launch.'],
    ['technical-seo-core-web-vitals-guide', 'Technical SEO', 'Technical SEO & Core Web Vitals Guide for Faster Rankings', 'Fix LCP, CLS, INP, crawl traps & JavaScript rendering issues cleanly.'],
    ['whatsapp-automation-for-indian-small-businesses', 'WhatsApp Automation', 'WhatsApp Automation Guide for Indian Small Businesses', 'Official API workflows, DPDP consent, lead qualification & follow-ups.'],
    ['geo-aeo-optimization-rank-in-chatgpt-ai-overviews', 'GEO & AEO Guide', 'How to Rank in ChatGPT, Gemini & Google AI Overviews', 'Entity clarity, answer blocks, llms.txt & schema for AI search visibility.'],
    ['ecommerce-seo-guide-jewellery-handicraft-brands', 'Ecommerce SEO', 'Ecommerce SEO Guide for Jewellery & Handicraft Brands', 'Category architecture, product schema & international buyer keywords.'],
    ['google-ads-vs-meta-ads-which-is-better-for-leads', 'Google vs Meta Ads', 'Google Ads vs Meta Ads: Which Is Better for Business Leads?', 'Search intent vs discovery demand—budget split & when to pick which.'],
    ['ai-marketing-workflows-for-small-businesses', 'AI Workflows', 'Practical AI Marketing Workflows Any Small Business Can Use', 'Content research, ad copy testing & lead follow-up without losing brand voice.'],
    ['digital-marketing-mistakes-rajasthan-local-businesses', 'Growth Mistakes', '9 Digital Marketing Mistakes Rajasthan Businesses Make', 'How to stop wasting ad spend on boosted posts and unindexed SPA sites.'],
  ];

  for (const [slug, badge, title, subtitle] of blogs) {
    const svg = buildCardIllustrationSvg({
      badge,
      title,
      subtitle,
      metrics: [
        { label: 'AUTHOR', value: 'Hendii' },
        { label: 'TYPE', value: 'Field Guide' },
        { label: 'UPDATED', value: 'Nov 2026' },
      ],
    });
    await svgToWebp(svg, path.join(PUBLIC, 'images', 'blog', `${slug}.webp`), 960);
    await svgToPng(buildOgSvg({ category: `Blog • ${badge}`, title, subtitle }), path.join(PUBLIC, 'images', 'og', `blog-${slug}.png`), 1200);
  }

  // 7. Core & Utility Page OG Images
  const coreOgs = [
    ['home', 'Hendii • Rajasthan & India', 'Freelance Digital Marketer & SEO Specialist in Jaipur', 'Direct 1-on-1 SEO, Websites, Meta Ads, Google Ads & AI Automation.'],
    ['about', 'About Hendii', 'Independent Digital Marketer & SEO Freelancer in Jaipur', 'My story, working style, tools & Freelancer vs Agency comparison.'],
    ['how-i-work', 'How I Work', 'My 5-Step Freelance Process From Audit to Growth', 'Transparent milestones, weekly updates & measurable execution.'],
    ['services-hub', 'Services Hub', '13 Digital Marketing, SEO, Web & AI Services by Hendii', 'Explore dedicated service pages built for measurable business growth.'],
    ['locations-hub', 'Rajasthan Locations', 'Digital Marketing & SEO Across 9 Rajasthan Cities', 'City-specific strategies for Jaipur, Jodhpur, Udaipur, Kota & more.'],
    ['industries-hub', 'Industries', 'Industry-Specific Digital Marketing & SEO Solutions', 'Tailored playbooks for real estate, coaching, clinics, exporters & D2C.'],
    ['pricing', 'My Packages', 'Transparent Freelance SEO, Web & Ads Packages', 'Clear inclusions, honest scope & zero hidden agency fees.'],
    ['portfolio', 'Portfolio', 'Selected Client Work, Own Site & Live Automations', 'Mohit Handicrafts, the hendii.com static rebuild & live n8n workflows.'],
    ['case-studies', 'Case Studies', 'Client Case Studies & Live Systems by Hendii', 'Real client projects, website builds, SEO execution & live automations.'],
    ['case-study-mohit-handicrafts', 'Case Study • Jaipur', 'Mohit Handicrafts — Website, SEO & Instagram Management', 'WordPress, WooCommerce, Elementor, SEO & Instagram by Hendii.'],
    ['testimonials', 'Testimonials', 'Client Feedback & Direct Working Experience', 'What working directly 1-on-1 with Hendii feels like.'],
    ['blog-index', 'Hendii Blog', 'Practical SEO, Meta Ads, Web & AI Marketing Guides', 'Long-form guides written in plain English for Indian business owners.'],
    ['faq', 'FAQs', '30+ Digital Marketing, SEO & Website FAQs Answered', 'English & Hindi/Hinglish answers on pricing, timelines & results.'],
    ['resources', 'Resources & Tools', 'Free Marketing Checklists, Glossary & Strategy Tool', 'Interactive strategy & prompt generator + downloadable growth guides.'],
    ['free-seo-audit', 'Free SEO Audit', 'Get Your Free Manual SEO & Website Audit From Me', 'Actionable video/checklist review of your site, speed & Google Maps.'],
    ['contact', 'Contact Hendii', 'Work With Me — Book a Free 1-on-1 Strategy Call', 'Call/WhatsApp +91 9782546371 or email abhikumawat621@gmail.com.'],
    ['legal', 'Policies & Legal', 'Privacy, Terms, Refund Policy & Disclaimer — Hendii', 'Clear, honest freelance terms and data protection policies.'],
    ['sitemap', 'HTML Sitemap', 'Complete Directory of All Pages on Hendii.com', 'Browse every service, city, industry, blog & resource page.'],
  ];

  for (const [key, category, title, subtitle] of coreOgs) {
    await svgToPng(buildOgSvg({ category, title, subtitle }), path.join(PUBLIC, 'images', 'og', `${key}.png`), 1200);
  }

  console.log('Asset generation completed successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
