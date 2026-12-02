import { SERVICES_PART_1 } from './servicesPart1';
import { SERVICES_PART_2 } from './servicesPart2';
import { SERVICES_PART_3 } from './servicesPart3';
import type { ServiceData } from './servicesTypes';

export type { ServiceData } from './servicesTypes';

export const ALL_SERVICES: ServiceData[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
  ...SERVICES_PART_3,
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}
