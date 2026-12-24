import { defineCollection, z } from 'astro:content';

const essaySchema = z.object({
  title: z.string(),
  description: z.string(),
  cover: z.string().optional(),
  pubDate: z.string(),
  readingTime: z.string().optional(),
  draft: z.boolean().optional().default(false),
});

export const collections = {
  'essays-ar': defineCollection({ type: 'content', schema: essaySchema }),
  'essays-en': defineCollection({ type: 'content', schema: essaySchema }),
};
