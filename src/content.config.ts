import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!ex/**'], base: './src/content/posts' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string().trim().min(1)).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    name: z.string().trim().min(1),
    description: z.string().trim().min(1),
    year: z.number().int().min(2000).max(2100),
    status: z.enum(['ativo', 'em andamento', 'arquivado']),
    stack: z.array(z.string().trim().min(1)).default([]),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    order: z.number().int().optional(),
  }),
});

export const collections = { posts, pages, projects };
