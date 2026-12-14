import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';
import { SERVICES_PART_3 } from './servicesPart3';
import type { ServiceData } from './servicesTypes';

export type { ServiceData } from './servicesTypes';

const SERVICE_PRIORITY_ORDER = [
  'ai-marketing-automation',
  'website-development',
  'social-media-management',
  'seo-services',
  'local-seo',
  'technical-seo',
  'ecommerce-seo',
  'meta-ads-management',
  'google-ads-ppc',
  'content-marketing',
  'email-and-whatsapp-marketing',
  'ai-video-and-reel-production',
  'branding-and-creatives',
];

export const ALL_SERVICES: ServiceData[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
  ...SERVICES_PART_3,
].sort((a, b) => {
  const ia = SERVICE_PRIORITY_ORDER.indexOf(a.slug);
  const ib = SERVICE_PRIORITY_ORDER.indexOf(b.slug);
  return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
});

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}
