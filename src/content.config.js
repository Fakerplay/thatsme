import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/projects' }),
  schema: z.object({
    id: z.string(), title: z.string().min(1), type: z.string(),
    category: z.string(), year: z.string(), role: z.string(),
    summary: z.string().min(1), order: z.number().int(),
    designNote: z.object({
      heading: z.string().min(1), description: z.string().min(1),
      prompt: z.string().min(1), subject: z.string().min(1),
    }).optional(),
    assets: z.array(z.string()).min(1), captions: z.array(z.string()),
  }).passthrough().refine(p => p.assets.length === p.captions.length, {
    message: 'Every project visual needs a matching caption.',
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    seoTitle: z.string().min(1).optional(),
    description: z.string().min(1).max(170),
    slug: z.string().min(1),
    author: z.string().min(1).default('Shubham Shinde'),
    category: z.string().min(1),
    keywords: z.array(z.string()).default([]),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    readTime: z.string().default('6 min read'),
  }),
});

export const collections = { projects, blog };
