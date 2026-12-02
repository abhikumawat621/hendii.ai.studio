import type { FAQItem } from '@/utils/schema';

export interface IndustryChannelRow {
  channel: string;
  role: string;
  bestFor: string;
  speedToLeads: string;
}

export interface IndustryData {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  answerBlockQuestion: string;
  answerBlockText: string;
  challengesParagraphs: string[];
  strategyParagraphs: string[];
  deliverables: { title: string; detail: string }[];
  channelTable: IndustryChannelRow[];
  rajasthanContextParagraphs: string[];
  hinglishHeading: string;
  hinglishParagraph: string | string[];
  faqs: FAQItem[];
  recommendedServices: string[];
  relatedCities: string[];
  relatedBlog: string;
}
