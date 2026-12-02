import type { FAQItem } from '@/utils/schema';

export interface BlogSection {
  heading: string;
  level?: 'h2' | 'h3';
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogSource {
  title: string;
  publisher: string;
  url: string;
}

export interface BlogPostData {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  answerBlockQuestion: string;
  answerBlockText: string;
  introParagraphs: string[];
  sections: BlogSection[];
  hinglishTakeawayHeading: string;
  hinglishTakeaway: string;
  faqs: FAQItem[];
  sources: BlogSource[];
  relatedServices: string[];
  relatedPosts: string[];
}
