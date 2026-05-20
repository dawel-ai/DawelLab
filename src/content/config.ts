import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const publishingFields = {
  source: z.string().optional(),
  reviewStatus: z.enum(['unreviewed', 'reviewed', 'needs_revision']).default('reviewed'),
  relatedProject: z.string().optional(),
  aiGenerated: z.boolean().default(false),
  humanReviewed: z.boolean().default(true),
  visibility: z.enum(['public', 'private', 'internal']).default('public'),
};

const articleSchema = z
  .object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()),
    status: z.enum(['idea', 'draft', 'published', 'archived']),
    lang: z.enum(['zh', 'en']),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    updatedAt: z.coerce.date().optional(),
  })
  .extend(publishingFields);

const industrySchema = articleSchema.extend({
  /** llm：大模型板块；agent：Agent 板块 */
  industryTrack: z.enum(['llm', 'agent']),
});

const projectsSchema = articleSchema.extend({
  projectStatus: z.enum(['active', 'paused', 'archived', 'experimental']),
  techStack: z.array(z.string()),
  repoUrl: z.string().url().optional(),
  websiteUrl: z.string().url().optional(),
  startedAt: z.coerce.date().optional(),
  relatedTags: z.array(z.string()).optional(),
});

const contentDir = new URL('./', import.meta.url);

export const collections = {
  notes: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: new URL('notes/', contentDir) }),
    schema: articleSchema,
  }),
  industry: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: new URL('industry/', contentDir) }),
    schema: industrySchema,
  }),
  updates: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: new URL('updates/', contentDir) }),
    schema: articleSchema,
  }),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: new URL('projects/', contentDir) }),
    schema: projectsSchema,
  }),
};
