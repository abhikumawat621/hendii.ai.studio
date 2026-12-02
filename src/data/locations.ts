import { LOCATIONS_PART_1 } from './locationsPart1';
import { LOCATIONS_PART_2 } from './locationsPart2';
import type { LocationData } from './locationsTypes';

export type { LocationData } from './locationsTypes';

export const ALL_LOCATIONS: LocationData[] = [
  ...LOCATIONS_PART_1,
  ...LOCATIONS_PART_2,
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return ALL_LOCATIONS.find((l) => l.slug === slug);
}
