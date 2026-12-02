import { BLOG_PART_1 } from './blogPart1';
import { BLOG_PART_2 } from './blogPart2';
import { BLOG_PART_3 } from './blogPart3';
import type { BlogPostData } from './blogTypes';

export type { BlogPostData } from './blogTypes';

export const ALL_BLOG_POSTS: BlogPostData[] = [
  ...BLOG_PART_1,
  ...BLOG_PART_2,
  ...BLOG_PART_3,
];

export function getBlogPostBySlug(slug: string): BlogPostData | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}
