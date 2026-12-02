import type { FAQItem } from '@/utils/schema';

export interface CityFocusPillar {
  title: string;
  detail: string;
}

export interface LocationData {
  slug: string;
  city: string;
  nickname: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  answerBlockQuestion: string;
  answerBlockText: string;
  localEconomyParagraphs: string[];
  searchBehaviorParagraphs: string[];
  commercialHubs: string[];
  keyIndustries: string[];
  localSearchQueries: string[];
  strategicPillars: CityFocusPillar[];
  hinglishHeading: string;
  hinglishParagraph: string | string[];
  whyHendiiHereParagraphs: string[];
  faqs: FAQItem[];
  recommendedServices: string[];
  nearbyCities: string[];
}
