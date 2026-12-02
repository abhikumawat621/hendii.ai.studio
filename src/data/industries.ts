import { INDUSTRIES_PART_1 } from './industriesPart1';
import { INDUSTRIES_PART_2 } from './industriesPart2';
import type { IndustryData } from './industriesTypes';

export type { IndustryData } from './industriesTypes';

export const ALL_INDUSTRIES: IndustryData[] = [
  ...INDUSTRIES_PART_1,
  ...INDUSTRIES_PART_2,
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return ALL_INDUSTRIES.find((i) => i.slug === slug);
}
