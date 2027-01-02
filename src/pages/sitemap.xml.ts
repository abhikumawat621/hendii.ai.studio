import type { APIRoute } from 'astro';
import { SITE } from '@/data/site';
import { ALL_SERVICES } from '@/data/services';
import { ALL_LOCATIONS } from '@/data/locations';
import { ALL_INDUSTRIES } from '@/data/industries';
import { ALL_BLOG_POSTS } from '@/data/blog';
import { CASE_STUDY_ENTRIES } from '@/data/portfolio';

export const GET: APIRoute = () => {
  const changedPaths = new Set([
    '/',
    '/about/',
    '/contact/',
    '/portfolio/',
    '/whatsapp-link-generator/',
    '/qr-code-generator/',
    '/case-studies/',
    '/industries/handicrafts-and-export/',
    '/industries/restaurants/',
    '/industries/jewellery/',
    '/industries/education/',
    '/services/ai-marketing-automation/',
    '/services/meta-ads-management/',
    '/locations/udaipur/',
    '/locations/ajmer/',
    '/locations/bhilwara/',
    '/blog/how-much-does-seo-cost-in-jaipur/',
    '/blog/n8n-ai-automation-services-usa-uk-uae-small-business/',
    '/blog/ai-chatbot-website-seo-for-international-small-businesses/',
    '/disclaimer/',
    '/sitemap/',
    ...CASE_STUDY_ENTRIES.map((c) => `/case-studies/${c.slug}/`),
  ]);

  const staticPaths = [
    '/',
    '/about/',
    '/how-i-work/',
    '/services/',
    '/locations/',
    '/industries/',
    '/pricing/',
    '/portfolio/',
    '/whatsapp-link-generator/',
    '/qr-code-generator/',
    '/case-studies/',
    '/testimonials/',
    '/blog/',
    '/faq/',
    '/resources/',
    '/whatsapp-link-generator/',
    '/qr-code-generator/',
    '/free-seo-audit/',
    '/contact/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/refund-policy/',
    '/disclaimer/',
    '/sitemap/',
  ];

  const dynamicPaths = [
    ...CASE_STUDY_ENTRIES.map((c) => `/case-studies/${c.slug}/`),
    ...ALL_SERVICES.map((s) => `/services/${s.slug}/`),
    ...ALL_LOCATIONS.map((l) => `/locations/${l.slug}/`),
    ...ALL_INDUSTRIES.map((i) => `/industries/${i.slug}/`),
    ...ALL_BLOG_POSTS.map((b) => `/blog/${b.slug}/`),
  ];

  const allUrls = [...staticPaths, ...dynamicPaths];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map((p) => {
    const lastmod = changedPaths.has(p) ? SITE.updatedContentDate : SITE.lastUpdated;
    return `  <url>
    <loc>${SITE.url}${p}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
