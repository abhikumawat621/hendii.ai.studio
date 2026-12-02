import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { ALL_SERVICES } from '@/data/services';
import { ALL_LOCATIONS } from '@/data/locations';
import { ALL_INDUSTRIES } from '@/data/industries';
import { ALL_BLOG_POSTS } from '@/data/blog';

export const GET: APIRoute = () => {
  const staticPaths = [
    '/',
    '/about/',
    '/how-i-work/',
    '/services/',
    '/locations/',
    '/industries/',
    '/pricing/',
    '/portfolio/',
    '/case-studies/',
    '/testimonials/',
    '/blog/',
    '/faq/',
    '/resources/',
    '/free-seo-audit/',
    '/contact/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/refund-policy/',
    '/disclaimer/',
    '/sitemap/',
  ];

  const dynamicPaths = [
    ...ALL_SERVICES.map((s) => `/services/${s.slug}/`),
    ...ALL_LOCATIONS.map((l) => `/locations/${l.slug}/`),
    ...ALL_INDUSTRIES.map((i) => `/industries/${i.slug}/`),
    ...ALL_BLOG_POSTS.map((b) => `/blog/${b.slug}/`),
  ];

  const allUrls = [...staticPaths, ...dynamicPaths];
  const lastmod = SITE.lastUpdated;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (p) => `  <url>
    <loc>${SITE.url}${p}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
