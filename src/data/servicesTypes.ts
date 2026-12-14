import type { FAQItem } from '@/utils/schema';

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceComparisonRow {
  aspect: string;
  hendii: string;
  agency: string;
  diy: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'SEO' | 'Paid Ads' | 'Web & Content' | 'AI & Automation';
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  answerBlockQuestion: string;
  answerBlockText: string;
  introParagraphs: string[];
  whySoloParagraphs: string[];
  whoIsThisFor: string[];
  deliverables: ServiceDeliverable[];
  processSteps: ServiceStep[];
  comparisonRows: ServiceComparisonRow[];
  toolsUsed: string[];
  hinglishHeading: string;
  hinglishParagraphs: string[];
  rajasthanHeading: string;
  rajasthanParagraphs: string[];
  timelineNote: string;
  workflowTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  packageTable?: {
    heading: string;
    intro: string;
    headers: string[];
    rows: string[][];
  };
  faqs: FAQItem[];
  relatedServices: string[];
  relatedBlogs: string[];
}
